import type { ContentError, NavEntry, NavSection, Page } from '../domain/model.ts';
import { SECTIONS, seriesName } from '../domain/sections.ts';

const byOrder = (a: { order: number; title: string }, b: { order: number; title: string }) =>
	a.order - b.order || a.title.localeCompare(b.title, 'nl');

export function seriesMembers(pages: readonly Page[], series: string): Page[] {
	return pages.filter((page) => page.series === series).sort(byOrder);
}

interface Line {
	order: number;
	title: string;
	entry: NavEntry;
	pages: Page[];
}

/** A series becomes one line that takes the place of its first page. */
function linesFor(pages: readonly Page[]): Line[] {
	const lines: Line[] = pages
		.filter((page) => !page.series)
		.map((page) => ({ order: page.order, title: page.title, entry: { title: page.title, href: page.slug, activeSlugs: [page.slug], series: null }, pages: [page] }));
	const seriesNames = new Set(pages.flatMap((page) => (page.series ? [page.series] : [])));
	for (const name of seriesNames) {
		const members = seriesMembers(pages, name);
		const title = seriesName(name);
		lines.push({
			order: members[0].order,
			title,
			entry: {
				title,
				href: members[0].slug,
				activeSlugs: members.map((page) => page.slug),
				series: members.map((page) => ({ label: page.label!, href: page.slug }))
			},
			pages: members
		});
	}
	return lines.sort(byOrder);
}

/** The navigation, and the same order flattened for previous/next. */
export function buildNavigation(pages: readonly Page[]): { navigation: NavSection[]; readingOrder: Page[] } {
	const navigation: NavSection[] = [];
	const readingOrder: Page[] = [];
	const take = (lines: Line[]) => {
		for (const line of lines) readingOrder.push(...line.pages);
		return lines.map((line) => line.entry);
	};
	for (const section of SECTIONS) {
		const inSection = pages.filter((page) => page.section === section.id);
		if (inSection.length === 0) continue;
		const entries = take(linesFor(inSection.filter((page) => !page.folder)));
		const folderNames = [...new Set(inSection.flatMap((page) => (page.folder ? [page.folder] : [])))].sort((a, b) => a.localeCompare(b, 'nl'));
		const folders = folderNames.map((name) => ({ name, entries: take(linesFor(inSection.filter((page) => page.folder === name))) }));
		navigation.push({ id: section.id, number: section.number, label: section.label, short: section.short, entries, folders });
	}
	return { navigation, readingOrder };
}

/** The navigation shows a series as one entry, which only works when all its pages sit in the same place. */
export function checkSeriesPlacement(pages: readonly Page[]): ContentError[] {
	const first = new Map<string, Page>();
	const errors: ContentError[] = [];
	for (const page of pages) {
		if (!page.series) continue;
		const other = first.get(page.series);
		if (!other) first.set(page.series, page);
		else if (other.section !== page.section || other.folder !== page.folder) {
			errors.push({
				file: page.file,
				message: `series "${page.series}" must stay in one section and folder; ${other.file} is in section ${other.section}${other.folder ? `, folder ${other.folder}` : ''}`
			});
		}
	}
	return errors;
}
