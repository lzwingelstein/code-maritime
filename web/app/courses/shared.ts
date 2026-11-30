/** Helpers shared by course exercise generators. */
import { shuffle, type Random } from '~/engine/random'
import { answerKey } from '~/engine/session'
import type { CourseExercise, Lesson, Visual } from './types'

/** The answer and up to n-1 other ids from the pool, shuffled. */
export function options<T extends string>(answer: T, pool: readonly T[], rng: Random, n = 4): T[] {
  const others = shuffle(pool.filter(x => x !== answer), rng).slice(0, n - 1)
  return shuffle([answer, ...others], rng)
}

/** Distractor pool: the lesson's own cards, or in a review the same family first, padded to four. */
export function familyPool<T extends string>(all: readonly T[], family: (id: T) => string, id: T): T[] {
  const same = all.filter(x => family(x) === family(id))
  return same.length >= 4 ? same : [...same, ...all.filter(x => !same.includes(x))]
}

/**
 * A true/false question on one of the card's statements (kept by index when the question comes back).
 * No picture: the statement stands on its own, and a picture could mislead or give the answer away.
 */
export function trueFalse(
  cardId: string,
  statements: [string, boolean][],
  rng: Random,
  statement: number | undefined,
  explanation: string,
): CourseExercise {
  const index = statement ?? Math.floor(rng() * statements.length)
  const [text, truth] = statements[index]!
  return {
    cardId, kind: 'truefalse', heading: 'Vrai ou faux ?', prompt: text, answer: String(truth), layout: 'pair',
    statement: index, visual: null, explanation,
    choices: [{ id: 'true', name: 'Vrai' }, { id: 'false', name: 'Faux' }],
  }
}

export const plain = (text: string) => text.replaceAll('**', '')

/** A question in the format of the official exam: four statements, one or two of them right, all to tick. */
export interface ExamQuestion {
  /** Id of the first lesson where it may be asked; none: wherever its card is asked. */
  from?: string
  prompt: string
  visual?: Visual
  /** Four statements, one or two of them true. */
  statements: [string, boolean][]
  explanation: string
}

/**
 * Whether a question opening at lesson `from` may be asked in `lesson`. The review (also used by practice
 * and the mock exam) asks them all, as does a lesson missing from `order`.
 */
export function reachedIn(order: readonly string[], lesson: Lesson) {
  const here = order.indexOf(lesson.id)
  return (from?: string) => !from || !!lesson.plan.review || here === -1 || order.indexOf(from) <= here
}

/**
 * An exam-format exercise on one of the card's questions that the lesson has reached (kept by index when it
 * comes back), statements shuffled; null when there is none.
 */
export function examExercise(
  cardId: string,
  questions: readonly ExamQuestion[] | undefined,
  rng: Random,
  statement: number | undefined,
  reached: (from?: string) => boolean,
): CourseExercise | null {
  if (!questions?.length) return null
  const open = questions.flatMap((q, i) => (reached(q.from) ? [i] : []))
  const index = statement ?? (open.length ? open[Math.floor(rng() * open.length)]! : undefined)
  const q = index === undefined ? undefined : questions[index]
  if (!q) return null
  return {
    cardId, kind: 'exam', heading: 'Comme à l’examen', prompt: q.prompt, visual: q.visual ?? null, layout: 'list',
    multiple: true, statement: index, explanation: q.explanation,
    choices: shuffle(q.statements.map(([text], i) => ({ id: `s${i}`, name: text })), rng),
    answer: answerKey(q.statements.flatMap(([, truth], i) => (truth ? [`s${i}`] : []))),
  }
}
