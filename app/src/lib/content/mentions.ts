import type { LinkRef, Mention, Page } from '../domain/model.ts';
import { excerptAround } from '../domain/search.ts';

const MAX_CONTEXT = 90;
const MAX_EXCERPTS = 2;

const TEMPLATE_FOLDER = 'bijlagen/sjablonen/';
const RANGE_DASH = '[\\u2013\\u2014-]';

/** The reading guide lists everything and the templates are blank forms, so neither says anything about a week. */
const canMentionWeeks = (page: Page) => page.slug !== '/' && !page.file.startsWith(TEMPLATE_FOLDER);

/** "Ingevuld:" lines hold the date a form was filled in, not a statement about that week. */
const withoutFilledInLines = (text: string) => text.replace(/^[ \t]*Ingevuld:.*$/gimu, '');

/** A range like "week 9-12" or "week 9 t/m 12" names a period, so it does not count as a mention of week 9. */
function weekPattern(week: number): RegExp {
	return new RegExp(
		`(?<![\\p{L}\\p{N}])week[ \\u00a0]0?${week}(?!\\p{N})(?![ \\u00a0]?(?:${RANGE_DASH}|t/m|tot)[ \\u00a0]?\\p{N})`,
		'giu'
	);
}

const endsSentence = (text: string, at: number) => /[.!?]/.test(text[at]) && (at + 1 === text.length || /\s/.test(text[at + 1]));

/** Excerpts stay within the sentence of the mention, so they read as a quote rather than a fragment. */
function findWeek(text: string, week: number): { count: number; excerpts: string[] } {
	const matches = [...text.matchAll(weekPattern(week))];
	const excerpts: string[] = [];
	let coveredUntil = -1;
	for (const match of matches) {
		if (excerpts.length >= MAX_EXCERPTS) break;
		const begin = match.index;
		const end = begin + match[0].length;
		// Two mentions in one sentence would repeat the same excerpt.
		if (begin < coveredUntil) continue;
		let start = begin;
		while (start > 0 && text[start - 1] !== '\n' && !(/[.!?]/.test(text[start - 2] ?? '') && text[start - 1] === ' ')) start--;
		let stop = end;
		while (stop < text.length && text[stop] !== '\n' && !endsSentence(text, stop)) stop++;
		if (stop < text.length && text[stop] !== '\n') stop++;
		coveredUntil = stop;
		excerpts.push(
			excerptAround(text, { start: begin, end }, { before: MAX_CONTEXT, after: MAX_CONTEXT }, { from: start, to: stop })
		);
	}
	return { count: matches.length, excerpts };
}

/** Pages in reading order that mention the week of `page`, or null when its label has no week number. */
export function findMentions(page: Page, readingOrder: readonly Page[]): { week: string; pages: Mention[] } | null {
	const week = Number(/\d+/.exec(page.label ?? '')?.[0]);
	if (!Number.isFinite(week)) return null;
	const pages: Mention[] = [];
	for (const other of readingOrder) {
		if (other === page || !canMentionWeeks(other)) continue;
		const { count, excerpts } = findWeek(withoutFilledInLines(other.plainText), week);
		if (count) pages.push({ title: other.title, href: other.slug, count, excerpts });
	}
	return { week: `week ${week}`, pages };
}

/** Whether `page` is an appendix that other pages can be listed against. */
export const hasUsages = (page: Page) => page.section === 'bijlagen' && canMentionWeeks(page);

/** Automatic links carry a class; a plain `<a href>` is a link the author wrote. */
const WRITTEN_LINK = /<a href="([^"#]*)[^"]*"/g;

function writesLinkTo(other: Page, slug: string): boolean {
	return [other.intro, ...other.versions].some((block) =>
		[...block.html.matchAll(WRITTEN_LINK)].some((match) => match[1] === slug)
	);
}

/** Pages in reading order that link to `page` with an ordinary Markdown link. */
export function findUsages(page: Page, readingOrder: readonly Page[]): LinkRef[] {
	return readingOrder
		.filter((other) => other !== page && canMentionWeeks(other) && writesLinkTo(other, page.slug))
		.map((other) => ({ title: other.title, href: other.slug }));
}
