/**
 * Marine weather: Beaufort scale, special bulletins (BMS), where to get forecasts, sea state, going-out decision.
 * Sources: Météo-France (BMS thresholds, Guide marine), WMO Beaufort scale. See docs/VERIFICATION.md.
 */
import { quizCourse, type QuizQuestion } from '../quiz'
import { picto } from '../pictos'

const e = (char: string) => ({ type: 'emoji' as const, char })

/** Beaufort scale: force, French term, mean wind in knots. */
export const BEAUFORT: [number, string, string][] = [
  [0, 'Calme', 'moins de 1 nœud'],
  [1, 'Très légère brise', '1 à 3 nœuds'],
  [2, 'Légère brise', '4 à 6 nœuds'],
  [3, 'Petite brise', '7 à 10 nœuds'],
  [4, 'Jolie brise', '11 à 16 nœuds'],
  [5, 'Bonne brise', '17 à 21 nœuds'],
  [6, 'Vent frais', '22 à 27 nœuds'],
  [7, 'Grand frais', '28 à 33 nœuds'],
  [8, 'Coup de vent', '34 à 40 nœuds'],
  [9, 'Fort coup de vent', '41 à 47 nœuds'],
  [10, 'Tempête', '48 à 55 nœuds'],
  [11, 'Violente tempête', '56 à 63 nœuds'],
  [12, 'Ouragan', '64 nœuds et plus'],
]

/** Sea state scale used in French bulletins: term and significant wave height. */
export const SEA_STATE: [string, string][] = [
  ['Calme', '0 m'], ['Ridée', '0 à 0,1 m'], ['Belle', '0,1 à 0,5 m'], ['Peu agitée', '0,5 à 1,25 m'],
  ['Agitée', '1,25 à 2,5 m'], ['Forte', '2,5 à 4 m'], ['Très forte', '4 à 6 m'], ['Grosse', '6 à 9 m'],
  ['Très grosse', '9 à 14 m'], ['Énorme', 'plus de 14 m'],
]

const near = <T>(list: T[], i: number, offsets: number[]) =>
  offsets.map(k => list[(i + k + list.length) % list.length]!)

const termQuestions: QuizQuestion[] = BEAUFORT.filter(([f]) => f >= 3).map(([force, term]) => {
  const i = BEAUFORT.findIndex(b => b[0] === force)
  return {
    prompt: `Force ${force} Beaufort, c’est…`, answer: term,
    wrong: near(BEAUFORT, i, [-1, 1, 3]).map(b => b[1]),
  }
})

const knotQuestions: QuizQuestion[] = BEAUFORT.filter(([f]) => f >= 3 && f <= 10).map(([force, , knots]) => {
  const i = BEAUFORT.findIndex(b => b[0] === force)
  return {
    prompt: `Un vent moyen de ${knots}, c’est force…`, answer: String(force),
    wrong: near(BEAUFORT, i, [-1, 1, 2]).map(b => String(b[0])),
  }
})

const seaQuestions: QuizQuestion[] = SEA_STATE.slice(2, 8).map(([term, height], j) => {
  const i = j + 2
  return {
    prompt: `Une mer « ${term.toLowerCase()} » correspond à des vagues de…`, answer: height,
    wrong: near(SEA_STATE, i, [-1, 1, 2]).map(s => s[1]),
  }
})

