// Run: OPENAI_API_KEY=x node --test server/tests/cheatSheetOff.test.mjs   (models stubbed, no MongoDB)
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

test('switch off answers 403', async () => {
  stubQuestions(); ToolSettings.findOne = () => ({ lean: async () => ({ cheatSheetTool: false }) });
  const r = await run(getCheatSheet, { params: { tech: 'sql' } });
  assert.equal(r.status, 403);
});
