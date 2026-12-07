import type { Token, Tokens } from 'marked';
import { escapeHtml } from '../domain/html.ts';

// Only a person token counts as a speaker, so bold labels such as "**Situatie:**" stay ordinary text.
const SPEAKER = /^\{\{naam:[^}]+\}\}:$/;

function startsTurn(token: Token): boolean {
	if (token.type !== 'paragraph') return false;
	const first = (token as Tokens.Paragraph).tokens[0];
	return first?.type === 'strong' && SPEAKER.test((first as Tokens.Strong).text.trim());
}

const endsTurn = (token: Token) => token.type === 'heading' || token.type === 'hr' || startsTurn(token);

const html = (text: string): Tokens.HTML => ({ type: 'html', raw: '', text, block: true, pre: false });

/**
 * Wraps each speaker's turn in a transcript, from the bold name up to the next speaker, heading or
 * rule. Works in place because marked keeps reference links on the list object itself.
 */
export function groupTurns(tokens: Token[]): void {
	for (let start = 0; start < tokens.length; start++) {
		if (!startsTurn(tokens[start])) continue;
		let end = start + 1;
		while (end < tokens.length && !endsTurn(tokens[end])) end++;
		while (end - 1 > start && tokens[end - 1].type === 'space') end--;
		tokens.splice(end, 0, html('</div>\n'));
		tokens.splice(start, 0, html('<div class="turn">\n'));
		start = end + 1;
	}
}

/**
 * Names are only known after people tokens are replaced, so the initial for the avatar is added
 * afterwards. The first speaker is usually the interviewer and is drawn quieter than the others.
 */
export function labelTurns(page: string): string {
	let first: string | null = null;
	return page.replace(/<div class="turn">(\s*<p><strong>)([^<]+?):<\/strong>/g, (_match, between: string, name: string) => {
		first ??= name;
		const initial = escapeHtml([...name.trim()][0] ?? '');
		const speaker = name === first ? 'first' : 'other';
		return `<div class="turn" data-initial="${initial}" data-speaker="${speaker}">${between}${name}:</strong>`;
	});
}
