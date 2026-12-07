import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ASSET_FOLDER, type ContentError, type ContentSource } from '../domain/model.ts';

/** Resolved from the working directory, which is `app/` for every npm script. */
const PROJECT_ROOT = path.resolve(process.cwd(), '..');

const CONTENT_DIR = path.join(PROJECT_ROOT, 'content');
/**
 * The public repository only holds pseudonyms; real names live in a git-ignored file that a build
 * uses only when explicitly asked, so a plain build can never leak them.
 */
export const REAL_NAMES = process.env.PORTFOLIO_REAL_NAMES === '1';
export const PSEUDONYMS_FILE = path.join(PROJECT_ROOT, 'config', 'people.yaml');
export const REAL_NAMES_FILE = path.join(PROJECT_ROOT, 'config', 'people.local.yaml');
const PEOPLE_FILE = REAL_NAMES ? REAL_NAMES_FILE : PSEUDONYMS_FILE;

/** Labels for errors that concern the content folder or the people file as a whole rather than one page. */
export const CONTENT_LABEL = 'content/';
export const PEOPLE_LABEL = REAL_NAMES ? 'config/people.local.yaml' : 'config/people.yaml';

/** Skips dotfiles, which the editor or OS leaves behind (`.DS_Store`) and which are no content. */
function listFiles(dir: string, prefix = ''): string[] {
	const files: string[] = [];
	for (const name of readdirSync(dir).sort()) {
		if (name.startsWith('.')) continue;
		const full = path.join(dir, name);
		const relative = prefix ? `${prefix}/${name}` : name;
		if (statSync(full).isDirectory()) files.push(...listFiles(full, relative));
		else files.push(relative);
	}
	return files;
}

export function readContentSource(dir: string = CONTENT_DIR): { source: ContentSource; errors: ContentError[] } {
	const empty: ContentSource = { pages: [], files: [] };
	if (!existsSync(dir) || !statSync(dir).isDirectory()) {
		return { source: empty, errors: [{ file: CONTENT_LABEL, message: `folder ${dir} does not exist` }] };
	}
	const files = listFiles(dir);
	const pages = files
		.filter((file) => file.endsWith('.md') && !file.startsWith(`${ASSET_FOLDER}/`))
		.map((file) => ({ file, text: readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n') }));
	if (pages.length === 0) {
		return { source: empty, errors: [{ file: CONTENT_LABEL, message: `folder ${dir} contains no Markdown pages` }] };
	}
	return { source: { pages, files }, errors: [] };
}

export function readPeopleText(file: string = PEOPLE_FILE): string | null {
	return existsSync(file) ? readFileSync(file, 'utf8') : null;
}

/**
 * Changes whenever a content file or the people file is added, removed or saved, so a cached site
 * can be reused until then.
 */
export function readContentStamp(dir: string = CONTENT_DIR, peopleFile: string = PEOPLE_FILE): string {
	const modified = (file: string) => (existsSync(file) ? statSync(file).mtimeMs : 0);
	const files = existsSync(dir) && statSync(dir).isDirectory() ? listFiles(dir) : [];
	return [`${peopleFile}:${modified(peopleFile)}`, ...files.map((file) => `${file}:${modified(path.join(dir, file))}`)].join('\n');
}

/** `relativePath` must come from the built site's asset list; the check here only keeps reads inside the folder. */
export function readAssetBytes(relativePath: string, dir: string = CONTENT_DIR): Uint8Array<ArrayBuffer> | null {
	const full = path.resolve(dir, relativePath);
	if (!full.startsWith(dir + path.sep) || !existsSync(full) || !statSync(full).isFile()) return null;
	return new Uint8Array(readFileSync(full));
}
