/**
 * Questions in the format of the official exam: four statements, one or two of them right, all to tick.
 * A question is asked from its lesson on (`from`), so it never needs what a later lesson teaches.
 * Every fact here is in docs/VERIFICATION.md (unit 1).
 */
import type { Visual } from '../types'
import type { MarkId } from './marks'

export interface ExamQuestion {
  /** Id of the first lesson where it may be asked. */
  from: string
  prompt: string
  visual?: Visual
  /** Four statements, one or two of them true. */
  statements: [string, boolean][]
  explanation: string
}

const mark = (markId: MarkId): Visual => ({ type: 'mark', markId, topOnly: false })
const light = (markId: MarkId): Visual => ({ type: 'light', markId })

export const EXAM_QUESTIONS: Record<MarkId, ExamQuestion[]> = {
  port: [
    {
      from: 'laterales',
      prompt: 'De nuit, en rentrant au port, je vois ce feu. Il signale :',
      visual: light('port'),
      statements: [
        ['une marque latérale bâbord', true],
        ['une marque à laisser à bâbord', true],
        ['une marque cardinale', false],
        ['un danger isolé', false],
      ],
      explanation: 'Feu rouge : marque latérale bâbord, à laisser à bâbord en rentrant. Cardinales et danger isolé ont un feu blanc.',
    },
  ],
  starboard: [
    {
      from: 'laterales',
      prompt: 'Je sors du port vers le large. Je peux :',
      statements: [
        ['laisser la bouée verte sur mon bâbord', true],
        ['laisser la bouée rouge sur mon tribord', true],
        ['laisser la bouée rouge sur mon bâbord', false],
        ['laisser la bouée verte sur mon tribord', false],
      ],
      explanation: 'En sortant, tout s’inverse : la verte passe à bâbord (gauche), la rouge à tribord (droite).',
    },
  ],
  north: [
    {
      from: 'feux-cardinaux',
      prompt: 'De nuit, en rentrant au port, je vois un feu vert à éclats sur ma droite et, droit devant, un feu blanc qui scintille sans arrêt. Je peux :',
      statements: [
        ['laisser le feu vert sur mon tribord', true],
        ['passer au nord de la marque au feu blanc', true],
        ['laisser le feu vert sur mon bâbord', false],
        ['contourner le feu blanc par le sud', false],
      ],
      explanation: 'Feu vert : latérale tribord, à laisser à tribord en rentrant. Scintillement continu : cardinale Nord, on passe au nord.',
    },
  ],
  east: [
    {
      from: 'cardinales',
      prompt: 'Le voyant de cette bouée a disparu. Elle est noire en haut et en bas, jaune au milieu. Je peux dire :',
      statements: [
        ['c’est une cardinale Est', true],
        ['je la passe à l’est', true],
        ['je la passe à l’ouest', false],
        ['c’est un danger isolé', false],
      ],
      explanation: 'Les couleurs suffisent : noire, jaune, noire, c’est une cardinale Est. Le danger isolé est noir avec une bande rouge.',
    },
  ],
  south: [
    {
      from: 'cardinales',
      prompt: 'Cette marque :',
      visual: mark('south'),
      statements: [
        ['est une cardinale Sud', true],
        ['se passe par le sud', true],
        ['se passe par le nord', false],
        ['signale un danger au sud', false],
      ],
      explanation: 'Jaune en haut, noire en bas, cônes pointes en bas : cardinale Sud. Les eaux saines sont au sud, le danger au nord.',
    },
    {
      from: 'feux-cardinaux',
      prompt: 'De nuit, je vois ce feu blanc : 6 scintillements puis un éclat long. Je peux dire :',
      visual: light('south'),
      statements: [
        ['c’est une cardinale Sud', true],
        ['je la passe au sud', true],
        ['c’est une cardinale Ouest', false],
        ['je la passe au nord', false],
      ],
      explanation: '6 h sur l’horloge : cardinale Sud. On passe au sud.',
    },
    {
      from: 'feux-cardinaux',
      prompt: 'Après les 6 scintillements d’une cardinale Sud, l’éclat long sert à :',
      statements: [
        ['ne pas la confondre avec une cardinale Est ou Ouest', true],
        ['signaler un danger nouveau', false],
        ['annoncer la marée haute', false],
        ['indiquer l’axe d’un chenal', false],
      ],
      explanation: 'Six éclats se comptent mal : l’éclat long évite de confondre ce feu avec ceux de l’Est (3) ou de l’Ouest (9).',
    },
  ],
  west: [
    {
      from: 'cardinales',
      prompt: 'Cette marque :',
      visual: mark('west'),
      statements: [
        ['est une cardinale Ouest', true],
        ['a ses eaux saines à l’ouest', true],
        ['signale un danger à l’ouest', false],
        ['se laisse à tribord en rentrant au port', false],
      ],
      explanation: 'Jaune, noire, jaune, cônes pointe contre pointe : cardinale Ouest. On passe à l’ouest ; le danger est à l’est.',
    },
  ],
  isolated: [
    {
      from: 'autres',
      prompt: 'Cette marque :',
      visual: mark('isolated'),
      statements: [
        ['signale un danger de faible étendue, sous elle ou tout près', true],
        ['peut être contournée de tous côtés, à bonne distance', true],
        ['indique l’axe d’un chenal', false],
        ['se laisse à bâbord en rentrant au port', false],
      ],
      explanation: 'Danger isolé : les eaux sont saines tout autour, mais on garde ses distances.',
    },
    {
      from: 'autres',
      prompt: 'De nuit, je vois ce feu blanc à 2 éclats groupés. Je peux dire :',
      visual: light('isolated'),
      statements: [
        ['c’est un danger isolé', true],
        ['je m’en tiens à distance', true],
        ['c’est une marque d’eaux saines', false],
        ['c’est une cardinale Est', false],
      ],
      explanation: '2 éclats blancs groupés, comme ses 2 sphères : danger isolé.',
    },
  ],
  safe: [
    {
      from: 'autres',
      prompt: 'Cette marque :',
      visual: mark('safe'),
      statements: [
        ['peut être laissée d’un côté comme de l’autre', true],
        ['marque souvent le milieu d’un chenal ou un atterrissage', true],
        ['signale un danger isolé', false],
        ['montre un feu rouge la nuit', false],
      ],
      explanation: 'Eaux saines tout autour. Son feu est blanc : isophase, à occultations, éclat long toutes les 10 s ou Morse « A ».',
    },
  ],
  special: [
    {
      from: 'autres',
      prompt: 'Cette marque :',
      visual: mark('special'),
      statements: [
        ['signale une zone particulière : baignade, câble, zone militaire…', true],
        ['montre un feu jaune la nuit', true],
        ['indique le chenal principal', false],
        ['signale des eaux saines tout autour', false],
      ],
      explanation: 'Marque spéciale : toute jaune, voyant en X, feu jaune. Elle signale une zone ou un usage particulier.',
    },
  ],
}
