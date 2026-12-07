// Helpers for the HTML that marked produces; the pipeline post-processes HTML instead of tokens
// because automatic links and names must also reach text inside tables and lists.

const NAMED_ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const MAX_CODE_POINT = 0x10ffff;

export function decodeEntities(text: string): string {
	return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
		if (entity[0] === '#') {
			const code = entity[1] === 'x' || entity[1] === 'X' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
			return Number.isFinite(code) && code <= MAX_CODE_POINT ? String.fromCodePoint(code) : match;
		}
		return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
	});
}

type HtmlToken =
	| { kind: 'text'; html: string }
	| { kind: 'tag'; html: string; name: string; closing: boolean }
	| { kind: 'comment'; html: string };

const TOKEN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>|[^<]+|</g;

function* htmlTokens(html: string): Generator<HtmlToken> {
	for (const match of html.matchAll(TOKEN)) {
		if (match[2]) yield { kind: 'tag', html: match[0], name: match[2].toLowerCase(), closing: match[1] === '/' };
		else if (match[0].startsWith('<!--')) yield { kind: 'comment', html: match[0] };
		else yield { kind: 'text', html: match[0] };
	}
}

/**
 * Rewrites text outside the given elements, leaving tags and comments untouched.
 * `onTag` sees every tag before it is copied, e.g. to reset state at a heading.
 */
export function mapTextOutside(
	html: string,
	skipped: ReadonlySet<string>,
	mapText: (html: string) => string,
	onTag?: (token: Extract<HtmlToken, { kind: 'tag' }>) => void
): string {
	let depth = 0;
	let out = '';
	for (const token of htmlTokens(html)) {
		if (token.kind === 'tag') {
			onTag?.(token);
			if (skipped.has(token.name)) depth = Math.max(0, depth + (token.closing ? -1 : 1));
			out += token.html;
		} else if (token.kind === 'text' && depth === 0) {
			out += mapText(token.html);
		} else {
			out += token.html;
		}
	}
	return out;
}

const BLOCK_TAGS = new Set(['p', 'li', 'td', 'th', 'tr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'br', 'pre', 'blockquote', 'div', 'section', 'ul', 'ol', 'table', 'hr']);

/** Plain text with one line per block, so excerpts can stop at the end of a paragraph or cell. */
export function toPlainText(html: string): string {
	let out = '';
	for (const token of htmlTokens(html)) {
		// Whitespace between tags is layout, not a line break, or every table cell would land on its own line.
		if (token.kind === 'text') out += token.html.trim() === '' ? ' ' : decodeEntities(token.html);
		else if (token.kind === 'tag' && BLOCK_TAGS.has(token.name)) {
			out += token.name === 'td' || token.name === 'th' ? (token.closing ? ' | ' : '') : '\n';
		}
	}
	return out
		.replace(/[ \t ]+/g, ' ')
		.replace(/ *\n[\n ]*/g, '\n')
		.split('\n')
		.map((line) => line.replace(/^ *\| */, '').replace(/ *\| *$/, '').replace(/ *\| */g, ' · '))
		.join('\n')
		.trim();
}
