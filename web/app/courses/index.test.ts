import { describe, expect, it } from 'vitest'
import { COURSES, EXAM_COURSES, findLesson, LESSON_IDS } from './index'
import { PICTOS, TONES } from './pictos'
import { seeded } from '~/engine/random'

describe('courses', () => {
  it('lesson ids are unique across courses', () => {
    expect(new Set(LESSON_IDS).size).toBe(LESSON_IDS.length)
  })

  it('card ids are unique across courses (mastery is keyed by card)', () => {
    const cards = COURSES.flatMap(c => [...new Set(c.lessons.flatMap(l => l.plan.cards))])
    expect(new Set(cards).size).toBe(cards.length)
  })

  it('every card of every lesson has an intro', () => {
    for (const c of COURSES) for (const l of c.lessons) for (const id of l.plan.cards) {
      expect(c.card(id).intro.length).toBeGreaterThan(10)
    }
  })

  it('finds a lesson and its course', () => {
    expect(findLesson('voilier')?.course.id).toBe('navires')
    expect(findLesson('nope')).toBeUndefined()
  })
})

describe('exam courses', () => {
  it('leave out the boat basics (not an exam point) and the alphabet drill (a quarter of a unit would weigh too much)', () => {
    expect(EXAM_COURSES.map(c => c.id)).not.toContain('bases')
    expect(EXAM_COURSES.map(c => c.id)).not.toContain('alphabet')
    expect(EXAM_COURSES).toHaveLength(COURSES.length - 2)
  })
})

describe('sheet pictures', () => {
  it('never shows an emoji on a card: drawn scenes or illustrations only', () => {
    for (const c of COURSES) {
      for (const id of new Set(c.lessons.flatMap(l => l.plan.cards))) {
        const v = c.card(id).visual
        expect(v.type, `${c.id}/${id}`).not.toBe('emoji')
        if (v.type === 'picto') {
          expect(PICTOS[v.name], `${c.id}/${id}`).toBeDefined()
          expect(TONES[v.tone], `${c.id}/${id}`).toBeDefined()
        }
      }
    }
  })
})

describe('exam-format questions', () => {
  it('every card of every exam unit has at least one, asked in its review', () => {
    for (const course of EXAM_COURSES) {
      const review = course.lessons.find(l => l.plan.review)!
      expect(review.plan.kinds, course.id).toContain('exam')
      const generate = course.generator(review)
      for (const id of review.plan.cards) expect(generate(id, 'exam', seeded(1)), `${course.id}/${id}`).not.toBeNull()
    }
  })
})
