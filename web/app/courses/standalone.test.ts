/**
 * Every question is asked alone, in any order, often without a picture: a true/false statement or a text-only
 * prompt must say what it is about, never lean on « il », « elle », « son »… from the previous question.
 */
import { describe, expect, it } from 'vitest'
import { MARKS } from './balisage/marks'
import { VESSELS } from './navires/vessels'
import { QUIZ_COURSES } from './index'

/** A pronoun or possessive as the subject of the sentence, or of its main clause after a leading « De jour, ». */
const LEANS_ON_CONTEXT = /^(?:[^,:]*,\s*)?(il|elle|ils|elles|son|sa|ses|leur|leurs|ce|cet|cette|ces|celui|celle)\b(?! qui)/i

const statements: [string, string][] = [
  ...Object.values(MARKS).flatMap(m => m.statements.map(([s]): [string, string] => [m.id, s])),
  ...Object.values(VESSELS).flatMap(v => v.statements.map(([s]): [string, string] => [v.id, s])),
  ...QUIZ_COURSES.flatMap(c => c.cards.flatMap(k => k.statements.map(([s]): [string, string] => [k.id, s]))),
]

/** Impersonal « il » (« Il faut », « il vaut mieux », « Il est interdit de ») does not refer to anything. */
const impersonal = (s: string) => /(^|,\s*)il (faut|vaut|est (interdit|inutile|obligatoire))/i.test(s)

describe('questions stand alone', () => {
  it('no true/false statement leans on a previous question', () => {
    const bad = statements.filter(([, s]) => LEANS_ON_CONTEXT.test(s) && !impersonal(s))
    expect(bad).toEqual([])
  })
  it('no text-only question leans on a previous question', () => {
    const prompts = QUIZ_COURSES.flatMap(c => c.cards.flatMap(k => k.questions.filter(q => !q.visual).map(q => [k.id, q.prompt])))
    expect(prompts.filter(([, p]) => LEANS_ON_CONTEXT.test(p!) && !impersonal(p!))).toEqual([])
  })
  it('a question with a picture never says « il ne manœuvre pas » without saying who', () => {
    const prompts = QUIZ_COURSES.flatMap(c => c.cards.flatMap(k => k.questions.map(q => q.prompt)))
    expect(prompts.filter(p => /^il ne /i.test(p))).toEqual([])
  })
})
