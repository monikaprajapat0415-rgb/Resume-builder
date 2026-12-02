// Run: node --test server/tests/robotsApi.test.mjs
// robots.txt keeps Googlebot out of /api/ on the main host (only the app shell answers there) and still allows every public page.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const txt = fs.readFileSync(fileURLToPath(new URL('../../client/public/robots.txt', import.meta.url)), 'utf8');
const lines = txt.split('\n').map((l) => l.trim());

test('robots.txt disallows /api/ and keeps the existing rules', () => {
  assert.ok(lines.includes('Disallow: /api/'));
  for (const d of ['Disallow: /app', 'Disallow: /admin', 'Disallow: /view/', 'Allow: /']) assert.ok(lines.includes(d), d);
  assert.ok(lines.some((l) => l.startsWith('Sitemap: https://primeresumeai.com/sitemap.xml')));
});
test('nothing public is blocked by accident', () => {
  const dis = lines.filter((l) => l.startsWith('Disallow:')).map((l) => l.slice(9).trim());
  for (const p of ['/', '/blog', '/learn', '/jobs', '/products', '/features/ats-checker', '/templates', '/about']) {
    assert.ok(!dis.some((d) => d && p.startsWith(d)), `${p} must stay crawlable`);
  }
});