export const meteo = quizCourse({
  id: 'meteo',
  unit: 'Permis côtier',
  title: 'Météo marine',
  badge: 'À retenir',
  heading: 'Météo',
  cards: [
    {
      id: 'beaufort', name: 'L’échelle de Beaufort', visual: picto('wind', 'meteo'),
      intro: 'La **force du vent** va de **0 (calme)** à **12 (ouragan)** : 3 petite brise, 4 jolie brise, 5 bonne brise, **6 vent frais**, **7 grand frais**, **8 coup de vent**, 9 fort coup de vent, 10 tempête, 11 violente tempête, 12 ouragan.',
      questions: termQuestions,
      statements: [
        ['Force 8 Beaufort correspond à un coup de vent.', true],
        ['Force 5 Beaufort correspond à un grand frais.', false],
        ['L’échelle de Beaufort va de 0 à 12.', true],
      ],
      exam: [
        {
          prompt: 'Le bulletin annonce force 7 :',
          statements: [
            ['c’est un grand frais', true],
            ['le vent moyen sera de 28 à 33 nœuds', true],
            ['c’est un vent frais, de 22 à 27 nœuds', false],
            ['c’est un coup de vent, de 34 à 40 nœuds', false],
          ],
          explanation: 'Force 6 : vent frais (22-27 nœuds). Force 7 : grand frais (28-33). Force 8 : coup de vent (34-40).',
        },
      ],
    },
    {
      id: 'beaufort-knots', name: 'Forces et nœuds', visual: picto('gauge', 'meteo'),
      intro: 'Repères en **nœuds** (vent moyen) : force 4 = **11 à 16**, force 5 = **17 à 21**, force 6 = **22 à 27**, force 7 = **28 à 33**, force 8 = **34 à 40**. Les **rafales** peuvent être bien plus fortes que le vent moyen.',
      questions: knotQuestions,
      statements: [
        ['Un vent moyen de 30 nœuds correspond à force 7.', true],
        ['La force Beaufort se calcule sur les rafales les plus fortes.', false],
      ],
      exam: [
        {
          prompt: 'Vent moyen de 24 nœuds, rafales à 35 :',
          statements: [
            ['c’est force 6', true],
            ['c’est force 8, à cause des rafales', false],
            ['c’est force 4', false],
            ['c’est force 7, la moyenne des deux', false],
          ],
          explanation: 'La force Beaufort se lit sur le vent moyen : 22 à 27 nœuds, force 6. Les rafales comptent pour décider de sortir.',
        },
      ],
    },
    {
      id: 'bms', name: 'Le bulletin météo spécial (BMS)', visual: picto('alert', 'meteo'),
      intro: 'Météo-France diffuse un **BMS côte** dès que le vent moyen atteint **force 7** (**avis de grand frais**). Puis **avis de coup de vent** (force 8), **de fort coup de vent** (9), **de tempête** (10). En plaisance côtière, un **avis de grand frais** veut dire : **on reste au port**.',
      questions: [
        { prompt: 'À partir de quelle force Météo-France diffuse-t-il un BMS côte ?', answer: 'Force 7', wrong: ['Force 5', 'Force 6', 'Force 9'] },
        { prompt: 'Un « avis de coup de vent » annonce un vent de force…', answer: '8', wrong: ['6', '7', '10'] },
        { prompt: 'Un avis de grand frais est annoncé pour cet après-midi. Je…', answer: 'Reste au port', wrong: ['Pars quand même, le matin est calme', 'Sors juste dans la bande des 300 m', 'Pars en réduisant la vitesse'] },
      ],
      statements: [
        ['Un avis de grand frais correspond à force 7.', true],
        ['Un BMS est un bulletin de beau temps.', false],
      ],
      exam: [
        {
          prompt: 'Un avis de grand frais est annoncé pour cet après-midi :',
          statements: [
            ['le vent moyen atteindra force 7', true],
            ['en plaisance côtière, je reste au port', true],
            ['je sors ce matin, tant que la mer reste calme', false],
            ['c’est un bulletin de beau temps pour la plaisance', false],
          ],
          explanation: 'Avis de grand frais : force 7, un BMS. En plaisance côtière, on reste au port.',
        },
        {
          prompt: 'Un « avis de coup de vent » annonce :',
          statements: [
            ['un vent de force 8', true],
            ['un vent de force 6', false],
            ['un vent de force 10', false],
            ['une mer calme, sans vent', false],
          ],
          explanation: 'Grand frais 7, coup de vent 8, fort coup de vent 9, tempête 10.',
        },
      ],
    },
    {
      id: 'sources', name: 'Où trouver la météo', visual: picto('antenna', 'meteo'),
      intro: 'Le **bulletin côte** de **Météo-France** couvre jusqu’à **20 milles**. Il est diffusé par les **CROSS** en **VHF** à heures fixes (annoncé sur le **canal 16**, puis lu sur un canal de travail), affiché dans les **capitaineries**, et disponible sur le **site et l’appli Météo-France**.',
      questions: [
        { prompt: 'Qui diffuse les bulletins météo côtiers à la VHF ?', answer: 'Les CROSS', wrong: ['La SNSM', 'Les capitaineries uniquement', 'Les douanes'] },
        { prompt: 'Le bulletin météo est annoncé à la VHF sur le canal…', answer: '16, puis lu sur un canal de travail', wrong: ['70, puis lu sur le 16', '16, et lu en entier sur le 16', '72, puis lu sur le 16'] },
        { prompt: 'Le bulletin « côte » de Météo-France couvre jusqu’à…', answer: '20 milles', wrong: ['2 milles', '6 milles', '60 milles'] },
      ],
      statements: [
        ['Les capitaineries affichent les prévisions de météo marine.', true],
        ['Le canal 16 est le canal où l’on discute de la météo avec les autres plaisanciers.', false],
      ],
      exam: [
        {
          prompt: 'Le bulletin météo côte de Météo-France :',
          statements: [
            ['est diffusé en VHF par les CROSS', true],
            ['couvre jusqu’à 20 milles', true],
            ['est lu en entier sur le canal 16', false],
            ['n’existe que sur papier, à la capitainerie', false],
          ],
          explanation: 'Bulletin côte : jusqu’à 20 milles, diffusé par les CROSS (annoncé sur le 16, lu sur un canal de travail), affiché au port et en ligne.',
        },
      ],
    },
    {
      id: 'sea-state', name: 'L’état de la mer', visual: picto('waves', 'meteo'),
      intro: 'Les bulletins décrivent la mer selon la **hauteur des vagues** : calme, ridée, **belle** (jusqu’à 0,5 m), **peu agitée** (jusqu’à 1,25 m), **agitée** (jusqu’à 2,5 m), **forte** (jusqu’à 4 m), très forte, grosse, très grosse, énorme.',
      questions: seaQuestions,
      statements: [
        ['Une mer « agitée » a des vagues de 1,25 à 2,5 m.', true],
        ['Une mer « belle » a des vagues de plus de 2 m.', false],
      ],
      exam: [
        {
          prompt: 'Le bulletin annonce une mer agitée :',
          statements: [
            ['les vagues font de 1,25 à 2,5 m de hauteur', true],
            ['les vagues font moins de 0,5 m, mer belle', false],
            ['les vagues dépassent 6 m, mer grosse', false],
            ['la mer est calme, sans aucune vague', false],
          ],
          explanation: 'Belle : jusqu’à 0,5 m ; peu agitée : 1,25 m ; agitée : 2,5 m ; forte : 4 m.',
        },
      ],
    },
    {
      id: 'decision', name: 'Décider de sortir', visual: picto('question', 'meteo'),
      intro: 'Avant de partir, on regarde la **prévision** pour **toute la durée** de la sortie, pas seulement l’instant. On tient compte des **rafales** et du **vent contre le courant** qui lève la mer. En mer, on **réécoute les bulletins**. Près des côtes l’été, la **brise thermique** souffle de la mer vers la terre l’après-midi.',
      questions: [
        { prompt: 'Pour décider de sortir, je regarde la météo…', answer: 'Pour toute la durée de la sortie', wrong: ['Au moment du départ', 'De la veille au soir', 'Si le ciel est gris'] },
        { prompt: 'L’été, l’après-midi, la brise thermique souffle généralement…', answer: 'De la mer vers la terre', wrong: ['De la terre vers la mer', 'Parallèlement à la côte'] },
        { prompt: 'Le vent est annoncé force 4 avec des rafales à 30 nœuds. Je…', answer: 'Tiens compte des rafales pour décider', wrong: ['Ne regarde que le vent moyen', 'Ignore les rafales, elles sont courtes'] },
      ],
      statements: [
        ['Le vent contre le courant rend la mer plus dure.', true],
        ['Une fois en mer, il est inutile de réécouter les bulletins.', false],
      ],
      exam: [
        {
          prompt: 'Je prépare une sortie pour la matinée :',
          statements: [
            ['je regarde la prévision pour toute la sortie', true],
            ['je tiens compte des rafales', true],
            ['je me fie au ciel du départ', false],
            ['une fois en mer, je n’écoute plus les bulletins', false],
          ],
          explanation: 'Prévision pour toute la durée de la sortie, rafales comprises, et on réécoute les bulletins en mer.',
        },
        {
          prompt: 'Le vent souffle contre le courant :',
          statements: [
            ['la mer se lève et devient plus dure', true],
            ['la mer se calme, le courant la lisse', false],
            ['le courant s’arrête de couler', false],
            ['les vagues deviennent plus longues et douces', false],
          ],
          explanation: 'Vent contre courant : la mer se lève et devient plus dure.',
        },
      ],
    },
  ],
  lessons: [
    {
      id: 'beaufort', title: 'L’échelle de Beaufort', icon: e('🌬️'), cards: ['beaufort', 'beaufort-knots'], count: 10,
      tip: { emoji: '🌬️', title: '6, 7, 8', text: '**6** vent frais (22-27 nœuds), **7** grand frais (28-33), **8** coup de vent (34-40). À partir de **7**, Météo-France lance un **avis** : la plaisance côtière reste au port.' },
    },
    { id: 'avis-sources', title: 'Avis et bulletins', icon: e('📡'), cards: ['bms', 'sources'], count: 8 },
    { id: 'mer-decision', title: 'La mer et la décision', icon: e('🌊'), cards: ['sea-state', 'decision'], count: 8 },
    {
      id: 'revision-meteo', title: 'Révision', icon: e('🧭'), count: 10, review: true,
      cards: ['beaufort', 'beaufort-knots', 'bms', 'sources', 'sea-state', 'decision'],
    },
  ],
})
