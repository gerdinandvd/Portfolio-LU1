# Portfolio

Internship portfolio (HBO-ICT, LU1) as a static website. Pages are Markdown in `content/`; the SvelteKit app in `app/` turns them into HTML at build time.

## Layout

| Path | What |
| --- | --- |
| `content/` | The pages. Format: `docs/content.md`. |
| `config/people.yaml` | Pseudonyms for `{{naam:id}}` tokens in content. |
| `config/people.local.yaml` | Real names, same format. Git-ignored; used only by the `:real` scripts. |
| `app/` | The site. Layers and data flow: `docs/architecture.md`. |

## Commands

Run in `app/`:

```sh
npm install
npm run dev        # local preview
npm run validate   # check all content: frontmatter, links, anchors, names, editorial rules
npm run check      # type check
npm run build      # static site in app/build

npm run build:real # same site with real names, in app/build-real-names
npm run key        # list pseudonym -> real name for assessors, in config/naamsleutel.local.md
```
