/**
 * Heading anchor as GitHub computes it, so links work the same in the editor, on GitHub and on the site.
 * Expects the heading text as written in Markdown.
 */
export function headingAnchor(text: string): string {
	return text
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*`]/g, '')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s_-]/gu, '')
		.replace(/ /g, '-');
}

/** Returns a function that gives each heading of one page a unique anchor: repeats get `-1`, `-2`. */
export function createAnchorGenerator(): (text: string) => string {
	const seen = new Map<string, number>();
	return (text) => {
		const base = headingAnchor(text.trim());
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		return count ? `${base}-${count}` : base;
	};
}
