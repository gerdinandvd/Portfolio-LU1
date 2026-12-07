# Architecture

The site turns the Markdown files in `content/` into a static website. Everything happens at build time; the browser only receives HTML plus a small search script.

## Direction

Data flows one way:

```
content/*.md + config/people.yaml
        │  read            (infrastructure)
        ▼
ContentFile[] + People
        │  build           (content pipeline, pure)
        ▼
Site  ──────────────►  ContentError[]   (validate prints them, build fails on them)
        │  select          (content pipeline, pure)
        ▼
PageView / SearchEntry[]
        │  load            (server, SvelteKit)
        ▼
routes + components       (presentation)
```

## Layers

Each layer may only import from the layers below it.

| Layer | Folder | Responsibility | May import |
| --- | --- | --- | --- |
| Presentation | `app/src/routes`, `app/src/lib/components` | Render a `PageView`, navigation and search results. No content logic. | `server` (routes only), `domain` (types, search) |
| Server | `app/src/lib/server` | Composition root. `load-site.ts` (`loadSite`) wires infrastructure to the pipeline and returns the site with every error; it imports nothing from SvelteKit so the validate script can use it. `site.ts` caches the built `Site` (in dev until a content file changes), exposes `getSite`, `getPageView`, `getSearchIndex`, `getAssetPaths`, `readContentAsset`, and throws when the build has errors. | `content`, `infrastructure`, `domain` |
| Content pipeline | `app/src/lib/content` | Pure functions: parse frontmatter, resolve name tokens, map links, render Markdown, split versions, add automatic links, build navigation, page views, mentions and the search index. Collects every problem as a `ContentError` instead of stopping at the first. | `domain`, `marked`, `gray-matter`, `yaml` |
| Infrastructure | `app/src/lib/infrastructure` | The only code that touches the file system or the environment: list and read `content/` (dotfiles skipped), read `config/people.yaml`, read an asset, give a stamp that changes whenever content changes. | `domain` |
| Domain | `app/src/lib/domain` | Types (`model.ts`), section definitions, the anchor rule, HTML escaping, search matching and excerpts (`search.ts`, shared by the search box and "Genoemd in"), error type. No I/O, no libraries. | nothing |

`app/scripts/validate.ts` is a second entry point next to the server: it calls the same `loadSite`, prints all `ContentError`s and exits non-zero. It replaces any separate checker, so the rules for slugs, anchors and links exist exactly once.

## Contracts

`app/src/lib/domain/model.ts` defines the types that cross layers: the source as read (`ContentFile`, `ContentSource`, `People`), the built `Site` and `Page`, and what the presentation gets (`PageView`, `NavSection`, `SearchEntry`). The presentation layer only knows these types; it never sees file paths, frontmatter or raw Markdown.

Naming in the model:

- `slug` is the identity of a page (`Page`, `PageView`, frontmatter); `href` is anything you link to (`LinkRef`, `NavEntry`, `Mention`, `SeriesEntry`, `SearchEntry`).
- A heading anchor is `anchor`, always without `#` (`Heading`, the `SearchEntry` heading tuple, alias targets); the `#` is added where the link is built.
- Display text is `title` for a page or a link to a page, `label` for short labels (section, breadcrumb, series, series entry).
- Lists inside a view: `mentions.pages`, `series.items`; navigation keeps `entries`.

The server module `app/src/lib/server/site.ts` exposes:

| Function | Returns | Used by |
| --- | --- | --- |
| `getSite()` | `Site` | layout load (navigation), `entries` for prerendering |
| `getPageView(slug)` | `PageView \| null` | page load |
| `getSearchIndex()` | `SearchEntry[]` | search index endpoint |
| `getAssetPaths()` | `string[]` | `entries` of the asset route: paths below `/bestanden/` |
| `readContentAsset(path)` | `Uint8Array \| null` | asset route under `/bestanden`; `path` as returned by `getAssetPaths` |

## Conventions

- Code, identifiers, file names, comments and commits are English. Text the visitor sees (labels, headings, messages, URLs) is Dutch.
- Content keeps its own syntax: frontmatter keys are English (`title`, `slug`, `section`, ...), values and text are Dutch, and people are written as `{{naam:id}}`.
- File names: `kebab-case.ts`, Svelte components `PascalCase.svelte`.
- CSS: `app/src/app.css` holds only the tokens (spelled out: `--font-ui`, `--space-4`, `--radius`, `--subnav-height`, ...), the reset with base element styles, and the page-level layout (top bar, columns). Each component styles itself in its own `<style>`; rendered Markdown inside it is reached with `:global`.
- Comments explain why, never what (see `AGENTS.md`).
- No tests; `npm run check`, `npm run validate` and `npm run build` are the gate.
