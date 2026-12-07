import { ASSET_FOLDER, type ContentError, type ContentSource, type Page, type People, type Site } from '../domain/model.ts';
import { addAutoLinks, anchorFeedbackRows, feedbackRowAnchor, type AutoLinkTarget } from './autolinks.ts';
import { splitVersions } from './blocks.ts';
import { checkEditorialRules } from './editorial.ts';
import { parseFrontmatter, type PageMeta } from './frontmatter.ts';
import { toPlainText } from './html.ts';
import type { AnchorReference, LinkContext } from './links.ts';
import { renderMarkdown } from './markdown.ts';
import { buildNavigation, checkSeriesPlacement } from './navigation.ts';
import { replaceNamesInHtml, replaceNamesInText } from './people.ts';
import { labelTurns } from './transcript.ts';

interface RenderedPage {
	file: string;
	meta: PageMeta | null;
	html: string;
	anchors: Set<string>;
	references: AnchorReference[];
}

/** How errors about the content folder and the people file as a whole are labelled. */
export interface SourceLabels {
	content: string;
	people: string;
}

/**
 * Turns the content into a site and reports every problem it finds. The site is always returned,
 * built from the pages that could be read, so one broken page does not hide the errors in the others.
 */
export function buildSite(source: ContentSource, people: People, labels: SourceLabels): { site: Site; errors: ContentError[] } {
	const errors: ContentError[] = [];
	const report = (file: string) => (message: string) => errors.push({ file, message });

	const parsed = source.pages.map(({ file, text }) => {
		checkEditorialRules(text).forEach(report(file));
		const result = parseFrontmatter(text);
		result.errors.forEach(report(file));
		return { file, ...result };
	});

	const fileBySlug = new Map<string, string>();
	for (const page of parsed) {
		if (!page.meta) continue;
		const other = fileBySlug.get(page.meta.slug);
		if (other !== undefined) {
			report(page.file)(`slug ${page.meta.slug} is also used by ${other}`);
			page.meta = null;
		} else fileBySlug.set(page.meta.slug, page.file);
	}
	if (!fileBySlug.has('/') && parsed.length > 0) report(labels.content)('no page has slug "/" (the reading guide)');

	const linkContext: LinkContext = {
		slugByFile: new Map([...fileBySlug].map(([slug, file]) => [file, slug])),
		pageFiles: new Set(parsed.map((page) => page.file)),
		files: new Set(source.files)
	};

	const feedbackRows = new Map<string, string>();
	const feedbackRowFiles = new Map<string, string>();
	const rendered: RenderedPage[] = parsed.map((page) => {
		const markdown = renderMarkdown(page.body, page.file, linkContext);
		markdown.errors.forEach(report(page.file));
		const { html, numbers } = anchorFeedbackRows(markdown.html);
		const rowAnchors = new Set<string>();
		for (const number of numbers) {
			const anchor = feedbackRowAnchor(number);
			if (rowAnchors.has(anchor)) report(page.file)(`feedback number ${number} has more than one row on this page`);
			else if (markdown.anchors.has(anchor)) report(page.file)(`heading #${anchor} has the same anchor as the row of feedback number ${number}`);
			rowAnchors.add(anchor);
			markdown.anchors.add(anchor);

			const owner = feedbackRowFiles.get(number);
			if (owner === undefined) {
				feedbackRowFiles.set(number, page.file);
				if (page.meta) feedbackRows.set(number, page.meta.slug);
			} else if (owner !== page.file) {
				report(page.file)(`feedback number ${number} also has a row in ${owner}`);
			}
		}
		return { file: page.file, meta: page.meta, html, anchors: markdown.anchors, references: markdown.references };
	});

	const anchorsByFile = new Map(rendered.map((page) => [page.file, page.anchors]));
	for (const page of rendered) {
		for (const reference of page.references) {
			if (anchorsByFile.get(reference.file)?.has(reference.anchor)) continue;
			const where = reference.file === page.file ? 'this page' : reference.file;
			report(page.file)(`link "${reference.href}": heading #${reference.anchor} does not exist in ${where}`);
		}
	}

	const aliases = collectAliases(rendered, report);

	const pages: Page[] = [];
	for (const page of rendered) {
		const unknown = new Set<string>();
		const onUnknown = (id: string) => unknown.add(id);
		const linked = page.meta ? addAutoLinks(page.html, page.meta.slug, { aliases, feedbackRows }) : page.html;
		const html = labelTurns(replaceNamesInHtml(linked, people, onUnknown));
		const title = page.meta ? replaceNamesInText(page.meta.title, people, onUnknown) : '';
		for (const id of unknown) report(page.file)(`unknown person id "${id}" in {{naam:${id}}}; add it to ${labels.people}`);
		if (!page.meta) continue;

		const { intro, versions } = splitVersions(html);
		const { meta } = page;
		pages.push({
			file: page.file,
			slug: meta.slug,
			title,
			section: meta.section,
			order: meta.order,
			folder: meta.folder,
			series: meta.series,
			label: meta.label,
			intro,
			versions,
			plainText: toPlainText(html)
		});
	}
	errors.push(...checkSeriesPlacement(pages));

	const { navigation, readingOrder } = buildNavigation(pages);
	return {
		site: {
			pages,
			pagesBySlug: new Map(pages.map((page) => [page.slug, page])),
			navigation,
			readingOrder,
			assets: source.files.filter((file) => file.startsWith(`${ASSET_FOLDER}/`))
		},
		errors
	};
}

function collectAliases(rendered: readonly RenderedPage[], report: (file: string) => (message: string) => void): Map<string, AutoLinkTarget> {
	const aliases = new Map<string, AutoLinkTarget>();
	const ownerByLowerCase = new Map<string, string>();
	for (const page of rendered) {
		if (!page.meta) continue;
		for (const [name, { anchor }] of page.meta.aliases) {
			const owner = ownerByLowerCase.get(name.toLowerCase());
			if (owner !== undefined) {
				report(page.file)(`alias "${name}" is also used by ${owner}`);
				continue;
			}
			if (anchor !== null && !page.anchors.has(anchor)) {
				report(page.file)(`alias "${name}" points to #${anchor}, which is not a heading on this page`);
				continue;
			}
			ownerByLowerCase.set(name.toLowerCase(), page.file);
			aliases.set(name, { slug: page.meta.slug, anchor });
		}
	}
	return aliases;
}
