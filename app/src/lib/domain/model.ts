export type SectionId = 'start' | '1' | '2' | '3' | '4' | '5' | 'bijlagen';

/** Content-relative folder whose files are served as-is under the same URL path. */
export const ASSET_FOLDER = 'bestanden';

/** One Markdown page as read from disk. */
export interface ContentFile {
	/** Path relative to the content folder, with forward slashes. */
	file: string;
	text: string;
}

export interface ContentSource {
	pages: ContentFile[];
	/** Every file in the content folder, Markdown included, relative and with forward slashes. */
	files: string[];
}

/** Person id to display name. */
export type People = ReadonlyMap<string, string>;

export interface Heading {
	level: 2 | 3;
	/** Without `#`. */
	anchor: string;
	text: string;
}

export interface HtmlBlock {
	html: string;
	headings: Heading[];
}

export interface Version extends HtmlBlock {
	label: string;
}

export interface Page {
	/** Path relative to the content folder, e.g. `bewijs/weeklussen/week-09.md`. */
	file: string;
	slug: string;
	title: string;
	section: SectionId;
	order: number;
	folder: string | null;
	series: string | null;
	label: string | null;
	/** The whole page, or the part above the first version when the page has versions. */
	intro: HtmlBlock;
	versions: Version[];
	plainText: string;
}

export interface LinkRef {
	title: string;
	href: string;
}

export interface SeriesLink {
	label: string;
	href: string;
}

export interface NavEntry extends LinkRef {
	/** A series entry stays active on every page of the series. */
	activeSlugs: string[];
	/** The pages of a series in order; null for a single page. */
	series: SeriesLink[] | null;
}

export interface NavFolder {
	name: string;
	entries: NavEntry[];
}

export interface NavSection {
	id: SectionId;
	number: string | null;
	label: string;
	/** Fits in the top bar, where the full label is too long. */
	short: string;
	entries: NavEntry[];
	folders: NavFolder[];
}

export interface Site {
	pages: Page[];
	pagesBySlug: Map<string, Page>;
	navigation: NavSection[];
	/** Navigation order; drives previous/next. */
	readingOrder: Page[];
	/** Asset paths relative to the content folder, e.g. `bestanden/opname.m4a`. */
	assets: string[];
}

export interface Breadcrumb {
	label: string;
	href: string | null;
}

export interface Mention extends LinkRef {
	count: number;
	/** HTML snippets with the week wrapped in `<mark>`. */
	excerpts: string[];
}

export interface PageView {
	title: string;
	slug: string;
	breadcrumbs: Breadcrumb[];
	intro: HtmlBlock;
	versions: Version[];
	previous: LinkRef | null;
	next: LinkRef | null;
	mentions: { week: string; pages: Mention[] } | null;
	/** Pages that link to this appendix with an ordinary Markdown link; null when the page is not an appendix. */
	usedIn: LinkRef[] | null;
}

export interface SearchEntry {
	href: string;
	title: string;
	headings: [anchor: string, text: string][];
	text: string;
}

export interface ContentError {
	file: string;
	message: string;
}
