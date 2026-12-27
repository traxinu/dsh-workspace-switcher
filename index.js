/**
 * Host half of the workspace switcher bundle.
 *
 * The browser-side Session search is token based: a query such as `eweb`
 * does not match text that the SQLite FTS tokenizer keeps inside a longer
 * CJK/Latin token. This route is a bounded substring fallback over the same
 * visible messages, so the switcher can find text that appears anywhere in a
 * session message, not only as a complete token.
 */

const MAX_RESULTS = 20;
const TIME_BUDGET_MS = 8000;
const CACHE_TTL_MS = 15000;
const MAX_CACHE_SESSIONS = 160;

export const inject = ['webServer', 'sessionQuery'];

function textFromContent(content) {
  if (!Array.isArray(content)) return '';
  const parts = [];
  for (const block of content) {
    if (block === null || typeof block !== 'object') continue;
    if (block.type === 'text' && typeof block.text === 'string') {
      parts.push(block.text);
    } else if (block.type === 'tool-call') {
      if (typeof block.name === 'string') parts.push(block.name);
      if (typeof block.arguments === 'string') parts.push(block.arguments);
    }
  }
  return parts.join('\n');
}

function eventText(event) {
  if (event === null || typeof event !== 'object') return '';
  const data = event.data;
  if (data === null || typeof data !== 'object') return '';
  switch (event.type) {
    case 'user/message':
      return textFromContent(data.content);
    case 'assistant/message':
      return textFromContent(data.message === undefined ? undefined : data.message.content);
    case 'tool/result':
      return textFromContent(data.message === undefined ? undefined : data.message.content);
    case 'tool/call': {
      const parts = [];
      if (typeof data.name === 'string') parts.push(data.name);
      if (typeof data.arguments === 'string') parts.push(data.arguments);
      return parts.join('\n');
    }
    case 'todo/write':
      return Array.isArray(data.todos)
        ? data.todos
            .map(todo => [todo.status, todo.content].filter(part => typeof part === 'string').join(' '))
            .join('\n')
        : '';
    default:
      return '';
  }
}

function snippetOf(text, index, length) {
  const start = Math.max(0, index - 70);
  const end = Math.min(text.length, index + length + 140);
  return text.slice(start, end).replace(/\s+/g, ' ').trim();
}

function jsonResponse(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function apply(ctx) {
  const cache = new Map();

  async function sessionText(sessionId, signal) {
    const cached = cache.get(sessionId);
    if (cached !== undefined && Date.now() - cached.at < CACHE_TTL_MS) return cached.text;
    let observation;
    try {
      observation = await ctx.sessionQuery.observeSession(sessionId, {
        projectionMode: 'none',
        signal,
      });
      const parts = [];
      for (const event of observation.events) {
        const text = eventText(event);
        if (text !== '') parts.push(text);
      }
      const text = parts.join('\n');
      cache.delete(sessionId);
      cache.set(sessionId, { text, at: Date.now() });
      while (cache.size > MAX_CACHE_SESSIONS) {
        const oldest = cache.keys().next().value;
        if (oldest === undefined) break;
        cache.delete(oldest);
      }
      return text;
    } catch {
      return null;
    } finally {
      if (observation !== undefined && typeof observation[Symbol.dispose] === 'function') {
        observation[Symbol.dispose]();
      }
    }
  }

  let disposeRoute;
  try {
    disposeRoute = ctx.webServer.register({
      kind: 'exact',
      path: '/workspace-switcher/search',
      resource: async request => {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
      }
      let query = '';
      let parsedUrl;
      try {
        parsedUrl = new URL(request.url);
        query = (parsedUrl.searchParams.get('q') ?? '').trim();
      } catch {
        return jsonResponse({ items: [], hasMore: false }, 400);
      }
      if (query.length < 2) return jsonResponse({ items: [], hasMore: false });
      if (query.length > 120) return jsonResponse({ items: [], hasMore: false }, 400);
      const lowered = query.toLowerCase();
      const startedAt = Date.now();
      const idsParam = parsedUrl.searchParams.get('ids');
      const requestedIds = idsParam === null
        ? null
        : idsParam.split(',').map(value => value.trim()).filter(Boolean).slice(0, 120);
      let candidateIds;
      if (requestedIds !== null && requestedIds.length > 0) {
        candidateIds = requestedIds;
      } else {
        let records;
        try {
          records = await ctx.sessionQuery.listSessions(request.signal);
        } catch {
          return jsonResponse({ items: [], hasMore: false }, 503);
        }
        candidateIds = records
          .filter(record =>
            record.header.cwd !== undefined
            && record.header.origin !== 'subagent'
            && record.header.origin !== 'side')
          .map(record => record.header.id);
      }
      const items = [];
      let hasMore = false;
      for (const sessionId of candidateIds) {
        if (items.length >= MAX_RESULTS || Date.now() - startedAt > TIME_BUDGET_MS) {
          hasMore = true;
          break;
        }
        if (request.signal.aborted) break;
        const text = await sessionText(sessionId, request.signal);
        if (text === null) continue;
        const index = text.toLowerCase().indexOf(lowered);
        if (index === -1) continue;
        items.push({
          sessionId,
          snippet: snippetOf(text, index, query.length),
        });
      }
        return jsonResponse({ items, hasMore });
      },
    });
  } catch (error) {
    console.warn('workspace switcher: substring search route registration failed', error);
    return;
  }

  ctx.effect(() => disposeRoute, 'workspace-switcher: substring search route');
}
