// Run: OPENAI_API_KEY=x node --test server/tests/closedJobs410.test.mjs   (models stubbed, no MongoDB)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Job from '../models/Job.js';
import ToolSettings from '../models/ToolSettings.js';
import { renderJob } from '../controllers/jobSeoController.js';
import { loadTemplate } from '../utils/seoShell.js';

// renderJob needs the built index.html; skip cleanly when the client has not been built.
const built = Boolean(loadTemplate());
let settings = {};
ToolSettings.findOne = () => ({ lean: async () => settings });
const docs = [
  { slug: 'closed-imported', active: false, sourceType: 'adzuna' },
  { slug: 'closed-employer', active: false, sourceType: 'employer' },
  { slug: 'hidden-imported', active: false, hidden: true, sourceType: 'adzuna' },
];
const match = (d, q) => Object.entries(q).every(([k, v]) => (v && typeof v === 'object' && '$ne' in v) ? d[k] !== v.$ne : (v && typeof v === 'object' && '$nin' in v) ? !v.$nin.includes(d[k]) : d[k] === v);
Job.findOne = (q) => ({ select() { return this; }, sort() { return this; }, lean: async () => docs.find((d) => d.active === true ? false : match(d, q)) || null });
Job.find = () => ({ sort() { return this; }, limit() { return this; }, select() { return this; }, lean: async () => [] });

const call = async (slug) => { let status; const res = { status(c) { status = c; return this; }, set() { return this; }, send() { return this; } }; await renderJob({ params: { slug }, path: `/jobs/${slug}` }, res, () => { status = status ?? 'next'; }); return status; };

test('closed imported job answers 410, employer, hidden and unknown answer 404', { skip: !built }, async () => {
  settings = {};
  assert.equal(await call('closed-imported'), 410);
  assert.equal(await call('closed-employer'), 404);
  assert.equal(await call('hidden-imported'), 404);
  assert.equal(await call('never-existed'), 404);
});
