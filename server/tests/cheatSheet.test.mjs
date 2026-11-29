// Run: OPENAI_API_KEY=x node --test server/tests/cheatSheet.test.mjs   (models stubbed, no MongoDB)
import test from 'node:test';
import assert from 'node:assert/strict';
import ToolSettings from '../models/ToolSettings.js';
import InterviewQuestion from '../models/InterviewQuestion.js';
import { getCheatSheet } from '../controllers/communityController.js';

const run = async (fn, req) => { let status = 200, json; const headers = {}; await fn(req, { status(c) { status = c; return this; }, json(j) { json = j; return this; }, set(k, v) { headers[k] = v; return this; } }); return { status, json, headers }; };
const rows = [
  { question: 'What is a join?', category: 'Joins', level: 'fresher', modelAnswer: 'x'.repeat(2000) },
  { question: 'No answer yet', category: 'Joins', level: 'both', modelAnswer: '' },
];
const stubQuestions = () => {
  InterviewQuestion.aggregate = async () => [{ _id: 'sql', total: 2, fresher: 2, experienced: 1 }];
  InterviewQuestion.find = () => ({ sort() { return this; }, limit() { return this; }, select() { return this; }, lean: async () => rows });
};

test('switch on: returns trimmed answers, skips questions without one, cacheable', async () => {
  stubQuestions(); ToolSettings.findOne = () => ({ lean: async () => ({}) });
  const r = await run(getCheatSheet, { params: { tech: 'sql' } });
  assert.equal(r.status, 200); assert.equal(r.json.tech.name, 'SQL');
  assert.equal(r.json.questions.length, 1); assert.equal(r.json.questions[0].modelAnswer.length, 900);
  assert.match(r.headers['Cache-Control'], /max-age/);
});
test('unknown technology answers 404', async () => {
  stubQuestions(); InterviewQuestion.aggregate = async () => [];
  const r = await run(getCheatSheet, { params: { tech: 'nope' } });
  assert.equal(r.status, 404);
});
