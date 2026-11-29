// Builds a short cheat sheet from published interview questions. Pure helpers here; the PDF itself is drawn in cheatSheetPdf.js.
const cleanText = (t) => String(t || '').replace(/```[\s\S]*?```/g, ' ').replace(/`/g, '').replace(/\s+/g, ' ').trim()

// First sentences of a model answer, up to maxChars, cut at a sentence end (never mid-word).
export const shortAnswer = (answer, maxChars = 260) => {
  const t = cleanText(answer)
  if (t.length <= maxChars) return t
  const parts = t.match(/[^.!?]+[.!?]+(\s|$)/g) || []
  let out = ''
  for (const p of parts) { if ((out + p).length > maxChars) break; out += p }
  if (out.trim()) return out.trim()
  const cut = t.slice(0, maxChars)
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 40)).trim() + '...'
}

// Picks the questions for the sheet: the level filter first, then the order they have on the page, capped at max.
export const pickQuestions = (questions, { level = '', max = 40 } = {}) => {
  const list = (questions || []).filter((q) => q && q.question && q.modelAnswer && (!level || q.level === level || q.level === 'both'))
  return list.slice(0, Math.max(1, Math.min(200, Number(max) || 40)))
}

// Groups by category, keeping first-seen order.
export const groupByCategory = (questions) => {
  const map = new Map()
  for (const q of questions) { const c = q.category || 'General'; if (!map.has(c)) map.set(c, []); map.get(c).push(q) }
  return [...map].map(([category, items]) => ({ category, items }))
}

export const sheetFileName = (techSlug) => `${String(techSlug || 'interview').replace(/[^a-z0-9-]+/gi, '-').toLowerCase()}-interview-cheat-sheet.pdf`
