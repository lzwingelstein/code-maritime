import { describe, expect, it } from 'vitest'
import { seeded } from '~/engine/random'
import { buildLesson } from '~/engine/builder'
import { ALPHABET_CARDS, DECOYS, letterOf, PHONETIC, SPELL_WORDS } from './letters'
import { alphabet } from './index'

const rngs = Array.from({ length: 30 }, (_, i) => seeded(i + 1))

describe('alphabet content', () => {
  it('has the 26 letters of the international phonetic alphabet, one card each', () => {
    expect(PHONETIC).toHaveLength(26)
    expect(ALPHABET_CARDS).toHaveLength(26)
    expect(new Set(ALPHABET_CARDS).size).toBe(26)
  })
  it('has a word to spell for every letter, all in capitals', () => {
    for (const [letter] of PHONETIC) expect(SPELL_WORDS.some(w => w.includes(letter)), letter).toBe(true)
    for (const w of SPELL_WORDS) expect(w).toMatch(/^[A-Z]{3,6}$/)
  })
  it('has at least three wrong words per letter, starting with that letter, none a real or a spelt word', () => {
    const real = PHONETIC.map(([, w]) => w.toLowerCase())
    const spelt = SPELL_WORDS.map(w => w.toLowerCase())
    const all = Object.values(DECOYS).flat()
    expect(new Set(all.map(w => w.toLowerCase())).size).toBe(all.length)
    for (const [letter] of PHONETIC) {
      const decoys = DECOYS[letter]!
      expect(decoys.length, letter).toBeGreaterThanOrEqual(3)
      for (const w of decoys) {
        expect(w[0], w).toBe(letter)
        expect(real, w).not.toContain(w.toLowerCase())
        expect(spelt, w).not.toContain(w.toLowerCase())
      }
    }
  })
})

describe('alphabet exercises', () => {
  const lessons = alphabet.lessons
  it('word: the letter’s word is the answer, among four unique words that all start with the letter', () => {
    for (const rng of rngs) {
      for (const id of ALPHABET_CARDS) {
        const e = alphabet.generator(lessons.at(-1)!)(id, 'word', rng)!
        const words = e.choices.map(c => c.id)
        expect(new Set(words).size).toBe(4)
        expect(words).toContain(e.answer)
        for (const w of words) expect(w[0], w).toBe(letterOf(id))
        expect(e.answer).toBe(PHONETIC.find(([l]) => l === letterOf(id))![1])
      }
    }
  })
  it('real: the only alphabet word among four words with different first letters', () => {
    const real = PHONETIC.map(([, w]) => w)
    for (const rng of rngs) {
      for (const id of ALPHABET_CARDS) {
        const e = alphabet.generator(lessons.at(-1)!)(id, 'real', rng)!
        const words = e.choices.map(c => c.id)
        expect(words).toHaveLength(4)
        expect(new Set(words.map(w => w[0])).size).toBe(4)
        expect(e.answer).toBe(PHONETIC.find(([l]) => l === letterOf(id))![1])
        expect(words.filter(w => real.includes(w))).toEqual([e.answer])
      }
    }
  })
  it('no longer asks the letter of a written word (its first letter gives it away)', () => {
    expect(alphabet.generator(lessons.at(-1)!)(ALPHABET_CARDS[0]!, 'letter', seeded(1))).toBeNull()
  })
  it('spell: a word holding the letter, answered word by word, every word in the bank', () => {
    for (const rng of rngs) {
      for (const id of ALPHABET_CARDS) {
        const e = alphabet.generator(lessons.at(-1)!)(id, 'spell', rng)!
        expect(e.layout).toBe('sequence')
        const parts = e.answer.split(' ')
        const bank = e.choices.map(c => c.id)
        expect(new Set(bank).size).toBe(bank.length)
        for (const w of parts) expect(bank).toContain(w)
        expect(parts.map(w => w[0]).join('')).toContain(letterOf(id))
        // The extra tiles are wrong words for letters of the target, so no tile is ruled out by its first letter.
        const extra = bank.filter(w => !parts.includes(w))
        expect(extra.length).toBeGreaterThanOrEqual(2)
        for (const w of extra) expect(parts.map(p => p[0])).toContain(w[0])
      }
    }
  })
  it('every lesson fills its count', () => {
    for (const lesson of lessons) {
      const steps = buildLesson(lesson.plan, { rng: seeded(3), generate: alphabet.generator(lesson), isKnown: () => true, firstKind: lesson.firstKind, weight: () => 1 })
      expect(steps.filter(s => s.type === 'question').length, lesson.id).toBe(lesson.plan.count)
    }
  })
})
