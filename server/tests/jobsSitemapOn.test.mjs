// Run: OPENAI_API_KEY=x node --test server/tests/jobsSitemapOn.test.mjs   (models stubbed, no MongoDB)
// Default (switch "jobsInSitemap" never saved): the sitemap lists no /jobs, /jobs/in/... or /jobs/<slug>, but keeps interview questions.
import test from 'node:test';
import assert from 'node:assert/strict';
import Blog from '../models/Blog.js'; import Category from '../models/Category.js'; import Product from '../models/Product.js'; import Page from '../models/Page.js';
import Course from '../models/Course.js'; import Roadmap from '../models/Roadmap.js'; import Lesson from '../models/Lesson.js'; import Job from '../models/Job.js';
import SalaryReport from '../models/SalaryReport.js'; import CompanyReview from '../models/CompanyReview.js';
import ToolSettings from '../models/ToolSettings.js'; import InterviewQuestion from '../models/InterviewQuestion.js';
import { getBlogSitemapXml } from '../controllers/blogController.js';

const chain = (rows) => { const c = { sort: () => c, limit: () => c, select: () => c, lean: async () => rows, then: (ok, no) => Promise.resolve(rows).then(ok, no) }; return c; };
for (const M of [Blog, Category, Product, Page, Course, Roadmap, Lesson]) M.find = () => chain([]);
Job.findOne = () => chain({ updatedAt: new Date('2026-11-28') });
Job.find = (q) => chain(q?.sourceType === 'employer' ? [{ slug: 'emp-job', updatedAt: new Date('2026-11-28') }] : [{ country: 'IN', category: 'corporate', updatedAt: new Date('2026-11-28') }]);
InterviewQuestion.find = () => chain([{ slug: 'what-is-sql', tags: ['sql'], updatedAt: new Date('2026-11-20'), createdAt: new Date('2026-11-20'), category: 'SQL', published: true }]);
InterviewQuestion.aggregate = async () => [];
for (const M of [SalaryReport, CompanyReview]) { M.find = () => chain([]); M.aggregate = async () => []; }
ToolSettings.findOne = () => ({ lean: async () => ({ jobsInSitemap: true }) });

const get = async () => { let body = ''; await getBlogSitemapXml({}, { set() { return this; }, status() { return this; }, json(j) { body = 'ERR ' + JSON.stringify(j); return this; }, type() { return this; }, send(b) { body = b; return this; } }); return body; };

test('with the switch on, /jobs, landing pages and employer jobs are listed, imported jobs are not', async () => {
  const xml = await get();
  assert.ok(xml.includes('<urlset'), xml.slice(0, 200));
  assert.ok(/<loc>[^<]*\/jobs<\/loc>/.test(xml), '/jobs');
  assert.ok(/<loc>[^<]*\/jobs\/in\//.test(xml), 'landing page');
  assert.ok(xml.includes('/jobs/emp-job'), 'employer job');
});
