import matter from 'gray-matter';
import { ASSET_FOLDER, type SectionId } from '../domain/model.ts';
import { SEARCH_INDEX_PATH } from '../domain/search.ts';
import { findSection } from '../domain/sections.ts';

interface AliasTarget {
	/** Heading anchor on the page, without `#`, or null for the page itself. */
	anchor: string | null;
}

export interface PageMeta {
	title: string;
	slug: string;
	section: SectionId;
	order: number;
	folder: string | null;
	series: string | null;
	label: string | null;
	aliases: Map<string, AliasTarget>;
}

interface ParsedPage {
	meta: PageMeta | null;
	body: string;
	errors: string[];
}

const KNOWN_FIELDS = new Set(['title', 'slug', 'section', 'order', 'folder', 'series', 'label', 'aliases']);

const isBlank = (value: unknown) => value === undefined || value === null || value === '';
const optionalString = (value: unknown) => (isBlank(value) ? null : String(value));

function slugProblem(slug: string): string | null {
	if (!slug.startsWith('/')) return `slug "${slug}" must start with /`;
	if (slug !== '/' && slug.endsWith('/')) return `slug "${slug}" must not end with /`;
	// These URLs already serve the assets and the search index.
	const assetRoot = `/${ASSET_FOLDER}`;
	if (slug === assetRoot || slug.startsWith(`${assetRoot}/`) || slug === SEARCH_INDEX_PATH) return `slug "${slug}" is reserved`;
	return null;
}

function parseAliases(value: unknown, errors: string[]): Map<string, AliasTarget> {
	const aliases = new Map<string, AliasTarget>();
	if (isBlank(value)) return aliases;
	if (Array.isArray(value)) {
		for (const name of value) {
			if (isBlank(name) || typeof name === 'object') errors.push(`alias ${JSON.stringify(name)} is not a name`);
			else aliases.set(String(name), { anchor: null });
		}
	} else if (typeof value === 'object') {
		for (const [name, target] of Object.entries(value as Record<string, unknown>)) {
			if (typeof target !== 'string' || !target.trim()) errors.push(`alias "${name}" must map to a heading like "#heading"`);
			else aliases.set(name, { anchor: target.trim().replace(/^#/, '') });
		}
	} else {
		errors.push('"aliases" must be a list of names or a map from name to heading');
	}
	return aliases;
}

export function parseFrontmatter(text: string): ParsedPage {
	let parsed: matter.GrayMatterFile<string>;
	try {
		// Passing options skips gray-matter's cache, which hands out the same object for identical input.
		parsed = matter(text, {});
	} catch (error) {
		return { meta: null, body: text, errors: [`frontmatter is not valid YAML: ${(error as Error).message}`] };
	}
	const data = parsed.data as Record<string, unknown>;
	const body = parsed.content;
	const errors: string[] = [];

	if (Object.keys(data).length === 0) {
		return { meta: null, body, errors: ['frontmatter is missing'] };
	}
	for (const key of Object.keys(data)) if (!KNOWN_FIELDS.has(key)) errors.push(`unknown frontmatter field "${key}"`);
	for (const key of ['title', 'slug', 'section', 'order']) if (isBlank(data[key])) errors.push(`required field "${key}" is missing`);

	const slug = optionalString(data.slug);
	const badSlug = slug === null ? null : slugProblem(slug);
	if (badSlug !== null) errors.push(badSlug);

	const sectionValue = optionalString(data.section);
	const section = sectionValue === null ? undefined : findSection(sectionValue);
	if (sectionValue !== null && !section) errors.push(`unknown section "${sectionValue}"; use start, 1 to 5 or bijlagen`);

	const order = data.order;
	const validOrder = typeof order === 'number' && Number.isFinite(order);
	if (!isBlank(order) && !validOrder) errors.push(`order "${order}" is not a number`);

	const folder = optionalString(data.folder);
	if (section?.id === 'bijlagen' && folder === null) errors.push('pages in section bijlagen need a "folder"');

	const series = optionalString(data.series);
	const label = optionalString(data.label);
	if (series !== null && label === null) errors.push('pages with a "series" need a "label"');

	const aliases = parseAliases(data.aliases, errors);

	// A page with a broken optional field still takes part, so links to it do not report extra errors.
	if (slug === null || badSlug !== null || !section || isBlank(data.title) || !validOrder) {
		return { meta: null, body, errors };
	}
	return {
		meta: { title: String(data.title), slug, section: section.id, order, folder, series, label, aliases },
		body,
		errors
	};
}
