import type { Breadcrumb, LinkRef, Page, PageView, Site } from '../domain/model.ts';
import { headingAnchor } from '../domain/anchors.ts';
import { findSection, sectionHeading, seriesName, WEEK_SERIES } from '../domain/sections.ts';
import { findMentions, findUsages, hasUsages } from './mentions.ts';
import { seriesMembers } from './navigation.ts';

const linkTo = (page: Page | undefined): LinkRef | null => (page ? { title: page.title, href: page.slug } : null);

export function selectPageView(site: Site, slug: string): PageView | null {
	const page = site.pagesBySlug.get(slug);
	if (!page) return null;
	const members = page.series ? seriesMembers(site.pages, page.series) : [];

	const breadcrumbs: Breadcrumb[] = [{ label: 'Leeswijzer', href: '/' }];
	if (page.slug !== '/') {
		const section = findSection(page.section)!;
		const heading = sectionHeading(section);
		// Only numbered sections have a heading on the reading guide to link to.
		breadcrumbs.push({ label: heading, href: section.number ? `/#${headingAnchor(heading)}` : null });
		if (page.folder) breadcrumbs.push({ label: page.folder, href: null });
		if (page.series) breadcrumbs.push({ label: seriesName(page.series), href: members[0].slug });
	}

	const index = site.readingOrder.indexOf(page);
	return {
		title: page.title,
		slug: page.slug,
		breadcrumbs,
		intro: page.intro,
		versions: page.versions,
		previous: linkTo(site.readingOrder[index - 1]),
		next: linkTo(site.readingOrder[index + 1]),
		mentions: page.series === WEEK_SERIES ? findMentions(page, site.readingOrder) : null,
		usedIn: hasUsages(page) ? findUsages(page, site.readingOrder) : null
	};
}
