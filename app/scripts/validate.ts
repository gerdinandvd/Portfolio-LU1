// Checks content/ and config/people.yaml with the same pipeline as the build, but reports instead of throwing.
import { formatContentError, groupErrorsByFile } from '../src/lib/domain/errors.ts';
import { loadSite } from '../src/lib/server/load-site.ts';

const { site, people, pageFileCount, errors } = loadSite();

if (errors.length > 0) {
	for (const error of groupErrorsByFile(errors)) console.error(formatContentError(error));
	console.error(`\n${errors.length} error(s) in ${pageFileCount} page(s).`);
	process.exit(1);
}
console.log(`content OK: ${site.pages.length} pages, ${site.assets.length} assets, ${people.size} people.`);
