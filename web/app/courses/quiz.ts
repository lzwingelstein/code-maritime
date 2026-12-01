/**
 * Quiz course factory: a course written as cards with authored multiple-choice questions and true/false statements.
 * For units that are mostly rules and numbers (safety, regulations, VHF, weather…).
 * Three kinds: qcm (one authored question, its answer and up to three wrong choices), truefalse, and exam
 * (an authored question in the official format: four statements, one or two to tick). A lesson whose cards have
 * exam-format questions ends with up to two of them; the review mixes them in.
 */
import { shuffle, type Random } from '~/engine/random'
import { examExercise, plain, reachedIn, trueFalse, type ExamQuestion } from './shared'
import type { Course, CourseExercise, Lesson, Tip, Visual } from './types'

export interface QuizQuestion {
  prompt: string
  answer: string
  /** One or more wrong answers; three are drawn at most. */
  wrong: string[]
  visual?: Visual
  heading?: string
  /** Shown after a wrong answer; defaults to the card intro. */
  explanation?: string
}

export interface QuizCard {
  id: string
  name: string
  /** **bold** is rendered. */
  intro: string
  visual: Visual
  note?: string
  questions: QuizQuestion[]
  statements: [string, boolean][]
  /** Questions in the format of the exam. */
  exam?: ExamQuestion[]
}

export interface QuizLessonDef {
  id: string
  title: string
  icon: Visual
  cards: string[]
  count?: number
  tip?: Tip
  review?: boolean
}

export type QuizCourse = Course & { cards: QuizCard[] }

export function quizCourse(def: {
  id: string
  unit: string
  title: string
  /** Label of the intro card: « Nouvelle règle », « Nouveau signal »… */
  badge: string
  /** Small heading above every question; neutral, so it never gives the answer away. */
  heading: string
  cards: QuizCard[]
  lessons: QuizLessonDef[]
}): QuizCourse {
  const byId = new Map(def.cards.map(c => [c.id, c]))

  const lessons: Lesson[] = def.lessons.map((l) => {
    const withExam = l.cards.filter(id => byId.get(id)?.exam?.length).length
    const plan: Lesson['plan'] = {
      cards: l.cards, count: l.count ?? 8, kinds: ['qcm', 'qcm', 'truefalse'], tip: !!l.tip, review: l.review,
    }
    if (withExam && l.review) plan.kinds = ['exam', 'exam', ...plan.kinds]
    else if (withExam) plan.closing = { kinds: ['exam'], count: Math.min(2, withExam) }
    return { id: l.id, title: l.title, icon: l.icon, tip: l.tip, firstKind: 'qcm', plan }
  })
  const order = def.lessons.map(l => l.id)

  const generate = (lesson: Lesson) => (cardId: string, kind: string, rng: Random, index?: number): CourseExercise | null => {
    const card = byId.get(cardId)
    if (!card) return null
    if (kind === 'exam') return examExercise(card.id, card.exam, rng, index, reachedIn(order, lesson))
    if (kind === 'truefalse') return trueFalse(card.id, card.statements, rng, index, plain(card.intro))
    if (kind !== 'qcm') return null
    const i = index ?? Math.floor(rng() * card.questions.length)
    const q = card.questions[i]!
    const labels = shuffle([q.answer, ...shuffle(q.wrong, rng).slice(0, 3)], rng)
    return {
      cardId: card.id, kind, statement: i, heading: q.heading ?? def.heading, prompt: q.prompt, answer: q.answer,
      layout: labels.length === 2 ? 'pair' : 'list', visual: q.visual ?? null,
      choices: labels.map(label => ({ id: label, name: label })),
      explanation: q.explanation ?? plain(card.intro),
    }
  }

  return {
    id: def.id,
    unit: def.unit,
    title: def.title,
    lessons,
    cards: def.cards,
    card: (id) => {
      const c = byId.get(id)!
      return { name: c.name, intro: c.intro, visual: c.visual, note: c.note, badge: def.badge }
    },
    generator: generate,
  }
}
