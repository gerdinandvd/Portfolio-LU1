import type { NavEntry, NavSection } from './model.ts';

export function isEntryActive(entry: NavEntry, slug: string): boolean {
	return entry.activeSlugs.includes(slug);
}

export function findCurrentSection(navigation: readonly NavSection[], slug: string): NavSection | null {
	return (
		navigation.find(
			(section) =>
				section.entries.some((entry) => isEntryActive(entry, slug)) ||
				section.folders.some((folder) => folder.entries.some((entry) => isEntryActive(entry, slug)))
		) ?? null
	);
}

/**
 * Titles such as "Koerslus - rode draad, groei en nieuwe koers" or "Taaklog (doel B - …)" are too long
 * for a row of tabs; the part before the subtitle names the page well enough there.
 */
export function shortTitle(title: string): string {
	const cut = title.search(/ - | \(/);
	return cut > 0 ? title.slice(0, cut) : title;
}

/**
 * Series labels usually repeat one word ("Week 5", "Week 6"); showing that word once keeps a row of
 * ten items short enough for one line.
 */
export function splitSeriesLabels(labels: readonly string[]): { prefix: string | null; items: string[] } {
	const words = labels.map((label) => label.split(' '));
	const first = words[0]?.[0];
	const shared = first !== undefined && words.every((parts) => parts.length > 1 && parts[0] === first);
	return shared ? { prefix: first, items: words.map((parts) => parts.slice(1).join(' ')) } : { prefix: null, items: [...labels] };
}
