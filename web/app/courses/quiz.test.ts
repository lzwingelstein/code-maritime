import { describe, expect, it } from 'vitest'
import { buildLesson } from '~/engine/builder'
import { seeded } from '~/engine/random'
import { QUIZ_COURSES } from './index'
import { quizCourse, type QuizCard } from './quiz'
import { keyIds } from '~/engine/session'
import { expectWellFormedExam } from './exam-check'

const card = (id: string): QuizCard => ({
  id, name: id.toUpperCase(), intro: `Intro ${id} assez longue`, visual: { type: 'emoji', char: '⚓' },
  questions: [
    { prompt: `Q1 ${id}`, answer: 'Oui', wrong: ['Non', 'Peut-être', 'Jamais', 'Toujours'] },
    { prompt: `Q2 ${id}`, answer: 'A', wrong: ['B'], explanation: 'Parce que A.' },
  ],
  statements: [[`${id} vrai`, true], [`${id} faux`, false]],
})

const examOn = (id: string): QuizCard => ({
  ...card(id),
  exam: [{ prompt: `Exam ${id}`, explanation: 'Car.', statements: [['v1', true], ['v2', true], ['f1', false], ['f2', false]] }],
})

const demo = quizCourse({
  id: 'demo', unit: 'U', title: 'Demo', badge: 'Nouveau', heading: 'Demo',
  cards: [examOn('a'), card('b')],
  lessons: [
    { id: 'demo-1', title: 'L1', icon: { type: 'emoji', char: '⚓' }, cards: ['a', 'b'], count: 6 },
    { id: 'demo-2', title: 'L2', icon: { type: 'emoji', char: '⚓' }, cards: ['b'], count: 4 },
    { id: 'demo-r', title: 'R', icon: { type: 'emoji', char: '⚓' }, cards: ['a', 'b'], count: 6, review: true },
  ],
})

describe('quiz course factory', () => {
  const generate = demo.generator(demo.lessons[0]!)
  const rng = seeded(5)

  it('asks an authored question with its answer and at most three wrong choices', () => {
    for (let i = 0; i < 30; i++) {
      const e = generate('a', 'qcm', rng)!
      expect(e.choices.map(c => c.id)).toContain(e.answer)
      expect(e.choices.length).toBeLessThanOrEqual(4)
      expect(e.choices.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('keeps the same question when it comes back', () => {
    const e = generate('a', 'qcm', rng)!
    const again = generate('a', 'qcm', rng, e.statement)!
    expect(again.prompt).toBe(e.prompt)
  })

  it('uses the authored explanation, or the card intro', () => {
    expect(generate('a', 'qcm', rng, 1)!.explanation).toBe('Parce que A.')
    expect(generate('a', 'qcm', rng, 0)!.explanation).toBe('Intro a assez longue')
  })

  it('asks exam-format questions on cards that have some', () => {
    const e = generate('a', 'exam', rng)!
    expect(e.multiple).toBe(true)
    expect(e.choices).toHaveLength(4)
    expect(keyIds(e.answer)).toHaveLength(2)
    expect(generate('b', 'exam', rng)).toBeNull()
  })

  it('ends a lesson with exam-format questions when its cards have some, and mixes them into the review', () => {
    expect(demo.lessons[0]!.plan.closing).toEqual({ kinds: ['exam'], count: 1 })
    expect(demo.lessons[1]!.plan.closing).toBeUndefined()
    expect(demo.lessons[2]!.plan.closing).toBeUndefined()
    expect(demo.lessons[2]!.plan.kinds).toContain('exam')
    expect(demo.lessons[1]!.plan.kinds).not.toContain('exam')
  })

  it('also asks true/false, and nothing else', () => {
    expect(generate('a', 'truefalse', rng)!.choices).toHaveLength(2)
    expect(generate('a', 'identify', rng)).toBeNull()
    expect(generate('zzz', 'qcm', rng)).toBeNull()
  })

  it('builds lessons of the planned size', () => {
    const steps = buildLesson(demo.lessons[0]!.plan, { rng, isKnown: () => false, generate, firstKind: 'qcm' })
    expect(steps.filter(s => s.type === 'question')).toHaveLength(6)
  })
})

describe('authored content of every quiz course', () => {
  for (const course of QUIZ_COURSES) {
    describe(course.id, () => {
      for (const c of course.cards) {
        it(`${c.id}: well-formed questions and statements`, () => {
          expect(c.questions.length).toBeGreaterThanOrEqual(2)
          for (const q of c.questions) {
            expect(q.wrong.length).toBeGreaterThanOrEqual(1)
            expect(q.wrong).not.toContain(q.answer)
            expect(new Set(q.wrong).size).toBe(q.wrong.length)
          }
          expect(c.statements.length).toBeGreaterThanOrEqual(2)
          expect(new Set(c.statements.map(s => s[1])).size).toBe(2)
          for (const q of c.exam ?? []) expectWellFormedExam(q, course.lessons.map(l => l.id))
        })
      }
      it('the heading above a question never gives the answer away', () => {
        const lesson = course.lessons.at(-1)!
        const generate = course.generator(lesson)
        for (const c of course.cards) {
          c.questions.forEach((_, i) => {
            const e = generate(c.id, 'qcm', seeded(i), i)!
            expect(e.heading).not.toBe(c.name)
          })
        }
      })
            it('every lesson card exists', () => {
        const ids = new Set(course.cards.map(c => c.id))
        for (const l of course.lessons) for (const id of l.plan.cards) expect(ids.has(id)).toBe(true)
      })
    })
  }
})
