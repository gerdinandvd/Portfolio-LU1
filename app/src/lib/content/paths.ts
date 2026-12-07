// Content paths are always posix and relative to the content folder, whatever the OS.

/** Resolves `relative` against the folder of `from`; returns null when the result leaves the content folder. */
export function resolveContentPath(from: string, relative: string): string | null {
	const parts = from.split('/').slice(0, -1);
	for (const part of relative.split('/')) {
		if (part === '' || part === '.') continue;
		if (part === '..') {
			if (parts.length === 0) return null;
			parts.pop();
		} else parts.push(part);
	}
	return parts.join('/');
}
