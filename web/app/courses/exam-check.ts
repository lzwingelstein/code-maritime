/** Test helper: the shape every exam-format question must have (used by the course tests). */
import { expect } from 'vitest'
import type { ExamQuestion } from './shared'

export function expectWellFormedExam(q: ExamQuestion, lessonIds: string[]): void {
  expect(q.statements, q.prompt).toHaveLength(4)
  expect(new Set(q.statements.map(([text]) => text)).size, q.prompt).toBe(4)
  const right = q.statements.filter(([, truth]) => truth).length
  expect(right, q.prompt).toBeGreaterThanOrEqual(1)
  expect(right, q.prompt).toBeLessThanOrEqual(2)
  expect(q.explanation.length, q.prompt).toBeGreaterThan(10)
  if (q.from) expect(lessonIds, q.prompt).toContain(q.from)
}
