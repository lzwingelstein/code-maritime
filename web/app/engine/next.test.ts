import { describe, expect, it } from 'vitest'
import { nextStep, todayPart, WEAK_THRESHOLD } from './next'

describe('todayPart', () => {
  it('aims at the pace planned for the exam, or the default pace without a date', () => {
    expect(todayPart({ doneToday: 1, lessonsLeft: 20, examPerDay: 3, defaultPerDay: 2 })).toEqual({ target: 3, done: 1, complete: false })
    expect(todayPart({ doneToday: 2, lessonsLeft: 20, examPerDay: null, defaultPerDay: 2 })).toEqual({ target: 2, done: 2, complete: true })
  })

  it('never asks for more lessons than are left, nor less than one while some are', () => {
    expect(todayPart({ doneToday: 0, lessonsLeft: 1, examPerDay: 4, defaultPerDay: 2 }).target).toBe(1)
    expect(todayPart({ doneToday: 0, lessonsLeft: 9, examPerDay: 0, defaultPerDay: 2 }).target).toBe(1)
  })

  it('counts today\'s lessons among those left this morning', () => {
    expect(todayPart({ doneToday: 1, lessonsLeft: 1, examPerDay: null, defaultPerDay: 2 })).toEqual({ target: 2, done: 1, complete: false })
  })

  it('is complete once the path is finished', () => {
    expect(todayPart({ doneToday: 0, lessonsLeft: 0, examPerDay: 0, defaultPerDay: 2 })).toEqual({ target: 0, done: 0, complete: true })
  })
})

describe('nextStep', () => {
  const base = { weak: 0, seen: 10, minCards: 4, current: 3, lastExamPassed: null }

  it('goes on with the path while there are few weak points', () => {
    expect(nextStep({ ...base, weak: WEAK_THRESHOLD - 1 })).toBe('lesson')
  })

  it('works on weak points from the threshold on', () => {
    expect(nextStep({ ...base, weak: WEAK_THRESHOLD })).toBe('practice')
  })

  it('offers no practice before enough cards were seen', () => {
    expect(nextStep({ ...base, weak: 9, seen: 3 })).toBe('lesson')
  })

  it('once the path is finished, sends to a mock exam until the last one is passed', () => {
    const done = { ...base, current: -1 }
    expect(nextStep(done)).toBe('exam')
    expect(nextStep({ ...done, lastExamPassed: false })).toBe('exam')
    expect(nextStep({ ...done, lastExamPassed: true })).toBe('practice')
  })

  it('once the path is finished, weak points come before the mock exam', () => {
    expect(nextStep({ ...base, current: -1, weak: WEAK_THRESHOLD })).toBe('practice')
  })
})
