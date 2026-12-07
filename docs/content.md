# Content format

Every page is one Markdown file in `content/`. The frontmatter decides where the page appears; the folder mirrors the URL so files are easy to find, but the frontmatter wins.

## Frontmatter

```yaml
---
title: Weeklus week 9 (26 - 30 okt)
slug: /bewijs/weeklussen/week-9
section: 3
series: weeklussen
label: Week 9
order: 9
aliases: ["weeklus week 9"]
---
```

| Field | Required | Meaning |
| --- | --- | --- |
| `title` | yes | Name in the menus, breadcrumb and previous/next. In the sub bar it is cut off before ` - ` or ` (`. |
| `slug` | yes | URL of the page, starts with `/`, does not end with `/`, unique. `/` is the reading guide and must exist. `/bestanden`, anything below it and `/search-index.json` are reserved. |
| `section` | yes | `start`, `1` to `5` (the portfolio rubric criteria) or `bijlagen`. |
| `order` | yes | Number; order within section, folder or series. |
| `folder` | for `bijlagen` | Group within the appendix, e.g. `Notities`. |
| `series` | no | Pages sharing a series appear as one entry, and their labels appear in the sub bar (`weeklussen`, `peillussen`). All pages of a series must have the same `section` and `folder`. |
| `label` | with `series` | Short name in the sub bar, e.g. `Week 9`. A first word shared by all labels (`Week`) is shown once. |
| `aliases` | no | Names this page is mentioned by elsewhere. A list (`["peillus B"]`) or a map to a heading (`"doel B": "#doel-b-realistischer-inschatten"`). |

Section headings (visitor-facing, Dutch), with the short name in the top bar in brackets: `start` Start (the logo) · `1` Gesprekken met de bedrijfsbegeleider (Gesprekken) · `2` Leerdoelen en plan (Leerdoelen) · `3` Bewijs van groei (Bewijs) · `4` Feedback en intervisie (Feedback) · `5` Software ontwikkeling in het bedrijf (Softwareontwikkeling) · `bijlagen` Bijlagen (grouped by `folder`). Series names shown: `weeklussen` Weeklussen, `peillussen` Peillussen.

## People

People are written as `{{naam:id}}`; `config/people.yaml` maps the id to a pseudonym. Inside code they stay literal. An unknown id is an error.

Real names go in `config/people.local.yaml` (git-ignored), with the same ids. Only `npm run build:real`, `dev:real` and `validate:real` use it, and the build goes to `app/build-real-names`. An entry there may also have a `role`, which only appears in the list for assessors that `npm run key` writes.

## Links

- Write ordinary relative links to the `.md` file, optionally with a heading: `[peillus B](../peillussen/doel-b.md#meetlat)`. They work in the editor and on GitHub; the site maps them to the target page's URL.
- A link to a folder means its `index.md`.
- Images and recordings live in `content/bestanden/` and are served under `/bestanden/`. Files whose name starts with `.` are ignored everywhere in `content/`.
- External links (`https://...`) are left alone.
- A link to a file that does not exist, or a heading that does not exist, is an error.
- Heading anchors follow GitHub: lower case, punctuation removed except `-` and `_`, every space becomes `-`; repeated headings get `-1`, `-2`. Anchors are computed from the text as written, before `{{naam:id}}` is replaced.

## What the site adds

1. Top bar with one item per section (icon and short name); hovering or clicking opens its pages, a series as one entry with its labels underneath. The appendix lists its pages per `folder`. The logo leads to the reading guide.
2. Sub bar under it, which stays at the top while scrolling: the pages of the current section (for the appendix: its folders), and on a page of a series all labels in order, the current one marked.
3. Version tabs: headings `## Versie 1`, `## Versie 2` become tabs (`Versie 1`, `Versie 2`, `Naast elkaar`), the last version selected. Text before the first version stays above the tabs. Everything from the first `## Versie N` to the end of the page belongs to the versions: each version runs until the next `## Versie N`, and the last one to the end of the page, including any `##` headings after it. Text that should appear below the tabs is not possible; put it above the first version. One `## Versie N` heading alone gives no tabs.
4. Table of contents from `##` and `###` headings; on narrow screens it sits under the `#` heading, so a page starts with one. It is hidden while versions are shown side by side.
5. Breadcrumb at the top, previous/next at the bottom, in navigation order. The first crumb is the reading guide; the section crumb (sections 1 to 5) leads to that section's heading on the reading guide.
6. Automatic links: the first mention per stretch of text (between two headings) of an alias becomes a link to that page or heading. Not inside headings, code or existing links, and never to the page itself. `F-01` to `F-99` link to the matching row of the feedback log; rows whose first cell is an F number get an anchor (`#f-07`). Each F number may have only one row in the whole portfolio, and no heading on that page may have the same anchor as a row.
7. "Genoemd in" under every page of the series `weeklussen`: pages that mention that week ("week 9"), with one excerpt per page with the week highlighted, collapsed when more than six pages mention it. The reading guide and the templates (`bijlagen/sjablonen/`) do not count, nor do paragraphs starting with `Ingevuld:` or ranges such as "week 9-12", "week 9 t/m 12" or "week 9 tot 12".
   "Gebruikt in" under every appendix page: pages that link to it with an ordinary Markdown link. Automatic links, the reading guide and the templates do not count.
8. Search over titles, headings and text. A hit links to the nearest heading above the match and shows its section. The reading guide and the templates rank last. `F-07`, `f07` or `F 07` leads straight to that row of the feedback log.
9. Status in tables: a cell that is exactly `verwerkt`, `deels verwerkt`, `ja`, `nee` or `loopt` (any letter case) gets a circle before the word: full, half, empty or dashed. A cell with more text stays plain.
10. Recordings: a paragraph that is only a link to an `.m4a`, `.mp3`, `.wav` or `.ogg` file becomes a player, with the link underneath for downloading.
11. Transcripts: a paragraph that starts with a bold person and colon, `**{{naam:3}}:**`, starts a speaker's turn, which runs until the next speaker, a heading or `---`. Each turn gets a circle with the speaker's initial; the first speaker on the page is drawn quieter than the others. Bold labels such as `**Situatie:**` are not turns.
12. Meta lines: a paragraph that starts with `Ingevuld:` or `Bronnen:` (exactly so, at the start of the paragraph) is drawn as a small note instead of body text.
13. Width: running text keeps a reading width; tables use the full width of the page and scroll sideways when they need more. Every `##` heading except the first gets a rule above it, so do not put `---` before one.

## Editorial rules (checked)

Text that explains how something meets the rubric does not belong in content. `npm run validate` rejects these phrases: `Koppeling LU1`, `nog te checken`, `Wat lever je op`, `Gidsvragen`, `ter review`, `portfolio-criterium`, and the em dash (`—`), in any letter case and also in the frontmatter.
