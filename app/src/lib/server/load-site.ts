// Kept free of SvelteKit imports so the validate script can run it with plain Node.
import { buildSite } from '../content/build-site.ts';
import { parsePeople } from '../content/people.ts';
import type { ContentError, People, Site } from '../domain/model.ts';
import { CONTENT_LABEL, PEOPLE_LABEL, readContentSource, readPeopleText } from '../infrastructure/content-files.ts';

/** Reads and builds the whole site, collecting the errors of every step instead of stopping at the first. */
export function loadSite(): { site: Site; people: People; pageFileCount: number; errors: ContentError[] } {
	const { source, errors: sourceErrors } = readContentSource();
	const { people, errors: peopleErrors } = parsePeople(readPeopleText(), PEOPLE_LABEL);
	const { site, errors } = buildSite(source, people, { content: CONTENT_LABEL, people: PEOPLE_LABEL });
	return { site, people, pageFileCount: source.pages.length, errors: [...sourceErrors, ...peopleErrors, ...errors] };
}
