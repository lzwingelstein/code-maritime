/**
 * Exam-format questions must not be answered by their look: across the bank, a right statement is neither
 * the shortest nor the longest more often than chance, and « seulement », « jamais »… are not a sign of a wrong one.
 */
import { describe, expect, it } from 'vitest'
import { EXAM_QUESTIONS as MARK_EXAMS } from './balisage/exam-questions'
import { EXAM_QUESTIONS as VESSEL_EXAMS } from './navires/exam-questions'
import { QUIZ_COURSES } from './index'
import type { ExamQuestion } from './shared'

const ALL: ExamQuestion[] = [
  ...Object.values(MARK_EXAMS).flat(),
  ...Object.values(VESSEL_EXAMS).flat(),
  ...QUIZ_COURSES.flatMap(c => c.cards.flatMap(k => k.exam ?? [])),
]

/** Questions whose single shortest (or longest) statement is right, and how many chance alone would give. */
function extreme(pick: (a: number, b: number) => boolean) {
  let hits = 0
  let chance = 0
  for (const q of ALL) {
    const lengths = q.statements.map(([s]) => s.length)
    const best = lengths.reduce((m, l) => (pick(l, m) ? l : m))
    const at = q.statements.filter(([s]) => s.length === best)
    if (at.length === 1 && at[0]![1]) hits++
    chance += q.statements.filter(([, t]) => t).length / 4
  }
  return { hits, chance }
}

const ABSOLUTE = /\b(seulement|uniquement|jamais|toujours|aucun|aucune|rien|n’importe)\b/i

describe('exam-format statements give nothing away by their look', () => {
  it('the right statement is not the shortest more often than chance, nor much less', () => {
    const { hits, chance } = extreme((a, b) => a < b)
    expect(hits, `shortest is right in ${hits} of ${ALL.length} (chance ≈ ${Math.round(chance)})`).toBeLessThanOrEqual(Math.ceil(chance * 1.15))
    expect(hits, `shortest is right in ${hits} of ${ALL.length} (chance ≈ ${Math.round(chance)})`).toBeGreaterThanOrEqual(Math.floor(chance * 0.75))
  })
  it('the right statement is not the longest more often than chance, nor much less', () => {
    const { hits, chance } = extreme((a, b) => a > b)
    expect(hits, `longest is right in ${hits} of ${ALL.length} (chance ≈ ${Math.round(chance)})`).toBeLessThanOrEqual(Math.ceil(chance * 1.15))
    expect(hits, `longest is right in ${hits} of ${ALL.length} (chance ≈ ${Math.round(chance)})`).toBeGreaterThanOrEqual(Math.floor(chance * 0.75))
  })
  it('« seulement », « jamais », « toujours »… are about as frequent in right and wrong statements', () => {
    const all = ALL.flatMap(q => q.statements)
    const rate = (truth: boolean) => {
      const group = all.filter(([, t]) => t === truth)
      return group.filter(([s]) => ABSOLUTE.test(s)).length / group.length
    }
    expect(rate(false) - rate(true), `wrong ${rate(false).toFixed(3)}, right ${rate(true).toFixed(3)}`).toBeLessThanOrEqual(0.03)
  })
})
