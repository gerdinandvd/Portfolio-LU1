import { error } from '@sveltejs/kit';
import { getPageView, getSite } from '#lib/server/site.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => getSite().pages.map((page) => ({ slug: page.slug.slice(1) }));

export const load: PageServerLoad = ({ params }) => {
	const view = getPageView('/' + params.slug);
	if (!view) error(404, 'Deze pagina bestaat niet.');
	return { view };
};
