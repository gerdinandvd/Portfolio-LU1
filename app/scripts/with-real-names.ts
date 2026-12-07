// Runs a command with the real names instead of the pseudonyms, e.g. `node scripts/with-real-names.ts vite build`.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { REAL_NAMES_FILE } from '../src/lib/infrastructure/content-files.ts';

const [command, ...args] = process.argv.slice(2);
if (!command) {
	console.error('usage: node scripts/with-real-names.ts <command> [args...]');
	process.exit(2);
}
if (!existsSync(REAL_NAMES_FILE)) {
	console.error(`${REAL_NAMES_FILE} does not exist; copy config/people.yaml to it and fill in the real names.`);
	process.exit(1);
}

// The shell finds `vite` through the node_modules/.bin that npm puts on PATH, on Windows as well.
const result = spawnSync([command, ...args].join(' '), {
	stdio: 'inherit',
	shell: true,
	env: { ...process.env, PORTFOLIO_REAL_NAMES: '1' }
});
process.exit(result.status ?? 1);
