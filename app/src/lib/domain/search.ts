import { escapeHtml } from './html.ts';
import type { SearchEntry } from './model.ts';

/** A page as the search needs it: the plain entry plus what ranking and labelling use. */
export interface IndexedPage extends SearchEntry {
	/** Where the page sits in the portfolio, e.g. "3 · Bewijs van groei". */
	section: string;
	/** Reference material that should only show up when nothing else matches as well. */
	demoted: boolean;
	/** Anchors of table rows that start with a feedback number, e.g. `f-07`. */
	rows: string[];
}

/** Where the site serves the search index; no page may use it as slug. */
export const SEARCH_INDEX_PATH = '/search-index.json';

export const MIN_QUERY_LENGTH = 2;
const MAX_HITS = 10;
const CONTEXT_BEFORE = 50;
const CONTEXT_AFTER = 70;

export interface SearchHit {
	href: string;
	/** Page title, followed by the matching heading when there is one. */
	title: string;
	excerpt: string;
	section: string;
}

export interface SearchResult {
	hits: SearchHit[];
	/** Matches beyond the hits shown. */
	more: number;
}

/**
 * The match with some text on either side, never crossing `bounds`, as HTML with the match in `<mark>`.
 * An ellipsis shows where the text was cut short of the bounds.
 */
export function excerptAround(
	text: string,
	match: { start: number; end: number },
	context: { before: number; after: number },
	bounds: { from: number; to: number } = { from: 0, to: text.length }
): string {
	const from = Math.max(bounds.from, match.start - context.before);
	const to = Math.min(bounds.to, match.end + context.after);
	return (
		(from > bounds.from ? '… ' : '') +
		escapeHtml(text.slice(from, match.start)) +
		'<mark>' +
		escapeHtml(text.slice(match.start, match.end)) +
		'</mark>' +
		escapeHtml(text.slice(match.end, to)) +
		(to < bounds.to ? ' …' : '')
	);
}

const FEEDBACK_NUMBER = /^f[\s-]?(\d{1,3})$/i;
const DEMOTION = 10;

/** Positions of the page's headings in its text, in reading order; headings missing from the text are left out. */
function headingPositions(entry: IndexedPage, lowerText: string): { anchor: string; text: string; position: number }[] {
	const found: { anchor: string; text: string; position: number }[] = [];
	let cursor = 0;
	for (const [anchor, text] of entry.headings) {
		const position = lowerText.indexOf(text.toLowerCase(), cursor);
		if (position < 0) continue;
		found.push({ anchor, text, position });
		cursor = position + text.length;
	}
	return found;
}

function feedbackRowHit(index: readonly IndexedPage[], query: string): { hit: SearchHit; entry: IndexedPage } | null {
	const number = FEEDBACK_NUMBER.exec(query)?.[1];
	if (!number) return null;
	const label = `F-${number.padStart(2, '0')}`;
	const anchor = label.toLowerCase();
	const entry = index.find((page) => page.rows.includes(anchor));
	if (!entry) return null;
	const position = entry.text.indexOf(label);
	return {
		entry,
		hit: {
			href: `${entry.href}#${anchor}`,
			title: `${label} · ${entry.title}`,
			section: entry.section,
			excerpt:
				position >= 0 ? excerptAround(entry.text, { start: position, end: position + label.length }, { before: 0, after: CONTEXT_AFTER + CONTEXT_BEFORE }) : ''
		}
	};
}

/**
 * A feedback number goes straight to its table row. Otherwise a title match ranks above a heading match,
 * which ranks above a match in the text only; demoted pages rank below all of those.
 */
export function search(index: readonly IndexedPage[], query: string): SearchResult {
	const q = query.trim().toLowerCase();
	if (q.length < MIN_QUERY_LENGTH) return { hits: [], more: 0 };
	const row = feedbackRowHit(index, q);
	const found: (SearchHit & { score: number })[] = [];
	for (const entry of index) {
		if (entry === row?.entry) continue;
		const lowerText = entry.text.toLowerCase();
		// The page text opens with its own title, which a fragment should not repeat.
		const textStart = lowerText.startsWith(entry.title.toLowerCase()) ? entry.title.length : 0;
		const inTitle = entry.title.toLowerCase().includes(q);
		const headingMatch = entry.headings.find(([, text]) => text.toLowerCase().includes(q));
		const position = lowerText.indexOf(q, textStart);
		if (!inTitle && !headingMatch && position < 0) continue;
		const heading = headingMatch
			? { anchor: headingMatch[0], text: headingMatch[1] }
			: position >= 0
				? headingPositions(entry, lowerText).findLast((candidate) => candidate.position <= position)
				: undefined;
		found.push({
			href: heading ? `${entry.href}#${heading.anchor}` : entry.href,
			title: entry.title + (heading ? ' · ' + heading.text : ''),
			section: entry.section,
			excerpt:
				position >= 0
					? excerptAround(entry.text, { start: position, end: position + q.length }, { before: CONTEXT_BEFORE, after: CONTEXT_AFTER }, { from: textStart, to: entry.text.length })
					: '',
			score: (inTitle ? 2 : 0) + (headingMatch ? 1 : 0) - (entry.demoted ? DEMOTION : 0)
		});
	}
	found.sort((a, b) => b.score - a.score);
	const all = row ? [{ ...row.hit, score: 0 }, ...found] : found;
	return {
		hits: all.slice(0, MAX_HITS).map(({ href, title, excerpt, section }) => ({ href, title, excerpt, section })),
		more: Math.max(0, all.length - MAX_HITS)
	};
}
