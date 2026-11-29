import test from 'node:test'
import assert from 'node:assert/strict'
import { shortAnswer, pickQuestions, groupByCategory, sheetFileName } from './cheatSheet.js'

test('shortAnswer cuts at a sentence end and drops code blocks', () => {
  const a = 'A join combines rows. It uses a key. ```select 1``` More text follows here and goes on for a long time to pass the limit.'
  const s = shortAnswer(a, 45)
  assert.equal(s, 'A join combines rows. It uses a key.')
  assert.ok(!s.includes('select'))
  assert.equal(shortAnswer('Short.', 200), 'Short.')
})
test('shortAnswer never cuts a word when there is no sentence end', () => {
  const s = shortAnswer('word '.repeat(100), 50)
  assert.ok(s.endsWith('...')); assert.ok(!/wor\.\.\.$/.test(s))
})
test('pickQuestions filters level, needs an answer, and caps', () => {
  const qs = [{ question: 'a', modelAnswer: 'x', level: 'fresher' }, { question: 'b', modelAnswer: 'x', level: 'experienced' }, { question: 'c', modelAnswer: 'x', level: 'both' }, { question: 'd', modelAnswer: '', level: 'both' }]
  assert.deepEqual(pickQuestions(qs, { level: 'fresher' }).map((q) => q.question), ['a', 'c'])
  assert.equal(pickQuestions(qs).length, 3)
  assert.equal(pickQuestions(qs, { max: 1 }).length, 1)
  assert.equal(pickQuestions(null).length, 0)
})
test('groupByCategory keeps first-seen order; file name is safe', () => {
  assert.deepEqual(groupByCategory([{ category: 'B' }, { category: 'A' }, { category: 'B' }]).map((g) => [g.category, g.items.length]), [['B', 2], ['A', 1]])
  assert.equal(sheetFileName('Node JS/../x'), 'node-js-x-interview-cheat-sheet.pdf')
})
