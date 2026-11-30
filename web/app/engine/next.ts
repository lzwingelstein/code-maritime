/**
 * What the single home button launches, so the player follows a route fitted to their progress:
 * the next lesson of the path, a practice series when weak points pile up, and once the path is done
 * a mock exam until the last one is passed.
 */
export const WEAK_THRESHOLD = 5

export type NextKind = 'lesson' | 'practice' | 'exam'

/**
 * Today's part of the path: new lessons to do today, at the pace planned for the exam (or the default pace).
 * Until it is done, the home page shows only the single button.
 */
export function todayPart(s: { doneToday: number, lessonsLeft: number, examPerDay: number | null, defaultPerDay: number }) {
  // Lessons left this morning: today's are no longer counted in `lessonsLeft`.
  const target = Math.min(s.lessonsLeft + s.doneToday, Math.max(1, s.examPerDay ?? s.defaultPerDay))
  return { target, done: s.doneToday, complete: !s.lessonsLeft || s.doneToday >= target }
}

export function nextStep(s: {
  weak: number
  seen: number
  minCards: number
  /** Index of the next lesson of the path, -1 once it is finished. */
  current: number
  /** Result of the last mock exam, null if none was taken. */
  lastExamPassed: boolean | null
}): NextKind {
  const canPractice = s.seen >= s.minCards
  if (canPractice && s.weak >= WEAK_THRESHOLD) return 'practice'
  if (s.current >= 0) return 'lesson'
  return s.lastExamPassed ? 'practice' : 'exam'
}
