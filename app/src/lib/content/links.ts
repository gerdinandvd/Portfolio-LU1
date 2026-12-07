import { ASSET_FOLDER } from '../domain/model.ts';
import { resolveContentPath } from './paths.ts';

export interface LinkContext {
	/** Content-relative Markdown file to slug, for every page with a usable slug. */
	slugByFile: ReadonlyMap<string, string>;
	/** Every Markdown file, also those whose frontmatter is broken, so their links are not reported twice. */
	pageFiles: ReadonlySet<string>;
	/** Every file in the content folder. */
	files: ReadonlySet<string>;
}

/** A link into a page whose anchor can only be checked once every page has been rendered. */
export interface AnchorReference {
	href: string;
	file: string;
	anchor: string;
}

type LinkResolution =
	| { href: string; reference?: AnchorReference }
	| { error: string };

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function decodeAnchor(anchor: string): string {
	try {
		return decodeURIComponent(anchor);
	} catch {
		return anchor;
	}
}

export function resolveLink(href: string, from: string, context: LinkContext): LinkResolution {
	const raw = href.trim();
	if (raw === '' || EXTERNAL.test(raw)) return { href: raw };
	if (raw.startsWith('#')) {
		return { href: raw, reference: { href, file: from, anchor: decodeAnchor(raw.slice(1)) } };
	}
	if (raw.startsWith('/')) return { error: `link "${href}" is absolute; use a relative link to the file` };

	const hashIndex = raw.indexOf('#');
	const pathPart = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw;
	const anchor = hashIndex >= 0 ? raw.slice(hashIndex + 1) : '';

	let decoded: string;
	try {
		decoded = decodeURIComponent(pathPart);
	} catch {
		return { error: `link "${href}" has an invalid path` };
	}
	const target = resolveContentPath(from, decoded);
	if (target === null) return { error: `link "${href}" points outside content/` };

	const pageFile = [target, target === '' ? 'index.md' : `${target}/index.md`].find((file) => context.pageFiles.has(file));
	if (pageFile !== undefined) {
		const slug = context.slugByFile.get(pageFile);
		if (slug === undefined) return { href: '#' };
		const fragment = anchor ? `#${anchor}` : '';
		return {
			href: slug + fragment,
			reference: anchor ? { href, file: pageFile, anchor: decodeAnchor(anchor) } : undefined
		};
	}
	if (context.files.has(target) && !target.endsWith('.md')) {
		if (!target.startsWith(`${ASSET_FOLDER}/`)) return { error: `link "${href}" points to ${target}, which is not in ${ASSET_FOLDER}/` };
		return { href: '/' + target.split('/').map(encodeURIComponent).join('/') + (anchor ? `#${anchor}` : '') };
	}
	return { error: `link "${href}" points to ${target || 'content/'}, which does not exist` };
}
