/**
 * Questions in the format of the official exam: four statements, one or two of them right, all to tick.
 * A question is asked from its lesson on (`from`), so it never needs what a later lesson teaches.
 * Every fact here is in docs/VERIFICATION.md (unit 1).
 */
import type { ExamQuestion } from '../shared'
import type { Visual } from '../types'
import type { MarkId } from './marks'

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
        ['une marque à laisser à tribord en rentrant', false],
        ['une marque cardinale', false],
        ['un danger isolé à contourner', false],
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
        ['laisser la bouée rouge sur mon bâbord, comme en rentrant', false],
        ['garder la bouée verte sur mon tribord jusqu’au large', false],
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
        ['je ne peux pas la reconnaître sans son voyant', false],
        ['je la passe à l’ouest', false],
        ['c’est un danger isolé', false],
      ],
      explanation: 'Les couleurs suffisent : noire, jaune, noire, c’est une cardinale Est, qu’on passe à l’est. Le danger isolé est noir avec une bande rouge.',
    },
  ],
  south: [
    {
      from: 'cardinales',
      prompt: 'Cette marque :',
      visual: mark('south'),
      statements: [
        ['est une cardinale Sud', true],
        ['se passe par le sud, là où sont les eaux saines', true],
        ['se passe par le nord, côté noir', false],
        ['signale un danger situé au sud de la marque', false],
      ],
      explanation: 'Jaune en haut, noire en bas, cônes pointes en bas : cardinale Sud. Les eaux saines sont au sud, le danger au nord.',
    },
    {
      from: 'feux-cardinaux',
      prompt: 'De nuit, je vois ce feu blanc : 6 scintillements puis un éclat long. Je peux dire :',
      visual: light('south'),
      statements: [
        ['c’est une cardinale Sud', true],
        ['c’est une cardinale Ouest', false],
        ['je la passe au nord', false],
        ['c’est une marque d’eaux saines', false],
      ],
      explanation: '6 h sur l’horloge : cardinale Sud, qu’on passe au sud.',
    },
    {
      from: 'feux-cardinaux',
      prompt: 'Après les 6 scintillements d’une cardinale Sud, l’éclat long sert à :',
      statements: [
        ['la distinguer de l’Est (3) et de l’Ouest (9)', true],
        ['signaler un danger nouveau, pas encore sur les cartes', false],
        ['annoncer la marée haute aux navigateurs', false],
        ['indiquer l’axe du chenal principal', false],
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
        ['a ses eaux saines à l’ouest : on passe à l’ouest d’elle', true],
        ['signale un danger situé à l’ouest de la marque', false],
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
        ['est posée sur un petit danger, ou tout près', true],
        ['se contourne de tous côtés, à distance', true],
        ['indique l’axe d’un chenal, à suivre de près', false],
        ['se laisse à bâbord en rentrant au port', false],
      ],
      explanation: 'Danger isolé : les eaux sont saines tout autour, mais on garde ses distances.',
    },
    {
      from: 'autres',
      prompt: 'De nuit, je vois ce feu blanc à 2 éclats groupés. Je peux dire :',
      visual: light('isolated'),
      statements: [
        ['c’est un danger isolé, à contourner à bonne distance', true],
        ['c’est une marque d’eaux saines, à longer', false],
        ['c’est une cardinale Est, à 3 scintillements', false],
        ['je peux passer tout contre elle', false],
      ],
      explanation: '2 éclats blancs groupés, comme ses 2 sphères : danger isolé, qu’on contourne à bonne distance.',
    },
  ],
  safe: [
    {
      from: 'autres',
      prompt: 'Cette marque :',
      visual: mark('safe'),
      statements: [
        ['peut être laissée d’un côté comme de l’autre', true],
        ['signale un danger isolé à contourner', false],
        ['montre un feu rouge à éclats la nuit', false],
        ['se laisse toujours à tribord en rentrant au port', false],
      ],
      explanation: 'Eaux saines tout autour (milieu de chenal, atterrissage). Son feu est blanc : isophase, à occultations, éclat long toutes les 10 s ou Morse « A ».',
    },
  ],
  special: [
    {
      from: 'autres',
      prompt: 'Cette marque :',
      visual: mark('special'),
      statements: [
        ['signale une zone particulière (baignade, câble…)', true],
        ['a un feu jaune la nuit', true],
        ['indique le chenal principal à suivre', false],
        ['signale des eaux saines tout autour d’elle', false],
      ],
      explanation: 'Marque spéciale : toute jaune, voyant en X, feu jaune. Elle signale une zone ou un usage particulier.',
    },
  ],
}
