import type { Page, Site } from '../domain/model.ts';
import type { IndexedPage } from '../domain/search.ts';
import { findSection, sectionHeading } from '../domain/sections.ts';

const TEMPLATE_PREFIX = '/bijlagen/sjablonen/';
const FEEDBACK_ROW = /^F-(\d+)\b/gm;

function sectionLabel(page: Page): string {
	const section = findSection(page.section);
	const name = section ? sectionHeading(section) : page.section;
	return page.folder ? `${name} · ${page.folder}` : name;
}

/** Templates repeat the words of the filled-in pages, and the guide repeats every section's name. */
function isReference(page: Page): boolean {
	return page.slug === '/' || page.slug.startsWith(TEMPLATE_PREFIX);
}

export function selectSearchIndex(site: Site): IndexedPage[] {
	return site.readingOrder.map((page) => ({
		href: page.slug,
		title: page.title,
		headings: [page.intro, ...page.versions].flatMap((block) => block.headings.map((heading): [string, string] => [heading.anchor, heading.text])),
		text: page.plainText.replace(/\s+/g, ' '),
		section: sectionLabel(page),
		demoted: isReference(page),
		rows: [...page.plainText.matchAll(FEEDBACK_ROW)].map((match) => `f-${match[1]}`)
	}));
}
