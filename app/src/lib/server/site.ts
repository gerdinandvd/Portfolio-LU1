import { dev } from '$app/env';
import { resolve } from '$app/paths';
import { selectPageView } from '../content/page-view.ts';
import { selectSearchIndex } from '../content/search-index.ts';
import { ContentBuildError } from '../domain/errors.ts';
import { ASSET_FOLDER, type PageView, type SearchEntry, type Site } from '../domain/model.ts';
import { readAssetBytes, readContentStamp } from '../infrastructure/content-files.ts';
import { loadSite } from './load-site.ts';

let cached: { site: Site; stamp: string } | undefined;

/** The built site. Throws a `ContentBuildError` listing every content problem, so a broken page never ships. */
export function getSite(): Site {
	if (cached && !dev) return cached.site;
	// The dev server rebuilds only after a content file changes, so edits show up without a restart
	// while the several loads of one request share a single build.
	const stamp = dev ? readContentStamp() : '';
	if (cached && cached.stamp === stamp) return cached.site;
	const { site, errors } = loadSite();
	if (errors.length > 0) throw new ContentBuildError(errors);
	cached = { site, stamp };
	return site;
}

export function getPageView(slug: string): PageView | null {
	const view = selectPageView(getSite(), slug);
	if (!view) return null;
	return {
		...view,
		intro: { ...view.intro, html: withBasePath(view.intro.html) },
		versions: view.versions.map((version) => ({ ...version, html: withBasePath(version.html) }))
	};
}

const ROOT_RELATIVE_URL = /\b(href|src)="(\/(?!\/)[^"]*)"/g;

/**
 * The content pipeline writes root-relative links and compares them with slugs, so the base path is
 * added to page HTML on the way out instead of being stored in it.
 */
function withBasePath(html: string): string {
	return html.replace(ROOT_RELATIVE_URL, (_, attribute: string, url: string) => `${attribute}="${resolve(url)}"`);
}

export function getSearchIndex(): SearchEntry[] {
	return selectSearchIndex(getSite());
}

const ASSET_PREFIX = `${ASSET_FOLDER}/`;

/** Paths of the assets below the asset folder, as they appear in the URL after `/bestanden/`. */
export function getAssetPaths(): string[] {
	return getSite().assets.map((asset) => asset.slice(ASSET_PREFIX.length));
}

/** @param path Path below the asset folder, as returned by `getAssetPaths`. Returns null for anything that is not a known asset. */
export function readContentAsset(path: string): Uint8Array<ArrayBuffer> | null {
	const file = ASSET_PREFIX + path;
	return getSite().assets.includes(file) ? readAssetBytes(file) : null;
}
