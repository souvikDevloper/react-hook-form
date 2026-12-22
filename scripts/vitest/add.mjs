// Adds a test file to the list that Vitest runs and Jest leaves out: node scripts/vitest/add.mjs <file>
import { readFileSync, writeFileSync } from 'node:fs';

const list = new URL('./migrated.json', import.meta.url);
const file = process.argv[2];

if (!file) {
  throw new Error('Usage: node scripts/vitest/add.mjs <file>');
}

const files = new Set(JSON.parse(readFileSync(list, 'utf8')));
files.add(file);
writeFileSync(
  list,
  `${JSON.stringify(
    [...files].sort((a, b) => a.localeCompare(b)),
    null,
    2,
  )}\n`,
);
