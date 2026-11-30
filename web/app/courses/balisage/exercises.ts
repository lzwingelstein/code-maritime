/**
 * Turns a mark and an exercise kind into a question. Seven kinds:
 * identify (mark → name), find (name → mark), side (where to pass), light (night light → mark),
 * meaning (what it means → mark), truefalse (a statement about the mark)
 * and exam (an authored question in the official format: four statements, one or two to tick).
 */
import { shuffle, type Random } from '~/engine/random'
import { answerKey } from '~/engine/session'
import { familyPool, options, plain, trueFalse } from '../shared'
import type { CourseExercise, Generator, Lesson, Visual } from '../types'
import { EXAM_QUESTIONS } from './exam-questions'
import { MARK_IDS, MARKS, SIDE_LABELS, type MarkId } from './marks'

export const KINDS = ['identify', 'find', 'side', 'light', 'meaning', 'truefalse', 'exam'] as const

/** Lesson ids in path order (exam-format questions open from their lesson on). */
export const LESSON_ORDER = ['laterales', 'voyants', 'cardinales', 'feux-cardinaux', 'autres', 'revision']
export type Kind = typeof KINDS[number]

/** Lessons of this course may show topmarks only. */
export type BalisageLesson = Lesson & { topOnly?: boolean }

function explain(id: MarkId, kind: string): string {
  const mark = MARKS[id]
  if (kind === 'light') return `${mark.name} : ${mark.light.description}.`
  if (kind === 'side' && mark.side) {
    return mark.family === 'lateral'
      ? `${mark.name} : on la laisse à ${mark.side === 'babord' ? 'bâbord' : 'tribord'} en rentrant au port.`
      : `${mark.name} : les eaux saines sont ${SIDE_LABELS[mark.side].toLowerCase().replace(' de la marque', '')}.`
  }
  return plain(mark.intro)
}

export function exerciseGenerator(lesson: BalisageLesson): Generator {
  const topOnly = !!lesson.topOnly
  // Exam-format questions open lesson by lesson; the review (also used by practice and the mock exam) asks them all.
  const here = LESSON_ORDER.indexOf(lesson.id)
  const reached = (from: string) => lesson.plan.review || here === -1 || LESSON_ORDER.indexOf(from) <= here
  const pool = (id: MarkId) => lesson.plan.review
    ? familyPool(MARK_IDS, m => MARKS[m].family, id)
    : lesson.plan.cards as MarkId[]

  return (cardId: string, kind: string, rng: Random, statement?: number): CourseExercise | null => {
    const id = cardId as MarkId
    const mark = MARKS[id]
    if (!mark) return null
    const markVisual = (m: MarkId, top = topOnly): Visual => ({ type: 'mark', markId: m, topOnly: top })
    const named = () => options(id, pool(id), rng).map(m => ({ id: m, name: MARKS[m].name }))
    const drawn = () => options(id, pool(id), rng).map(m => ({ id: m, name: MARKS[m].name, visual: markVisual(m) }))
    const base = { cardId: id, kind, explanation: explain(id, kind) }

    switch (kind) {
      case 'identify':
        return {
          ...base, heading: 'Reconnaître', answer: id, layout: 'list', choices: named(),
          prompt: topOnly ? 'À quelle marque appartient ce voyant ?' : 'Quelle est cette marque ?',
          visual: markVisual(id),
        }
      case 'find':
        return {
          ...base, heading: 'Retrouver', answer: id, layout: 'grid', choices: drawn(),
          prompt: `Touche la marque « ${mark.name} »`, visual: null,
        }
      case 'side': {
        if (!mark.side) return null
        const lateral = mark.family === 'lateral'
        const sides = lateral ? ['babord', 'tribord'] as const : ['N', 'E', 'S', 'W'] as const
        return {
          ...base, heading: 'Naviguer', answer: mark.side, layout: lateral ? 'pair' : 'list',
          prompt: lateral ? 'En rentrant au port, je laisse cette marque à…' : 'Où sont les eaux saines ?',
          visual: markVisual(id, false),
          choices: sides.map(s => ({ id: s, name: SIDE_LABELS[s] })),
        }
      }
      case 'light':
        return {
          ...base, heading: 'De nuit', answer: id, layout: 'list', choices: named(),
          prompt: 'Quelle marque montre ce feu ?', visual: { type: 'light', markId: id },
          afterRight: `${mark.light.description}.`,
        }
      case 'meaning':
        return {
          ...base, heading: 'Comprendre', answer: id, layout: 'grid', choices: drawn(),
          prompt: `Quelle marque signifie : « ${mark.meaning} » ?`, visual: null,
        }
      case 'truefalse':
        return trueFalse(id, mark.statements, rng, statement, plain(mark.intro))
      case 'exam': {
        const questions = EXAM_QUESTIONS[id]
        const open = questions.flatMap((q, i) => (reached(q.from) ? [i] : []))
        const index = statement ?? (open.length ? open[Math.floor(rng() * open.length)]! : undefined)
        const q = index === undefined ? undefined : questions[index]
        if (!q) return null
        const choices = shuffle(q.statements.map(([text], i) => ({ id: `s${i}`, name: text })), rng)
        return {
          ...base, kind, heading: 'Comme à l’examen', prompt: q.prompt, visual: q.visual ?? null, layout: 'list',
          multiple: true, statement: index, choices, explanation: q.explanation,
          answer: answerKey(q.statements.flatMap(([, truth], i) => (truth ? [`s${i}`] : []))),
        }
      }
      default:
        return null
    }
  }
}
