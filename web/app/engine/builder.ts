/**
 * Builds the steps of one lesson from a plan. The course provides the exercise generator;
 * the builder decides the order: tip, then each new card introduced and asked once, then a mix.
 */
import { pick, pickWeighted, shuffle, type Random } from './random'
import type { BaseExercise, Step } from './types'

export interface LessonPlan {
  cards: string[]
  /** Questions in the lesson (retries come on top). */
  count: number
  /** Exercise kinds to mix; a kind listed twice comes up twice as often. */
  kinds: string[]
  tip?: boolean
  /** Review lesson: cards are picked by weight (weak and due ones first). */
  review?: boolean
  /** Questions that end the lesson (counted in `count`), on different cards when it can; the mix fills in when no card has one. */
  closing?: { kinds: string[], count: number }
}

export interface BuildContext<E extends BaseExercise> {
  rng: Random
  isKnown: (cardId: string) => boolean
  /** Returns null when the kind does not apply to the card. */
  generate: (cardId: string, kind: string, rng: Random) => E | null
  /** Kind of the first question right after a new card's intro. */
  firstKind: string
  weight?: (cardId: string) => number
}

export function buildLesson<E extends BaseExercise>(plan: LessonPlan, ctx: BuildContext<E>): Step<E>[] {
  const steps: Step<E>[] = []
  const ask = (cardId: string, kinds: string[]): boolean => {
    for (const kind of shuffle(kinds, ctx.rng)) {
      const exercise = ctx.generate(cardId, kind, ctx.rng)
      if (exercise) {
        steps.push({ type: 'question', exercise, isRetry: false })
        return true
      }
    }
    return false
  }

  if (plan.tip) steps.push({ type: 'tip' })

  let asked = 0
  let last: string | null = null
  for (const cardId of plan.cards.filter(c => !ctx.isKnown(c))) {
    steps.push({ type: 'intro', cardId })
    if (ask(cardId, [ctx.firstKind]) || ask(cardId, plan.kinds)) asked++
    last = cardId
  }

  const next = (cards: string[]): string => {
    const candidates = cards.length > 1 ? cards.filter(c => c !== last) : cards
    return plan.review && ctx.weight ? pickWeighted(candidates, ctx.weight, ctx.rng) : pick(candidates, ctx.rng)
  }
  const mix = (until: number) => {
    let guard = plan.count * 20
    while (asked < until && guard-- > 0) {
      const cardId = next(plan.cards)
      if (ask(cardId, plan.kinds)) {
        asked++
        last = cardId
      }
    }
  }

  const closing = plan.closing
  mix(plan.count - (closing?.count ?? 0))
  if (closing) {
    // Only cards that have a closing question, each at most once.
    let left = plan.cards.filter(c => closing.kinds.some(k => ctx.generate(c, k, ctx.rng)))
    for (let n = 0; n < closing.count && left.length; n++) {
      const cardId = next(left)
      left = left.filter(c => c !== cardId)
      if (ask(cardId, closing.kinds)) {
        asked++
        last = cardId
      }
    }
  }
  mix(plan.count)
  return steps
}

/** 10 XP per lesson, +5 without losing a heart, +1 per 3 answers in a row (at most +5). */
export function lessonXp(r: { errors: number, maxCombo: number }): number {
  return 10 + (r.errors === 0 ? 5 : 0) + Math.min(5, Math.floor(r.maxCombo / 3))
}
