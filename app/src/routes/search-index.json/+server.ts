import { json } from '@sveltejs/kit';
import { getSearchIndex } from '#lib/server/site.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => json(getSearchIndex());
