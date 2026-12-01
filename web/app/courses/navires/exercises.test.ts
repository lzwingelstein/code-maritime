import { describe, expect, it } from 'vitest'
import { buildLesson } from '~/engine/builder'
import { seeded } from '~/engine/random'
import { keyIds } from '~/engine/session'
import { expectWellFormedExam } from '../exam-check'
import { EXAM_QUESTIONS } from './exam-questions'
import { ASPECT_VESSELS, exerciseGenerator, KINDS, LESSON_ORDER } from './exercises'
import { LESSONS } from './index'
import { VESSEL_IDS, VESSELS } from './vessels'

const rng = seeded(11)
const review = LESSONS.at(-1)!

describe('ship exercises', () => {
  it('every exercise has its answer among unique choices', () => {
    for (const lesson of LESSONS) {
      const generate = exerciseGenerator(lesson)
      for (const id of lesson.plan.cards) for (const kind of KINDS) for (let i = 0; i < 15; i++) {
        const e = generate(id, kind, rng)
        if (!e) continue
        const ids = e.choices.map(c => c.id)
        for (const answer of e.multiple ? keyIds(e.answer) : [e.answer]) expect(ids).toContain(answer)
        expect(new Set(ids).size).toBe(ids.length)
        expect(ids.length).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('never offers two vessels with the same day shapes in one question', () => {
    const generate = exerciseGenerator(review)
    for (let i = 0; i < 50; i++) {
      for (const kind of ['dayshape', 'dayfind']) {
        const ids = generate('trawler', kind, rng)!.choices.map(c => c.id)
        expect(ids).not.toContain('fishing')
      }
    }
  })

  it('night questions only show vessels asked at night, day questions only vessels with day shapes', () => {
    const generate = exerciseGenerator(review)
    expect(generate('motorsail', 'identify', rng)).toBeNull()
    expect(generate('pilot', 'dayshape', rng)).toBeNull()
    for (let i = 0; i < 30; i++) {
      expect(generate('power', 'identify', rng)!.choices.every(c => VESSELS[c.id as keyof typeof VESSELS].night)).toBe(true)
      expect(generate('nuc', 'dayfind', rng)!.choices.every(c => VESSELS[c.id as keyof typeof VESSELS].shapes)).toBe(true)
    }
  })

  it('asks "from which side" only where the lights tell it, and never shows an anchored vessel from astern', () => {
    const generate = exerciseGenerator(review)
    for (const id of VESSEL_IDS) expect(generate(id, 'aspect', rng) !== null).toBe(ASPECT_VESSELS.includes(id))
    for (let i = 0; i < 30; i++) {
      const e = generate('sail', 'identify', rng)!
      expect(e.visual?.type === 'ship' && e.visual.aspect).not.toBe('astern')
    }
  })

  it('the aspect answer matches the scene', () => {
    const e = exerciseGenerator(LESSONS[0]!)('power', 'aspect', rng)!
    expect(e.visual?.type === 'ship' && e.visual.aspect).toBe(e.answer)
  })

  it('every lesson builds its planned number of questions', () => {
    for (const lesson of LESSONS) {
      const steps = buildLesson(lesson.plan, { rng: seeded(3), isKnown: () => false, generate: exerciseGenerator(lesson), firstKind: lesson.firstKind })
      expect(steps.filter(s => s.type === 'question')).toHaveLength(lesson.plan.count)
    }
  })

  it('asks what a vessel status means, with four different meanings', () => {
    const generate = exerciseGenerator(review)
    for (const id of ['anchor', 'trawler', 'pilot', 'nuc', 'ram', 'cbd'] as const) {
      const e = generate(id, 'meaning', rng)!
      expect(e.choices).toHaveLength(4)
      expect(e.choices.find(c => c.id === id)!.name).toBe(VESSELS[id].meaning)
      expect(new Set(e.choices.map(c => c.name)).size).toBe(4)
    }
    expect(generate('power', 'meaning', rng)).toBeNull()
  })

  it('exam-format questions are well formed, and open from their lesson on', () => {
    expect(LESSON_ORDER).toEqual(LESSONS.map(l => l.id))
    for (const q of Object.values(EXAM_QUESTIONS).flat()) expectWellFormedExam(q, LESSON_ORDER)
    const nightOnly = exerciseGenerator(LESSONS.find(l => l.id === 'navires-genes')!)
    for (let i = 0; i < 20; i++) expect(nightOnly('anchor', 'exam', rng)!.prompt).not.toMatch(/De jour/)
    expect(exerciseGenerator(LESSONS[0]!)('anchor', 'exam', rng)).toBeNull()
  })

  it('every lesson ends with exam-format questions, and the review asks them for every vessel', () => {
    for (const lesson of LESSONS.filter(l => l.plan.closing)) {
      const steps = buildLesson(lesson.plan, { rng: seeded(3), isKnown: () => true, generate: exerciseGenerator(lesson), firstKind: lesson.firstKind })
      const kinds = steps.flatMap(s => (s.type === 'question' ? [s.exercise.kind] : []))
      expect(kinds.slice(-2)).toEqual(['exam', 'exam'])
    }
    for (const id of VESSEL_IDS) expect(exerciseGenerator(review)(id, 'exam', rng)).not.toBeNull()
  })
})
