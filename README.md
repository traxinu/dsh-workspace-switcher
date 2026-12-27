# Workspace switcher

A client plugin for the DSH web GUI that adds a dedicated, searchable view for
choosing a workspace. It is meant for installations whose sidebar holds more
workspaces than can be scanned comfortably.

## Installation

Requires a DSH version matching `^0.4.0-rc.1`.

Open **Plugins → Add plugin** in another DSH and enter a GitHub installation
spec. For a reproducible install, pin a full 40-character commit from this
repository:

```text
github:traxinu/dsh-workspace-switcher#<full-commit-sha>
```

The same value can be used as the `plugin_manager` `install_bundle` target.
After installing, enable the bundle if needed and reload the page.

## Where it lives

The sidebar foot shows a **Switch workspace** row (a grid icon with the number of
registered workspaces) above **Settings**. Clicking it opens the switcher. In
the collapsed rail the row becomes a 36px icon button.

The same picker opens from the keyboard: `Cmd+Option+W`
on macOS or `Ctrl+Alt+W` on Windows and Linux desktop
(the command **Switch workspace** is rebindable in Settings → Shortcuts).

## What the picker does

- Search every workspace by title or path, and search session titles plus
  visible conversation content. Workspace matching is local and immediate;
  session content matching is a debounced Host query, so it can arrive a moment
  later. Case, character width, and diacritics are folded for workspace and
  title matching; every whitespace-separated term must match workspace metadata.
  Title prefixes, title substrings, and path substrings rank in that order.
- Browse workspaces as a grid of cards instead of one row per item. Each card
  shows the name, the distinguishing path suffix, session count, running
  marker, and relative activity.
- Sort by **Recent** (latest session activity), **Name**, or **Sessions**.
- Group cards by parent folder. Nested folders indent under shallower folders,
  so a long workspace list reads as a filesystem hierarchy; every folder can be
  collapsed and the collapse state is remembered.
- Pin workspaces locally. Pinned workspaces lead the list under a Pinned
  section and are ordered by pin time.
- Each card's history button opens the workspace's latest non-blank session;
  clicking the card opens the workspace itself with a reusable blank session.
  The workspace that contains the main-view Session is marked **Current**, and
  opening the picker highlights it first when it is visible.
- Session result rows show the session title, its workspace, relative activity,
  and a content snippet or **Title match**; clicking one opens that session.
- **Add workspace** runs the same Host directory picker and workspace
  registration as the sidebar's Add workspace, then opens the new workspace.
- Arrow keys move the selection while the search field or a workspace row has
  focus; Enter opens the workspace, Shift+Enter opens its latest session, and
  Escape closes the picker. Tab stays inside the dialog.

## Limits

- Pins, sort mode, folder grouping, and collapsed folders are browser-local
  (`localStorage`); they do not travel to another browser or another Host.
- Rename, delete, reorder, archive, and unarchive remain in the sidebar's
  workspace surfaces. The switcher only selects and adds.
- The dialog is a frame overlay rather than a host-modal primitive: it traps
  Tab, handles Escape, and returns focus to the trigger itself, but other
  panels' shortcut modal scoping does not see it.
- Session counts use unarchived sessions that are not subagent or side
  conversations, so they can differ from the sidebar's deliberately capped row
  watermark.
- Session content search covers visible conversation messages reported by the
  Host search endpoint and a bounded substring fallback over session message
  logs (needed because the Host token search cannot match text inside a longer
  CJK/Latin token). It does not search workspace files on disk, archived
  sessions, or hidden subagent/side conversations.
- The picker needs the Host-native directory picker for **Add workspace**. If
  that backend is absent, the button reports the Host's error and the rest of
  the picker still works.

## Package layout

- `client.js` registers the footer trigger in `sidebar.footer.action` and the
  dialog in `shell.overlay`.
- `index.js` registers the authenticated Host substring-search route used when
  the token search returns no session content matches.
- `locale/*.json` supplies the Plugin Manager title and description; the
  runtime dictionaries live in `client.js`.

## Development

No third-party npm dependencies are required. Run the focused tests with:

```bash
npm test
```

## License

[MIT](LICENSE)
