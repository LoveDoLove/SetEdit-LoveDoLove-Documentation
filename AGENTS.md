# AGENTS.md

Guide for AI coding agents working on this repository. This repository holds the LDL Ultimate documentation and the VitePress site that publishes it. The app source lives in a separate repository, [LoveDoLove/SetEditLoveDoLove](https://github.com/LoveDoLove/SetEditLoveDoLove).

## Ground rules

- Every statement about the app must match the app source. Read the source in `/home/lovedolove/projects/SetEditLoveDoLove` (or a checkout of the app repo) before you document a feature. Do not describe a feature that does not exist in code.
- Do not invent numbers, settings keys, or menu labels. If the source does not say it, leave it out.
- Docs are written in English by default. Simplified Chinese lives in `README_zh.md` and `docs/zh/`. Keep both languages in sync when you change content.
- Do not duplicate a topic across files. Link to the page that owns the topic.
- Do not commit or push unless the user asks.

## Where things live

| Path | Contents |
|---|---|
| `README.md`, `README_zh.md` | Project overview for the repository landing page |
| `docs/index.md` | VitePress home page |
| `docs/guide/` | User guides: installation, tiers, activation, settings |
| `docs/guide/features/` | One page per feature |
| `docs/architecture/` | Engineering design: privilege model, shell execution, wireless ADB, server, modules, security, UI |
| `docs/whitepaper/` | Bilingual whitepaper, English and Simplified Chinese |
| `docs/reference/` | Glossary, constants, AIDL contract |
| `docs/zh/` | Simplified Chinese entry pages |
| `docs/.vitepress/config.mts` | Site config: nav, sidebars, search, social links |
| `docs/public/` | Static assets served at the site root |
| `cloudflare.config.ts` | Cloudflare Workers Static Assets config |
| `docs/contributing.md` | How to propose changes |

## Commands

```bash
pnpm install   # install dependencies
pnpm dev       # local preview at http://localhost:5173
pnpm build     # production build into docs/.vitepress/dist
pnpm preview   # serve the built site on port 8080
pnpm deploy    # build and deploy to Cloudflare Workers
```

The build is the only check. Run `pnpm build` after any change to pages or config. Dead links fail the build because `ignoreDeadLinks` is not set.

## Writing standards

Follow these rules for every page.

- One document serves one purpose. Do not mix a tutorial, a how-to, a reference, and an explanation in one page.
- Address the reader as "you" and use the present tense.
- Put a condition before the step that depends on it.
- Use sentence-case headings. One `#` heading per page. Do not skip heading levels.
- Use numbered lists for sequences and bullets for everything else. Use serial commas.
- Use real file and symbol names. Put code and paths in code font.
- Do not use em dashes or en dashes. Use a comma, a period, or a new sentence.
- Avoid these words: additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant.
- Do not write "not just X but Y". Do not force items into groups of three.
- Use one name for one thing. The tier is "Shell tier" or "Root tier", the server is `ldl_server`.
- No decorative emojis. Use straight quotes.
- State the mechanism and the numbers. Do not add generic conclusions.
- Keep each page short enough to maintain. Split a topic into its own page instead of growing a long one.

## Adding a feature page

1. Write `docs/guide/features/<name>.md`.
2. Add the page to the Features sidebar in `docs/.vitepress/config.mts`.
3. Add the feature to the table in `docs/guide/introduction.md` and the Features table in `README.md` and `README_zh.md`.
4. Add a card to `docs/index.md` if the feature belongs on the home page.
5. Run `pnpm build`.

## Editing architecture pages

Architecture pages describe the app's design, not its UI. Each page owns one subsystem:

- `overview.md`: modules and process layout
- `privilege-model.md`: tier precedence and the privilege facade
- `shell-execution.md`: routing, exit codes, timeouts
- `wireless-adb.md`: pairing, discovery, activation
- `server-and-watchdog.md`: server process, boot start, repair
- `module-system.md`: install, signatures, markers, igniter
- `security-model.md`: trust boundaries, shell provider, Shizuku, cloud API
- `ui-design.md`: Material 3 tokens and layout rules

When the app source changes a constant, a file name, or a method, update the page that owns it and `docs/reference/constants.md` if the constant is listed there.

## Changing the site

- Update nav and sidebars in `docs/.vitepress/config.mts`.
- Chinese pages use the same structure as the English pages. Keep the sidebar entries for `/zh/` in sync.
- The site is deployed with `pnpm deploy`. Do not deploy unless the user asks.

## Facts to keep accurate

These points have been wrong in older docs. Keep them right.

- There are eight touch settings, not thirteen. See `docs/guide/features/touch-sensitivity.md`.
- Render Engine sets one global property, `debug.hwui.renderer`. There is no per-app renderer switch. Per-app driver choice lives in the Apps tab.
- FPS Control has no per-app refresh rate setting.
- The app has no Script Injector feature.
- The theme is pure white with one fixed accent, `#6366F1`. There is no dynamic colour.
- The app repository's licence is Apache 2.0. This documentation repository is MIT. The app itself is distributed under its own EULA.
- The Shell tier can run general shell commands; it cannot write kernel nodes that SELinux protects from uid 2000.

## Related

- [Contributing](docs/contributing.md)
- [Glossary](docs/reference/glossary.md)
- [Architecture overview](docs/architecture/overview.md)
