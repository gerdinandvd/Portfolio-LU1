import { parse as parseYaml } from 'yaml';
import type { ContentError, People } from '../domain/model.ts';
import { escapeHtml } from '../domain/html.ts';
import { mapTextOutside } from './html.ts';

const NAME_TOKEN = /\{\{naam:([\w-]+)\}\}/g;
const CODE_TAGS = new Set(['code', 'pre']);

export function parsePeople(text: string | null, label: string): { people: People; errors: ContentError[] } {
	const people = new Map<string, string>();
	const errors: ContentError[] = [];
	if (text === null) return { people, errors: [{ file: label, message: 'file does not exist' }] };

	let data: unknown;
	try {
		data = parseYaml(text);
	} catch (error) {
		return { people, errors: [{ file: label, message: `invalid YAML: ${(error as Error).message}` }] };
	}
	const entries = (data as { people?: unknown } | null)?.people;
	if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
		return { people, errors: [{ file: label, message: 'expected a map under "people"' }] };
	}
	for (const [id, value] of Object.entries(entries)) {
		const display = (value as { display?: unknown } | null)?.display;
		if (typeof display === 'string' && display.trim()) people.set(id, display);
		else errors.push({ file: label, message: `person "${id}" has no "display" name` });
	}
	return { people, errors };
}

export type OnUnknownPerson = (id: string) => void;

function replace(text: string, people: People, onUnknown: OnUnknownPerson, escape: boolean): string {
	return text.replace(NAME_TOKEN, (token, id: string) => {
		const display = people.get(id);
		if (display === undefined) {
			onUnknown(id);
			return token;
		}
		return escape ? escapeHtml(display) : display;
	});
}

export function replaceNamesInText(text: string, people: People, onUnknown: OnUnknownPerson): string {
	return replace(text, people, onUnknown, false);
}

/** Code keeps the token literal so text can show the syntax itself. */
export function replaceNamesInHtml(html: string, people: People, onUnknown: OnUnknownPerson): string {
	return mapTextOutside(html, CODE_TAGS, (text) => replace(text, people, onUnknown, true));
}
