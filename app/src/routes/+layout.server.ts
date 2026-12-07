import { getSite } from '#lib/server/site.ts';
import type { LayoutServerLoad } from './$types';

export const prerender = true;

export const load: LayoutServerLoad = () => {
	return { navigation: getSite().navigation };
};
