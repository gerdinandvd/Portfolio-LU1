import { Marked, Renderer, type Tokens } from 'marked';
import { createAnchorGenerator } from '../domain/anchors.ts';
import { escapeHtml } from '../domain/html.ts';
import { resolveLink, type AnchorReference, type LinkContext } from './links.ts';
import { groupTurns } from './transcript.ts';

// Status words in a table cell get a marker whose shape, not colour, carries the meaning.
const STATUS_BY_TEXT: ReadonlyMap<string, string> = new Map([
	['verwerkt', 'done'],
	['ja', 'done'],
	['deels verwerkt', 'partial'],
	['loopt', 'open'],
	['nee', 'none']
]);

// Provenance lines under a log entry; they read as a quiet footnote, not as body text.
const META_PARAGRAPH = /^(Ingevuld|Bronnen):/;

const AUDIO_FILE = /\.(m4a|mp3|wav|ogg)$/i;

interface RenderedMarkdown {
	html: string;
	anchors: Set<string>;
	references: AnchorReference[];
	errors: string[];
}

// A visible URL still tells the reader where the link goes; a source path or file name means nothing on the rendered page.
function looksLikeFilePath(text: string): boolean {
	const trimmed = text.trim();
	if (/\s/.test(trimmed) || /^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return false;
	return trimmed.includes('/') || /\.md$/i.test(trimmed);
}

export function renderMarkdown(markdown: string, file: string, context: LinkContext): RenderedMarkdown {
	const nextAnchor = createAnchorGenerator();
	const anchors = new Set<string>();
	const references: AnchorReference[] = [];
	const errors: string[] = [];

	const marked = new Marked({
		gfm: true,
		hooks: {
			processAllTokens(tokens) {
				groupTurns(tokens);
				return tokens;
			}
		},
		walkTokens(token) {
			if (token.type !== 'link' && token.type !== 'image') return;
			const link = token as Tokens.Link | Tokens.Image;
			if (token.type === 'link' && looksLikeFilePath(link.text)) {
				errors.push(`link text "${link.text}" is a file path; describe what the reader will find instead`);
			}
			const resolution = resolveLink(link.href, file, context);
			if ('error' in resolution) {
				errors.push(resolution.error);
				return;
			}
			link.href = resolution.href;
			if (resolution.reference) references.push(resolution.reference);
		},
		renderer: {
			heading({ tokens, depth, text }) {
				// `text` is the heading as written, so the anchor matches GitHub even when it contains a name token.
				const anchor = nextAnchor(text);
				anchors.add(anchor);
				return `<h${depth} id="${anchor}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
			},
			// Wide tables scroll on their own instead of widening the page.
			table(token) {
				return `<div class="table-scroll" tabindex="0" role="region" aria-label="Tabel">${Renderer.prototype.table.call(this, token).trimEnd()}</div>\n`;
			},
			// Only the cell content is wrapped; the feedback row anchors need an F-number directly inside the first <td>.
			tablecell(token) {
				const status = token.header ? undefined : STATUS_BY_TEXT.get(token.text.trim().toLowerCase());
				if (!status) return Renderer.prototype.tablecell.call(this, token);
				const open = token.align ? `<td align="${token.align}">` : '<td>';
				return `${open}<span class="status" data-status="${status}">${this.parser.parseInline(token.tokens)}</span></td>\n`;
			},
			// A recording linked on its own line can be played on the page; the link stays for downloading.
			paragraph(token) {
				if (META_PARAGRAPH.test(token.text)) {
					return `<p class="meta">${this.parser.parseInline(token.tokens)}</p>\n`;
				}
				const [only] = token.tokens;
				if (token.tokens.length !== 1 || only.type !== 'link' || !AUDIO_FILE.test((only as Tokens.Link).href)) {
					return Renderer.prototype.paragraph.call(this, token);
				}
				const src = escapeHtml((only as Tokens.Link).href);
				return `<figure class="audio"><audio controls preload="metadata" src="${src}"></audio><figcaption>${this.parser.parseInline(token.tokens)}</figcaption></figure>\n`;
			}
		}
	});
	const html = marked.parse(markdown, { async: false });
	return { html, anchors, references, errors };
}
