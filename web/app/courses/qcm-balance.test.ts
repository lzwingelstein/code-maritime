/**
 * Authored multiple-choice questions must not be answered by their look: the answer is not the longest choice
 * more often than chance, and wrong answers are not given away by « seulement », « rien », « aucun »…
 */
import { describe, expect, it } from 'vitest'
import { QUIZ_COURSES } from './index'

const QUESTIONS = QUIZ_COURSES.flatMap(c => c.cards.flatMap(k => k.questions))
const TELL = /\b(seulement|uniquement|rien|aucun|aucune|jamais|toujours|n’importe)\b/i

describe('authored questions give nothing away by their look', () => {
  it('the answer is not the longest choice more often than chance', () => {
    const longest = QUESTIONS.filter(q => q.answer.length > Math.max(...q.wrong.map(w => w.length))).length
    const chance = QUESTIONS.reduce((n, q) => n + 1 / (1 + Math.min(3, q.wrong.length)), 0)
    expect(longest, `answer is the longest in ${longest} of ${QUESTIONS.length} (chance ≈ ${Math.round(chance)})`).toBeLessThanOrEqual(Math.ceil(chance * 1.15))
  })
  it('no answer (beyond a few words) is more than twice as long as every wrong one', () => {
    const bad = QUESTIONS.filter(q => q.wrong.length >= 2 && q.answer.length > 15 && q.answer.length > 2 * Math.max(...q.wrong.map(w => w.length)))
    expect(bad.map(q => q.prompt)).toEqual([])
  })
  it('« seulement », « rien », « aucun »… do not mark wrong answers', () => {
    const wrong = QUESTIONS.flatMap(q => q.wrong)
    const rate = (list: string[]) => list.filter(s => TELL.test(s)).length / list.length
    expect(rate(wrong) - rate(QUESTIONS.map(q => q.answer))).toBeLessThanOrEqual(0.03)
  })
})
