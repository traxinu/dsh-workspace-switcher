import test from 'node:test'
import assert from 'node:assert/strict'

const localStorage = {
  getItem() { return null },
  setItem() {},
}

globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      globalThis.__workspaceSwitcherDefinition = definition
    },
  },
  localStorage,
  addEventListener() {},
  removeEventListener() {},
}

await import('../client.js?workspace-switcher-search-adapter-test')

const definition = globalThis.__workspaceSwitcherDefinition
assert.equal(definition.id, '@traxinu/dsh-workspace-switcher')

const react = { createElement() { return null } }
const plugin = definition.factory(name => {
  if (name === 'react') return react
  throw new Error(`unexpected client dependency: ${name}`)
})

function createContext(searchStream) {
  const registrations = new Map()
  const requests = []
  const ctx = {
    effect(callback) { return callback() },
    locale: {
      register() { return () => {} },
      bind() { return key => key },
    },
    slots: {
      inject(_name, callback) { return callback() },
      register(options) {
        registrations.set(options.name + ':' + options.id, options)
        return () => {}
      },
      entries() { return [] },
    },
    shortcuts: {
      runtime: 'web',
      platform: 'macos',
      register() { return () => {} },
    },
    uiWorkspace: {
      openWorkspace() {},
      openSession() {},
      pickDirectory() {},
    },
    workspaces: { create() {} },
    sessions: {
      searchStream(request, signal) {
        requests.push({ request, signal })
        return searchStream(request, signal)
      },
    },
  }
  plugin.apply(ctx)
  const actions = registrations.get('shell.overlay:workspace-switcher').inject()
  return { actions, requests }
}

test('searchSessions collects streamed matches in the shape the dialog consumes', async () => {
  const highlights = [{ start: 0, end: 5 }]
  const { actions, requests } = createContext(async function* () {
    yield {
      type: 'matches',
      items: [
        {
          sessionId: 's1',
          title: 'First',
          field: 'prompt',
          snippet: 'hello world',
          highlights,
        },
        {
          sessionId: 's2',
          field: 'response',
          snippet: 'second hit',
          highlights: [],
        },
      ],
    }
    yield { type: 'done', hasMore: true, available: true, complete: true }
  })
  const signal = new AbortController().signal
  const result = await actions.searchSessions('hello', signal)

  assert.deepEqual(requests, [{ request: { query: 'hello', archived: 'include' }, signal }])
  assert.deepEqual(result, {
    ok: true,
    value: {
      items: [
        { sessionId: 's1', title: 'First', field: 'prompt', snippet: 'hello world', highlights },
        { sessionId: 's2', title: '', field: 'response', snippet: 'second hit', highlights: [] },
      ],
      hasMore: true,
    },
  })
})

test('searchSessions reports no more results when the done frame says so', async () => {
  const { actions } = createContext(async function* () {
    yield { type: 'matches', items: [] }
    yield { type: 'done', hasMore: false, available: true, complete: true }
  })
  const result = await actions.searchSessions('missing', new AbortController().signal)
  assert.deepEqual(result, { ok: true, value: { items: [], hasMore: false } })
})

test('searchSessions lets stream failures reach the dialog fallback', async () => {
  const { actions } = createContext(async function* () {
    throw new Error('search unavailable')
  })
  await assert.rejects(actions.searchSessions('hello', new AbortController().signal), /search unavailable/)
})
