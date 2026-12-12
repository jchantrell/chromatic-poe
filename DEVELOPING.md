# TLDR

Chromatic is a [SolidJS](https://www.solidjs.com/) application made with [Tauri](https://tauri.app/) that builds its item data from Path of Exile's dat files.

Requirements (based on WSL & Linux):
- Node 20+
- pnpm 8+
- Rust 1.70+

## Setup

- `pnpm install`
- `pnpm dev` runs the desktop app, `pnpm build` builds it for your system and `pnpm build:windows` cross-compiles for Windows from Linux/WSL.
- `pnpm test`, `pnpm lint` and `pnpm typecheck` run the checks.

No game data is bundled with the app. At runtime it downloads the data release for the latest patch from this repository's GitHub releases, and item art straight from the game's CDN.

## Game data

> Located in `app/data`, with the SQL shared from `app/frontend/lib/queries.ts`

`pnpm data:poe1` and `pnpm data:poe2` (or `pnpm data` for both) build a data release into `app/data/output`:
1. Ask GGG's patch servers for the live patch version
2. Download the needed bundles from the game CDN (cached in `.cache/bundles`) and load the `.datc64` tables into an in-memory SQLite DB using `pathofexile-dat`
3. Query items, uniques and minimap icons, and extract mods and their stat descriptions
4. Enrich uniques with base types from the [PoE Wiki](https://www.poewiki.net/) / [PoE 2 Wiki](https://www.poe2wiki.net/) Cargo APIs, and with PoE Ladder tiers for PoE1 when `POELADDER_LEAGUE_SLUG_POE1` is set
5. Write `items.json`, `uniques.json`, `mods.json`, `minimap.json`, `manifest.json` and `unmapped.json`

`unmapped.json` lists base items no query branch claimed. Check it after a major patch: new item classes show up there and need a branch in `queries.ts`. PoE2's files still carry many PoE1 leftovers, so that list is never empty.

The `Data` workflow runs this on a schedule and publishes `data-<game>-<patch>` releases, a `data-<game>-latest` pointer the app resolves on start-up, and `data-live` with the patches the CDN currently serves.

## Frontend with SolidJS

> Located in `app/frontend`

If you haven't used SolidJS before, it is a UI library that is similar to React. This project heavily utilises Solid's stores which are similar to Immer/Redux or mobx, where I've lent pretty heavily into the latter (mutability over immutability) as it makes behaviours like undo/redos, recursive changes, etc. much simpler to work with.

## Backend with Tauri

> Located in `app/tauri`

Tauri takes the SolidJS frontend application and wraps it with [WebView](https://v2.tauri.app/reference/webview-versions/). Tauri's [documentation](https://tauri.app/start/) will provide a more comprehensive overview of the backend ecosystem, but in summary...

The project uses these Tauri plugins:
- `OS Information` (differentiates between Windows, Linux and macOS)
- `File System` (access patterns similar to NodeJS `fs`)
- `Dialog` (file/directory pickers)
- `Opener` (open system file explorer)
- `Updater` (automatic updates based on GitHub action + JSON in each release)
- `Process` (used for automatic updates)

`app/tauri/capabilities/default.json` defines the permissions that the program has on the system it's installed on, which is enforced by the Tauri runtime. Tauri's documentation provides a really good overview of capabilities [here](https://tauri.app/security/) and [here](https://tauri.app/reference/acl/capability/).

 As an example, Chromatic can only access and manipulate files within [AppConfig](https://tauri.app/reference/javascript/api/namespacepath/#appconfig) (e.g. `C:\Users\Username\AppData\Roaming\chromatic`) and [Home](https://tauri.app/reference/javascript/api/namespacepath/#home) (e.g. `C:\Users\Username\`) on Windows systems.
