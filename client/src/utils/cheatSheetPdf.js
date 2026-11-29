import { shortAnswer, pickQuestions, groupByCategory, sheetFileName } from './cheatSheet'

// Draws the cheat sheet with jsPDF (loaded on click only). Text is plain so it stays searchable and prints in black and white.
export const downloadCheatSheet = async ({ tech, questions, level = '', max = 40, origin }) => {
  const { default: jsPDF } = await import('jspdf')
  const picked = pickQuestions(questions, { level, max })
  const groups = groupByCategory(picked)
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 48, maxW = W - M * 2
  const url = `${origin || ''}/jobs/interview-questions/tech/${tech.slug}`
  let y = M
  const footer = () => { doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(110); doc.text(`Full model answers: ${url}`, M, H - 24); doc.text(`Page ${doc.getNumberOfPages()}`, W - M, H - 24, { align: 'right' }) }
  const room = (h) => { if (y + h > H - 44) { footer(); doc.addPage(); y = M } }
  footer()
  doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.setTextColor(20); doc.text(`${tech.name} interview cheat sheet`, M, y + 12); y += 30
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(90)
  for (const l of doc.splitTextToSize(`${picked.length} questions with a short answer for each. These are summaries to revise from, not a promise of what you will be asked. Read the full model answers at ${url}`, maxW)) { doc.text(l, M, y); y += 13 }
  y += 8
  for (const g of groups) {
    room(40); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(30); doc.text(g.category, M, y + 10); y += 22
    for (const q of g.items) {
      const ql = doc.splitTextToSize(q.question, maxW)
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10)
      const al = doc.splitTextToSize(shortAnswer(q.modelAnswer), maxW)
      room(ql.length * 13 + al.length * 12.5 + 14)
      doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5); doc.setTextColor(20); for (const l of ql) { doc.text(l, M, y); y += 13 }
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(60); for (const l of al) { doc.text(l, M, y); y += 12.5 }
      y += 10
    }
  }
  doc.save(sheetFileName(tech.slug))
  return picked.length
}
