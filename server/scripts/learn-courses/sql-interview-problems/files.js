// SQL files and their real output live in ./code. build.mjs runs every q-*.sql against setup.sql and writes the q-*.out files,
// so the text of a lesson can never drift from what the query really prints.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'code');
const read = (name) => fs.readFileSync(path.join(dir, name), 'utf8').replace(/\s+$/, '');
export const sql = (name) => read(`q-${name}.sql`);
export const out = (name) => read(`q-${name}.out`);
export const setup = () => read('setup.sql');
