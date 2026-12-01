/** International phonetic alphabet (ITU), one card per letter, and short words to spell on the radio. */

export const PHONETIC: readonly [string, string][] = [
  ['A', 'Alpha'], ['B', 'Bravo'], ['C', 'Charlie'], ['D', 'Delta'], ['E', 'Echo'], ['F', 'Foxtrot'], ['G', 'Golf'],
  ['H', 'Hotel'], ['I', 'India'], ['J', 'Juliett'], ['K', 'Kilo'], ['L', 'Lima'], ['M', 'Mike'], ['N', 'November'],
  ['O', 'Oscar'], ['P', 'Papa'], ['Q', 'Quebec'], ['R', 'Romeo'], ['S', 'Sierra'], ['T', 'Tango'], ['U', 'Uniform'],
  ['V', 'Victor'], ['W', 'Whiskey'], ['X', 'X-ray'], ['Y', 'Yankee'], ['Z', 'Zulu'],
]

/**
 * Wrong words for each letter, all starting with that letter, so a question is never answered
 * by its first letter alone: the old French alphabet (Anatole, Berthe…), the 1940s English one
 * (Able, Baker…) and common guesses (names, places). None is a near-spelling of the real word.
 */
export const DECOYS: Readonly<Record<string, readonly string[]>> = {
  A: ['Anatole', 'Able', 'Adam', 'Amérique'],
  B: ['Berthe', 'Baker', 'Boston', 'Bernard'],
  C: ['Célestin', 'Coca', 'Canada', 'Casablanca'],
  D: ['Désiré', 'David', 'Dog', 'Danemark'],
  E: ['Eugène', 'Easy', 'Edward', 'Europe'],
  F: ['François', 'Fox', 'Freddie', 'Frank'],
  G: ['Gaston', 'George', 'Gamma', 'Grenoble'],
  H: ['Henri', 'How', 'Harry', 'Honolulu'],
  I: ['Irma', 'Item', 'Italie', 'Isabelle'],
  J: ['Joseph', 'Jig', 'Jack', 'Jacques'],
  K: ['Kléber', 'King', 'Kimono', 'Kansas'],
  L: ['Louis', 'Love', 'Londres', 'Léon'],
  M: ['Marcel', 'Mary', 'Madrid', 'Mexico'],
  N: ['Nicolas', 'Nan', 'Nancy', 'Neptune'],
  O: ['Olivier', 'Oboe', 'Octave', 'Oméga'],
  P: ['Pierre', 'Peter', 'Paris', 'Pacific'],
  Q: ['Quintal', 'Queen', 'Quiche', 'Quinze'],
  R: ['Raoul', 'Roger', 'Robert', 'Radio'],
  S: ['Suzanne', 'Sugar', 'Samuel', 'Santiago'],
  T: ['Thérèse', 'Tare', 'Tom', 'Texas'],
  U: ['Ursule', 'Uncle', 'Union', 'Uruguay'],
  V: ['Valentin', 'Venise', 'Vector', 'Violette'],
  W: ['William', 'Washington', 'Wagon', 'Watt'],
  X: ['Xavier', 'Xylophone', 'Xénon', 'Xérès'],
  Y: ['Yvonne', 'Yoke', 'Yacht', 'Yellow'],
  Z: ['Zoé', 'Zebra', 'Zéro', 'Zanzibar'],
}

export const cardOf =(letter: string) => `letter-${letter.toLowerCase()}`
export const letterOf = (cardId: string) => cardId.slice(-1).toUpperCase()
export const wordOf = (letter: string) => PHONETIC.find(([l]) => l === letter)![1]

export const ALPHABET_CARDS = PHONETIC.map(([l]) => cardOf(l))

/** Words and boat names to spell; together they hold every letter (tested). */
export const SPELL_WORDS = [
  'CAP', 'MER', 'PORT', 'QUAI', 'VENT', 'SUD', 'NORD', 'FEU', 'LUNE', 'HAVRE', 'GOLFE', 'BRISE',
  'JUSANT', 'KAYAK', 'ZEPHYR', 'AJAX', 'KIWI',
] as const

/** Spelt on the radio: « KAYAK » → Kilo Alpha Yankee Alpha Kilo. */
export const spell = (word: string) => [...word].map(wordOf)
