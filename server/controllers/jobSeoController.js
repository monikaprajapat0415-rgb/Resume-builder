import Job from '../models/Job.js';
import { loadTemplate } from '../utils/seoShell.js';
import { SITE_NAME } from '../utils/blogSeo.js';
import { jobHtml, jobsIndexHtml, jobSeo, jobsIndexSeo, jobNotFound } from '../utils/jobSeo.js';
import { loadJobView, liveFilter, landingJobs } from './jobController.js';
import { resolveLanding, landingContent, landingSeo, landingHtml, landingNotFound } from '../utils/jobLanding.js';
import { sendShell } from './blogSeoController.js';
import { isToolOn } from './toolSettingsController.js';

const guard = (fn) => async (req, res, next) => {
    try {
        if (!loadTemplate()) return next();
        await fn(req, res, next);
    } catch (e) {
        console.error('[seo] jobs render failed:', e.message);
        res.set('Retry-After', '120');
        if (!sendShell(res, 503, { ...jobNotFound(req.path), robots: 'noindex', fullTitle: SITE_NAME, description: 'Temporarily unavailable.', body: '' })) next();
    }
};

// GET /jobs
export const renderJobsIndex = guard(async (req, res) => {
    const f = liveFilter();
    const [jobs, total] = await Promise.all([Job.find(f).sort({ postedAt: -1, createdAt: -1 }).limit(50).select('slug title company location remote employmentType').lean(), Job.countDocuments(f)]);
    sendShell(res, 200, { ...jobsIndexSeo(), body: jobsIndexHtml({ jobs, total }) });
});

export const isClosedImported = async (slug) => Boolean(await Job.findOne({ slug: String(slug).slice(0, 160), active: false, hidden: { $ne: true }, sourceType: { $ne: 'employer' } }).select('_id').lean());

// GET /jobs/:slug - a closed job answers 404 (410 for a closed imported job) so Google drops it
export const renderJob = guard(async (req, res, next) => {
    const v = await loadJobView(req.params.slug);
    if (!v) {
        // A closed imported job is gone for good: 410 (admin switch "closedJobs410"). Anything else, such as an employer job
        // waiting for review, a hidden job or a slug that never existed, stays 404.
        if (await isToolOn('closedJobs410') && await isClosedImported(req.params.slug)) return sendShell(res, 410, jobNotFound(req.path)) || next();
        return sendShell(res, 404, jobNotFound(req.path)) || next();
    }
    sendShell(res, 200, { ...jobSeo(v.job), body: jobHtml(v) });
});

// GET /jobs/in/:country and /jobs/in/:country/:kind - unknown country or kind answers 404
export const renderLanding = guard(async (req, res, next) => {
    const r = resolveLanding(req.params.country, req.params.kind);
    if (!r) return sendShell(res, 404, landingNotFound(req.path)) || next();
    const { jobs, total } = await landingJobs(r, 30);
    const content = landingContent(r, total);
    sendShell(res, 200, { ...landingSeo(r, content, total, jobs), body: landingHtml(r, content, jobs) });
});
