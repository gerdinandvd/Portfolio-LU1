import type { ContentError } from './model.ts';

export function formatContentError(error: ContentError): string {
	return `${error.file}: ${error.message}`;
}

/** Sorting is stable, so errors within one file keep the order in which they were found. */
export function groupErrorsByFile(errors: readonly ContentError[]): ContentError[] {
	return [...errors].sort((a, b) => a.file.localeCompare(b.file));
}

/** Thrown by the build so every content problem is visible at once, not only the first. */
export class ContentBuildError extends Error {
	readonly errors: readonly ContentError[];

	constructor(errors: readonly ContentError[]) {
		const grouped = groupErrorsByFile(errors);
		super(`${grouped.length} content error(s):\n${grouped.map(formatContentError).join('\n')}`);
		this.name = 'ContentBuildError';
		this.errors = grouped;
	}
}
