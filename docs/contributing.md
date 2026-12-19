# Contributing

This repository holds the documentation site for LDL Ultimate. Changes to the app itself belong in the [app repository](https://github.com/LoveDoLove/SetEditLoveDoLove).

## Propose a change

1. Open an issue or a pull request on [GitHub](https://github.com/LoveDoLove/SetEdit-LoveDoLove-Documentation).
2. Describe what is wrong or missing and point to the app source that supports the change.
3. Keep each pull request to one topic.

## Check facts against the app

Documentation must match the app source. Before you write or change a page:

1. Open the app repository and find the code that implements the feature.
2. Read the strings, constants, and comments that define the behaviour.
3. Write only what the source supports.

If the app source and this documentation disagree, the app source is right. Say so in the pull request and update the page.

## Edit the docs locally

```bash
pnpm install
pnpm dev       # local preview at http://localhost:5173
pnpm build     # production build into docs/.vitepress/dist
```

Run `pnpm build` before you open a pull request. A dead link fails the build.

## Where to add a page

| Topic | Directory |
|---|---|
| How to use a feature | `docs/guide/features/` |
| Installation, tiers, activation, settings | `docs/guide/` |
| Design and internals | `docs/architecture/` |
| Vision and long term plan | `docs/whitepaper/` |
| Terms, constants, interfaces | `docs/reference/` |

Follow the writing standards in [AGENTS.md](https://github.com/LoveDoLove/SetEdit-LoveDoLove-Documentation/blob/main/AGENTS.md) and keep the English and Simplified Chinese pages in sync.

## License

By contributing, you agree that your contributions to this repository are released under the [MIT License](https://github.com/LoveDoLove/SetEdit-LoveDoLove-Documentation/blob/main/LICENSE).
