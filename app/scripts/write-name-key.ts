// Writes the list that tells assessors which pseudonym stands for whom; it is handed over with the
// portfolio and never committed.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { parsePeople } from '../src/lib/content/people.ts';
import { PSEUDONYMS_FILE, readPeopleText, REAL_NAMES_FILE } from '../src/lib/infrastructure/content-files.ts';

const OUTPUT_FILE = path.join(path.dirname(REAL_NAMES_FILE), 'naamsleutel.local.md');

const pseudonyms = parsePeople(readPeopleText(PSEUDONYMS_FILE), 'config/people.yaml');
const realNames = parsePeople(readPeopleText(REAL_NAMES_FILE), 'config/people.local.yaml');
const errors = [...pseudonyms.errors, ...realNames.errors];
for (const id of pseudonyms.people.keys()) {
	if (!realNames.people.has(id)) errors.push({ file: 'config/people.local.yaml', message: `person "${id}" is missing` });
}
if (errors.length > 0) {
	for (const error of errors) console.error(`${error.file}: ${error.message}`);
	process.exit(1);
}

/** Roles are optional and only exist in the local file, because a role can identify someone as well as a name. */
function readRoles(): Map<string, string> {
	const data = parseYaml(readFileSync(REAL_NAMES_FILE, 'utf8')) as { people: Record<string, { role?: unknown }> };
	const roles = new Map<string, string>();
	for (const [id, value] of Object.entries(data.people)) {
		if (typeof value?.role === 'string') roles.set(id, value.role);
	}
	return roles;
}

const roles = readRoles();
const rows = [...pseudonyms.people].map(
	([id, pseudonym]) => `| ${pseudonym} | ${realNames.people.get(id)} | ${roles.get(id) ?? ''} |`
);
const text = [
	'# Naamsleutel',
	'',
	'In de openbare versie van het portfolio staan schuilnamen. Deze lijst geeft per schuilnaam de echte naam.',
	'',
	'| Schuilnaam | Echte naam | Rol |',
	'| --- | --- | --- |',
	...rows,
	''
].join('\n');
writeFileSync(OUTPUT_FILE, text, 'utf8');
console.log(`wrote ${OUTPUT_FILE}`);
