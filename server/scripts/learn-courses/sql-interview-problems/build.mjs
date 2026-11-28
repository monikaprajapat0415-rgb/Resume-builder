// Runs every code/q-*.sql against a fresh in-memory copy of code/setup.sql and writes code/q-*.out with the real result of the LAST
// statement. Run it after any change to setup.sql or a query:  node scripts/learn-courses/sql-interview-problems/build.mjs
// Lessons quote these .out files, so the text can never drift from what the query really prints.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'code');
const setup = fs.readFileSync(path.join(dir, 'setup.sql'), 'utf8');
const split = (sql) => sql.split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter((s) => s && !/^(--[^\n]*\n?)+$/.test(s));
const cell = (v) => (v === null ? 'NULL' : String(v));
export const table = (rows) => {
  if (!rows.length) return '(no rows)';
  const cols = Object.keys(rows[0]);
  const w = cols.map((c) => Math.max(c.length, ...rows.map((r) => cell(r[c]).length)));
  const line = (vals) => vals.map((v, i) => v.padEnd(w[i])).join(' | ').trimEnd();
  return [line(cols), ...rows.map((r) => line(cols.map((c) => cell(r[c]))))].join('\n');
};
let n = 0;
for (const f of fs.readdirSync(dir).filter((x) => /^q-.*\.sql$/.test(x)).sort()) {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(setup);
  const stmts = split(fs.readFileSync(path.join(dir, f), 'utf8'));
  let last = null;
  for (const s of stmts) {
    const stmt = db.prepare(s);
    last = /^(select|with|explain)/i.test(s.replace(/^(--[^\n]*\n)+/g, '').trim()) ? stmt.all() : (stmt.run(), last);
  }
  if (last && last[0] && 'detail' in last[0]) last = last.map((r) => ({ plan: r.detail }));   // EXPLAIN QUERY PLAN: keep only the readable part
  fs.writeFileSync(path.join(dir, f.replace(/\.sql$/, '.out')), table(last || []) + '\n');
  n++;
}
console.log(`built ${n} outputs`);
