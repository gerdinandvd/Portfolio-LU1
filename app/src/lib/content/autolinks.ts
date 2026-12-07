import { escapeHtml } from '../domain/html.ts';
import { decodeEntities, mapTextOutside } from './html.ts';

export interface AutoLinkTarget {
	slug: string;
	/** Heading anchor without `#`, or null for the top of the page. */
	anchor: string | null;
}

interface AutoLinkContext {
	/** Alias as written in frontmatter to its target. */
	aliases: ReadonlyMap<string, AutoLinkTarget>;
	/** Feedback number (`F-07`) to the slug of the page with that row. */
	feedbackRows: ReadonlyMap<string, string>;
}

const SKIPPED = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style']);
const HEADING = /^h[1-6]$/;
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const feedbackRowAnchor = (number: string) => number.toLowerCase();

/**
 * One pattern for every alias, longest first so "peillus B2" wins over "peillus B", plus feedback numbers.
 * Aliases are escaped because the pattern runs over HTML, where a quote in an alias is an entity.
 */
function createPattern(aliases: Iterable<string>): RegExp {
	const names = [...aliases].sort((a, b) => b.length - a.length).map((alias) => escapeRegExp(escapeHtml(alias)));
	const parts = [...(names.length ? [`(${names.join('|')})`] : []), '(F-\\d{2})'];
	return new RegExp(`(?<![\\p{L}\\p{N}_-])(?:${parts.join('|')})(?![\\p{L}\\p{N}_])`, 'giu');
}

/**
 * Links the first mention of each alias per stretch of text between two headings, so a page
 * is not a sea of links; feedback numbers link every time because each one is a reference.
 */
export function addAutoLinks(html: string, ownSlug: string, context: AutoLinkContext): string {
	const byLowerCase = new Map<string, { alias: string; target: AutoLinkTarget }>();
	for (const [alias, target] of context.aliases) byLowerCase.set(alias.toLowerCase(), { alias, target });
	const pattern = createPattern(context.aliases.keys());
	const hasAliases = context.aliases.size > 0;
	let used = new Set<string>();

	return mapTextOutside(
		html,
		SKIPPED,
		(text) =>
			text.replace(pattern, (...match: unknown[]) => {
				const found = match[0] as string;
				if (hasAliases && match[1] !== undefined) {
					const hit = byLowerCase.get(decodeEntities(found).toLowerCase());
					if (!hit || hit.target.slug === ownSlug || used.has(hit.alias)) return found;
					used.add(hit.alias);
					const { slug, anchor } = hit.target;
					return link(anchor === null ? slug : `${slug}#${anchor}`, found);
				}
				const slug = context.feedbackRows.get(found);
				if (!slug || slug === ownSlug) return found;
				return link(`${slug}#${feedbackRowAnchor(found)}`, found);
			}),
		(tag) => {
			if (HEADING.test(tag.name) && !tag.closing) used = new Set();
		}
	);
}

const link = (href: string, html: string) => `<a class="auto" href="${escapeHtml(href)}">${html}</a>`;

/** Lets a feedback number anywhere in the portfolio link to its exact row in the feedback log. */
export function anchorFeedbackRows(html: string): { html: string; numbers: string[] } {
	const numbers: string[] = [];
	const out = html.replace(/<tr>(\s*<td[^>]*>\s*)(F-\d{2})(\s*<\/td>)/g, (_, before: string, number: string, after: string) => {
		numbers.push(number);
		return `<tr id="${feedbackRowAnchor(number)}">${before}${number}${after}`;
	});
	return { html: out, numbers };
}
