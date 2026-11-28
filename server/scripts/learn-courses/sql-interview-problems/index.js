import { finish } from '../kit.js';
import { lessons as p1 } from './part1.js';
import { lessons as p2 } from './part2.js';
import { lessons as p3 } from './part3.js';

export const course = {
  title: 'SQL Interview Problems: 12 Classic Questions Solved',
  slug: 'sql-interview-problems',
  summary: 'Practise the SQL problems that interviews repeat: Nth highest salary, duplicates, top N per group, missing rows, running totals, streaks and NULL traps. Real outputs on one small database.',
  description: 'Free SQL interview practice. 12 lessons solve the classic problems with window functions, joins and CTEs, using one practice database and real query outputs.',
  level: 'Intermediate',
  topic: 'Data',
  badge: 'SQL',
  tags: ['sql', 'sql interview questions', 'window functions', 'joins', 'sqlite', 'data analysis'],
  order: 38,
  minWords: 600, // code-heavy: queries and outputs carry part of each lesson
  published: true,
  metaTitle: 'SQL Interview Problems: Free Practice',
  keywords: 'sql interview problems, sql interview questions and answers, nth highest salary sql, find duplicates sql, top n per group sql, window functions interview, gaps and islands sql',
};

export const lessons = finish([...p1, ...p2, ...p3]);
