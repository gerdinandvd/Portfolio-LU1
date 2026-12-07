import { error } from '@sveltejs/kit';
import { getAssetPaths, readContentAsset } from '#lib/server/site.ts';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

const CONTENT_TYPES: Record<string, string> = {
	png: 'image/png',
	jpg: 'image/jpeg',
	jpeg: 'image/jpeg',
	gif: 'image/gif',
	svg: 'image/svg+xml',
	webp: 'image/webp',
	pdf: 'application/pdf',
	m4a: 'audio/mp4',
	mp3: 'audio/mpeg',
	mp4: 'video/mp4'
};

export const entries: EntryGenerator = () => getAssetPaths().map((path) => ({ path }));

export const GET: RequestHandler = ({ params }) => {
	const bytes = readContentAsset(params.path);
	if (!bytes) error(404, 'Dit bestand bestaat niet.');
	const extension = params.path.split('.').pop()?.toLowerCase() ?? '';
	return new Response(bytes, {
		headers: { 'content-type': CONTENT_TYPES[extension] ?? 'application/octet-stream' }
	});
};
