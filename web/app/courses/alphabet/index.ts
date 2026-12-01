/**
 * The radio alphabet, letter by letter: one card per letter so spaced repetition follows each one.
 * Kinds: word (letter → its word, among wrong words with the same first letter), real (the one alphabet word
 * among four with different first letters), spell (a short word, word by word, with wrong words for its letters).
 * Every wrong word comes from DECOYS, so no question is answered by looking at first letters.
 */
import type { Course, CourseExercise, Lesson, Visual } from '../types'
import { pick, shuffle, type Random } from '~/engine/random'
import { ALPHABET_CARDS, cardOf, DECOYS, letterOf, PHONETIC, spell, SPELL_WORDS, wordOf } from './letters'

const e = (char: string): Visual => ({ type: 'emoji', char })
const letters = (from: string, to: string) => PHONETIC.map(([l]) => l).filter(l => l >= from && l <= to).map(cardOf)
const HEADING = 'Alphabet radio'

const lessons: Lesson[] = [
  {
    id: 'alphabet-a-i', title: 'De A à I', icon: e('🔤'), firstKind: 'word',
    tip: { emoji: '🔤', title: 'Un mot par lettre', text: 'À la radio, **B**, **D**, **P** et **T** se confondent. On dit donc **Bravo**, **Delta**, **Papa**, **Tango** : chaque lettre a son mot, le même dans le monde entier.' },
    plan: { cards: letters('A', 'I'), count: 10, kinds: ['word', 'real'], tip: true },
  },
  { id: 'alphabet-j-r', title: 'De J à R', icon: e('🔤'), firstKind: 'word', plan: { cards: letters('J', 'R'), count: 10, kinds: ['word', 'real'] } },
  { id: 'alphabet-s-z', title: 'De S à Z', icon: e('🔤'), firstKind: 'word', plan: { cards: letters('S', 'Z'), count: 10, kinds: ['word', 'real'] } },
  {
    id: 'alphabet-epeler', title: 'Épeler un nom', icon: e('📻'), firstKind: 'spell',
    tip: { emoji: '📻', title: 'Épeler à la radio', text: 'Un **nom de bateau**, un **indicatif**, un mot mal compris : on l’épelle lettre par lettre avec l’alphabet, par exemple **Kilo Alpha Yankee Alpha Kilo**.' },
    plan: { cards: ALPHABET_CARDS, count: 8, kinds: ['spell'], tip: true },
  },
  { id: 'revision-alphabet', title: 'Révision', icon: e('🧭'), firstKind: 'word', plan: { cards: ALPHABET_CARDS, count: 12, kinds: ['word', 'real', 'spell'], review: true } },
]

const decoy = (letter: string, rng: Random) => pick(DECOYS[letter]!, rng)

function generator() {
  return (cardId: string, kind: string, rng: Random): CourseExercise | null => {
    if (!ALPHABET_CARDS.includes(cardId)) return null
    const letter = letterOf(cardId)
    const word = wordOf(letter)
    const explanation = `${letter} se dit « ${word} ».`
    if (kind === 'word') {
      const words = shuffle([word, ...shuffle(DECOYS[letter]!, rng).slice(0, 3)], rng)
      return {
        cardId, kind, heading: HEADING, prompt: 'À la radio, comment épelle-t-on cette lettre ?', answer: word,
        visual: { type: 'letter', char: letter }, layout: 'grid', explanation,
        choices: words.map(w => ({ id: w, name: w })),
      }
    }
    if (kind === 'real') {
      const others = shuffle(PHONETIC.map(([l]) => l).filter(l => l !== letter), rng).slice(0, 3)
      const words = shuffle([word, ...others.map(l => decoy(l, rng))], rng)
      return {
        cardId, kind, heading: HEADING, prompt: 'Lequel de ces mots fait partie de l’alphabet radio ?', answer: word,
        visual: null, layout: 'grid', explanation,
        choices: words.map(w => ({ id: w, name: w })),
      }
    }
    if (kind === 'spell') {
      const target = pick(SPELL_WORDS.filter(w => w.includes(letter)), rng)
      const parts = spell(target)
      const extra = shuffle([...new Set(target)], rng).slice(0, 3).map(l => decoy(l, rng))
      return {
        cardId, kind, heading: HEADING, prompt: `Épelle « **${target}** » à la radio.`, answer: parts.join(' '),
        visual: null, layout: 'sequence', explanation: [...target].map(l => `${l} = ${wordOf(l)}`).join(' · '),
        choices: shuffle([...new Set(parts), ...extra], rng).map(w => ({ id: w, name: w })),
        slots: [...target],
      }
    }
    return null
  }
}

export const alphabet: Course = {
  id: 'alphabet',
  unit: 'Permis côtier',
  title: 'L’alphabet radio',
  lessons,
  card: (id) => {
    const letter = letterOf(id)
    return {
      name: `${letter} · ${wordOf(letter)}`,
      intro: `À la radio, **${letter}** se dit « **${wordOf(letter)}** ».`,
      visual: { type: 'letter', char: letter },
      badge: 'Nouvelle lettre',
    }
  },
  generator,
}
