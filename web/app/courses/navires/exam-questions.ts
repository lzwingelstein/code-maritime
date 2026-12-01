/**
 * Questions in the format of the official exam: four statements, one or two of them right, all to tick.
 * A question is asked from its lesson on (`from`): no day shape before the day-shape lesson.
 * Every fact here is in docs/VERIFICATION.md (unit 2).
 */
import type { ExamQuestion } from '../shared'
import type { StackColour, Visual } from '../types'
import type { Aspect, VesselId } from './vessels'

// Same pictures as exercises.ts (not imported from there: it imports this file).
const night = (vesselId: VesselId, aspect: Aspect): Visual => ({ type: 'ship', vesselId, aspect, mode: 'night', silhouette: false })
const day = (vesselId: VesselId): Visual => ({ type: 'ship', vesselId, aspect: 'starboard', mode: 'day' })
const stack = (...colours: StackColour[]): Visual => ({ type: 'stack', colours })

export const EXAM_QUESTIONS: Partial<Record<VesselId, ExamQuestion[]>> = {
  power: [
    {
      from: 'navire-moteur',
      prompt: 'De nuit, je vois ces feux. Ce navire :',
      visual: night('power', 'starboard'),
      statements: [
        ['est un navire à moteur', true],
        ['me montre son tribord, je ne vois que le vert', true],
        ['vient droit sur moi, je vois ses deux côtés', false],
        ['me montre son bâbord, côté rouge', false],
      ],
      explanation: 'Un feu blanc de tête de mât et le feu vert seul : navire à moteur vu par son tribord.',
    },
  ],
  power50: [
    {
      from: 'navire-moteur',
      prompt: 'De nuit, je vois deux feux blancs, celui de l’arrière plus haut, et un feu vert. Ce navire :',
      visual: night('power50', 'starboard'),
      statements: [
        ['est un navire à moteur de 50 m ou plus de long', true],
        ['me montre son bâbord', false],
        ['est au mouillage, avec deux feux blancs', false],
        ['a son feu de tête de mât avant plus haut', false],
      ],
      explanation: 'Deux feux de tête de mât, l’arrière plus haut : navire à moteur de 50 m ou plus, vu par son tribord (feu vert).',
    },
  ],
  sail: [
    {
      from: 'voilier',
      prompt: 'De nuit, je vois un feu rouge et un feu vert, sans feu blanc au-dessus. Ce navire :',
      visual: night('sail', 'ahead'),
      statements: [
        ['est un voilier sous voiles', true],
        ['vient vers moi, je le vois de face', true],
        ['est un navire à moteur de moins de 50 m', false],
        ['s’éloigne de moi, je vois sa poupe', false],
      ],
      explanation: 'Rouge et vert ensemble : on le voit de face. Pas de feu de tête de mât : c’est un voilier.',
    },
  ],
  trawler: [
    {
      from: 'peche-pilote',
      prompt: 'De nuit, je vois vert sur blanc, sur tout l’horizon, avec des feux de côté. Ce navire :',
      visual: night('trawler', 'ahead'),
      statements: [
        ['est un chalutier en pêche', true],
        ['traîne un filet', true],
        ['est un bateau pilote en service', false],
        ['est au mouillage, ses feux de côté allumés', false],
      ],
      explanation: 'Vert sur blanc : chalutier en pêche, qui traîne son chalut. Le pilote est blanc sur rouge.',
    },
    {
      from: 'marques-jour',
      prompt: 'De jour, ce navire hisse deux cônes noirs réunis par la pointe :',
      visual: day('trawler'),
      statements: [
        ['il est en pêche, au chalut ou avec d’autres engins', true],
        ['c’est un voilier au moteur', false],
        ['il est au mouillage', false],
        ['il est non maître de sa manœuvre', false],
      ],
      explanation: 'Deux cônes pointe à pointe : navire en pêche. Le voilier au moteur n’a qu’un cône pointe en bas.',
    },
  ],
  fishing: [
    {
      from: 'peche-pilote',
      prompt: 'De nuit, je vois rouge sur blanc, sur tout l’horizon. Ce navire :',
      visual: stack('red', 'white'),
      statements: [
        ['pêche, mais pas au chalut', true],
        ['est un bateau pilote en service', false],
        ['est un chalutier en pêche', false],
        ['est non maître de sa manœuvre', false],
      ],
      explanation: 'Rouge sur blanc : navire en pêche autre que chalutier. Vert sur blanc : chalutier ; blanc sur rouge : pilote.',
    },
  ],
  pilot: [
    {
      from: 'peche-pilote',
      prompt: 'De nuit, je vois blanc sur rouge, sur tout l’horizon. Ce navire :',
      visual: stack('white', 'red'),
      statements: [
        ['est un bateau pilote en service', true],
        ['pêche avec des filets ou des lignes', false],
        ['est non maître de sa manœuvre', false],
        ['est un chalutier en pêche', false],
      ],
      explanation: 'Blanc sur rouge : bateau pilote en service. Rouge sur blanc, à l’inverse, c’est un pêcheur.',
    },
  ],
  anchor: [
    {
      from: 'navires-genes',
      prompt: 'De nuit, un navire de moins de 50 m est au mouillage. Il montre :',
      statements: [
        ['un feu blanc visible sur tout l’horizon', true],
        ['plus aucun feu de route', true],
        ['ses feux de côté, allumés', false],
        ['deux feux rouges superposés', false],
      ],
      explanation: 'Au mouillage : un feu blanc sur tout l’horizon à l’avant, et plus de feux de route.',
    },
    {
      from: 'marques-jour',
      prompt: 'De jour, ce navire hisse une boule noire à l’avant :',
      visual: day('anchor'),
      statements: [
        ['il est au mouillage', true],
        ['il est non maître de sa manœuvre', false],
        ['il est handicapé par son tirant d’eau', false],
        ['il est en pêche', false],
      ],
      explanation: 'Une boule : mouillage. Deux boules : non maître ; un cylindre : tirant d’eau.',
    },
  ],
  nuc: [
    {
      from: 'navires-genes',
      prompt: 'De nuit, je vois deux feux rouges superposés, sur tout l’horizon. Ce navire :',
      visual: night('nuc', 'ahead'),
      statements: [
        ['est non maître de sa manœuvre', true],
        ['ne peut pas manœuvrer pour s’écarter de ma route', true],
        ['a une capacité de manœuvre restreinte', false],
        ['est handicapé par son tirant d’eau', false],
      ],
      explanation: 'Deux rouges : non maître de sa manœuvre (avarie). Rouge-blanc-rouge : capacité restreinte ; trois rouges : tirant d’eau.',
    },
  ],
  ram: [
    {
      from: 'navires-genes',
      prompt: 'De nuit, je vois rouge, blanc, rouge superposés. Ce navire :',
      visual: stack('red', 'white', 'red'),
      statements: [
        ['a une capacité de manœuvre restreinte', true],
        ['est gêné par son travail', true],
        ['est handicapé par son tirant d’eau', false],
        ['est un bateau pilote en service', false],
      ],
      explanation: 'Rouge, blanc, rouge : capacité de manœuvre restreinte, à cause de son travail.',
    },
    {
      from: 'marques-jour',
      prompt: 'De jour, ce navire hisse une boule, un bicône et une boule :',
      visual: day('ram'),
      statements: [
        ['il a une capacité de manœuvre restreinte', true],
        ['il est au mouillage', false],
        ['il est en pêche', false],
        ['il est non maître de sa manœuvre', false],
      ],
      explanation: 'Boule, bicône, boule : capacité de manœuvre restreinte. Non maître : deux boules seulement.',
    },
  ],
  cbd: [
    {
      from: 'navires-genes',
      prompt: 'De nuit, un navire à moteur montre en plus trois feux rouges superposés :',
      visual: stack('red', 'red', 'red'),
      statements: [
        ['il est handicapé par son tirant d’eau', true],
        ['il est non maître de sa manœuvre', false],
        ['il a une capacité de manœuvre restreinte', false],
        ['de jour, il hisse deux boules noires', false],
      ],
      explanation: 'Trois rouges : handicapé par son tirant d’eau, trop profond pour quitter le chenal. De jour : un cylindre.',
    },
  ],
  motorsail: [
    {
      from: 'marques-jour',
      prompt: 'Un voilier avance au moteur, voiles hissées :',
      visual: day('motorsail'),
      statements: [
        ['il compte comme un navire à moteur', true],
        ['de jour, il hisse un cône pointe en bas', true],
        ['de jour, il hisse un cône pointe en haut', false],
        ['il garde les priorités d’un voilier sous voiles', false],
      ],
      explanation: 'Au moteur, même voiles hissées, un voilier est un navire à moteur. De jour : un cône pointe en bas, à l’avant.',
    },
  ],
}
