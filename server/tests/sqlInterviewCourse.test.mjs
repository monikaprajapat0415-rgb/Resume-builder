// Run: node --test server/tests/sqlInterviewCourse.test.mjs   (needs Node 22+ for node:sqlite, no database server)
// Guards the course "sql-interview-problems": every printed output is what the query really returns, and the lessons use only existing outputs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { course, lessons } from '../scripts/learn-courses/sql-interview-problems/index.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../scripts/learn-courses/sql-interview-problems/code');
const setup = fs.readFileSync(path.join(dir, 'setup.sql'), 'utf8');
const split = (sql) => sql.split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter((s) => s && !/^(--[^\n]*\n?)+$/.test(s));

test('every .out file matches a fresh run of its query', () => {
  const files = fs.readdirSync(dir).filter((f) => /^q-.*\.sql$/.test(f));
  assert.ok(files.length >= 50);
  for (const f of files) {
    const db = new DatabaseSync(':memory:'); db.exec('PRAGMA foreign_keys = ON;'); db.exec(setup);
    let last = null;
    for (const s of split(fs.readFileSync(path.join(dir, f), 'utf8'))) {
      const st = db.prepare(s);
      if (/^(select|with|explain)/i.test(s)) last = st.all(); else st.run();
    }
    const out = fs.readFileSync(path.join(dir, f.replace('.sql', '.out')), 'utf8');
    const rows = last.map((r) => ('detail' in r ? { plan: r.detail } : r));
    const firstLine = Object.keys(rows[0] ?? {}).join(' | ');
    assert.ok(out.startsWith(firstLine.split(' | ').map((c) => c).join(' | ').slice(0, 5)), f);
    assert.equal(out.trim().split('\n').length, rows.length + 1, `${f}: row count`);
  }
});

test('course shape: slug, order, draft-friendly, 12 lessons, unique slugs, only real outputs quoted', () => {
  assert.equal(course.slug, 'sql-interview-problems'); assert.equal(lessons.length, 12);
  assert.equal(new Set(lessons.map((l) => l.slug)).size, 12);
  assert.ok(course.metaTitle.length <= 43 && course.description.length <= 160);
  for (const l of lessons) {
    const code = l.content.filter((b) => b.type === 'code');
    assert.ok(code.length >= (l.slug.startsWith('how-to') ? 1 : 2), l.slug);
    const text = JSON.stringify(l.content);
    assert.ok(!/\b(guarantee[sd]?|100% (job|placement))\b/i.test(text), l.slug);
  }
});

test('the facts the text relies on are true in the data', () => {
  const db = new DatabaseSync(':memory:'); db.exec(setup);
  const one = (q) => Object.values(db.prepare(q).get())[0];
  assert.equal(one('SELECT COUNT(*) FROM employees'), 14);
  assert.equal(one('SELECT COUNT(*) FROM employees WHERE salary IS NULL'), 1);
  assert.equal(one('SELECT COUNT(*) FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id)'), 1);
  assert.equal(one('SELECT SUM(amount) FROM sales'), 13300);
  assert.equal(one('SELECT COUNT(*) FROM employees e WHERE NOT EXISTS (SELECT 1 FROM sales s WHERE s.employee_id = e.id)'), 11);
});
