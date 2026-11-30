import { describe, expect, it } from 'vitest'
import { seeded } from '~/engine/random'
import { buildLesson } from '~/engine/builder'
import { keyIds } from '~/engine/session'
import { regenerator } from '../index'
import { EXAM_QUESTIONS } from './exam-questions'
import { exerciseGenerator, KINDS, LESSON_ORDER } from './exercises'
import { LESSONS } from './lessons'
import { MARK_IDS, MARKS } from './marks'

describe('balisage exercises', () => {
  const rng = seeded(42)

  it('every generated exercise has its answer among unique choices', () => {
    for (const lesson of LESSONS) {
      const generate = exerciseGenerator(lesson)
      for (const id of lesson.plan.cards) {
        for (const kind of KINDS) {
          for (let i = 0; i < 20; i++) {
            const e = generate(id, kind, rng)
            if (!e) continue
            const ids = e.choices.map(c => c.id)
            for (const answer of e.multiple ? keyIds(e.answer) : [e.answer]) expect(ids).toContain(answer)
            expect(new Set(ids).size).toBe(ids.length)
            expect(e.choices.length).toBeGreaterThanOrEqual(2)
            expect(e.choices.length).toBeLessThanOrEqual(4)
          }
        }
      }
    }
  })

  it('asks "which side" only for lateral and cardinal marks', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    for (const id of MARK_IDS) {
      expect(generate(id, 'side', rng) === null).toBe(MARKS[id].family === 'other')
    }
  })

  it('lateral side answers are port/starboard, cardinal ones the four directions', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    expect(generate('port', 'side', rng)!.answer).toBe('babord')
    expect(generate('starboard', 'side', rng)!.answer).toBe('tribord')
    const west = generate('west', 'side', rng)!
    expect(west.answer).toBe('W')
    expect(west.choices).toHaveLength(4)
  })

  it('true/false answers match the statement, and a retry keeps the same statement', () => {
    const generate = exerciseGenerator(LESSONS[0]!)
    const e = generate('port', 'truefalse', rng)!
    const [text, truth] = MARKS.port.statements[e.statement!]!
    expect(e.prompt).toBe(text)
    expect(e.answer).toBe(String(truth))
    const again = regenerator(exerciseGenerator(LESSONS[0]!), rng)(e)
    expect(again.prompt).toBe(e.prompt)
  })

  it('topmark-only lessons show topmarks only', () => {
    const lesson = LESSONS.find(l => l.topOnly)!
    const e = exerciseGenerator(lesson)('east', 'identify', rng)!
    expect(e.visual).toEqual({ type: 'mark', markId: 'east', topOnly: true })
  })

  it('review distractors come from the same family first', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    for (let i = 0; i < 20; i++) {
      const e = generate('north', 'identify', rng)!
      expect(e.choices.every(c => MARKS[c.id as keyof typeof MARKS].family === 'cardinal')).toBe(true)
    }
  })

  it('exam-format questions: four statements, one or two right, all to tick', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    for (const [id, questions] of Object.entries(EXAM_QUESTIONS)) {
      questions.forEach((q, i) => {
        const e = generate(id, 'exam', rng, i)!
        expect(e.multiple).toBe(true)
        expect(e.choices).toHaveLength(4)
        expect(new Set(e.choices.map(c => c.name)).size).toBe(4)
        const right = q.statements.filter(([, truth]) => truth).map(([text]) => text)
        expect(right.length).toBeGreaterThanOrEqual(1)
        expect(right.length).toBeLessThanOrEqual(2)
        expect(keyIds(e.answer).map(c => e.choices.find(x => x.id === c)!.name).sort()).toEqual([...right].sort())
      })
    }
  })

  it('lesson order matches the lessons, and every exam-format question opens in one of them', () => {
    expect(LESSON_ORDER).toEqual(LESSONS.map(l => l.id))
    for (const q of Object.values(EXAM_QUESTIONS).flat()) expect(LESSON_ORDER).toContain(q.from)
  })

  it('every mark has an exam-format question in the review', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    for (const id of MARK_IDS) expect(generate(id, 'exam', rng)).not.toBeNull()
  })

  it('an exam-format question only comes once its lesson is reached', () => {
    const first = exerciseGenerator(LESSONS[0]!)
    expect(first('south', 'exam', rng)).toBeNull()
    for (let i = 0; i < 20; i++) {
      const e = exerciseGenerator(LESSONS.find(l => l.id === 'cardinales')!)('south', 'exam', rng)!
      expect(e.prompt).not.toMatch(/nuit|scintillements/)
    }
  })

  it('a missed exam-format question comes back as the same question, choices reshuffled', () => {
    const generate = exerciseGenerator(LESSONS.at(-1)!)
    const e = generate('south', 'exam', rng)!
    const again = regenerator(generate, rng)(e)
    expect(again.prompt).toBe(e.prompt)
    expect(again.answer).toBe(e.answer)
  })

  it('lessons with closing questions end with exam-format questions', () => {
    for (const lesson of LESSONS.filter(l => l.plan.closing)) {
      const steps = buildLesson(lesson.plan, {
        rng: seeded(11), isKnown: () => true, generate: exerciseGenerator(lesson), firstKind: lesson.firstKind,
      })
      const kinds = steps.flatMap(s => (s.type === 'question' ? [s.exercise.kind] : []))
      expect(kinds.slice(-lesson.plan.closing!.count)).toEqual(Array(lesson.plan.closing!.count).fill('exam'))
    }
  })

  it('every lesson builds the planned number of questions', () => {
    for (const lesson of LESSONS) {
      const steps = buildLesson(lesson.plan, {
        rng: seeded(7), isKnown: () => false, generate: exerciseGenerator(lesson), firstKind: lesson.firstKind,
      })
      expect(steps.filter(s => s.type === 'question')).toHaveLength(lesson.plan.count)
    }
  })
})
