import type { Heading, HtmlBlock, Version } from '../domain/model.ts';
import { toPlainText } from './html.ts';

function extractHeadings(html: string): Heading[] {
	return [...html.matchAll(/<h([23]) id="([^"]*)">([\s\S]*?)<\/h\1>/g)].map((match) => ({
		level: Number(match[1]) as 2 | 3,
		anchor: match[2],
		text: toPlainText(match[3])
	}));
}

const block = (html: string): HtmlBlock => ({ html, headings: extractHeadings(html) });

/**
 * Headings `## Versie 1`, `## Versie 2` turn the page into tabs; a single version is just a section.
 * The last version runs to the end of the page, because a version may have `##` headings of its own
 * and nothing marks where it stops.
 */
export function splitVersions(html: string): { intro: HtmlBlock; versions: Version[] } {
	const headings = [...html.matchAll(/<h2 id="[^"]*">\s*Versie\s+(\d+)\b[\s\S]*?<\/h2>/g)];
	if (headings.length < 2) return { intro: block(html), versions: [] };
	return {
		intro: block(html.slice(0, headings[0].index)),
		versions: headings.map((heading, i) => ({
			label: `Versie ${heading[1]}`,
			...block(html.slice(heading.index, i + 1 < headings.length ? headings[i + 1].index : html.length))
		}))
	};
}
