/**
 * Steering and sailing rules (RIPAM rules 9, 10, 12 to 18). Source: SHOM, ouvrage 2, éd. 2016. See docs/VERIFICATION.md.
 * Scenes: my boat heads up (0°); bearing = where the other vessel is, clockwise from my bow; heading = its course.
 */
import { quizCourse } from '../quiz'
import type { EncounterVessel, Visual } from '../types'
import { picto } from '../pictos'

const scene = (me: EncounterVessel, other: EncounterVessel, bearing: number, heading: number, extra: { wind?: number, channel?: boolean } = {}): Visual =>
  ({ type: 'encounter', me, other, bearing, heading, ...extra })

const WHO = 'Qui doit manœuvrer ?'
const who = (answer: 'Moi' | 'Lui' | 'Les deux') =>
  ({ answer, wrong: (['Moi', 'Lui', 'Les deux'] as const).filter(x => x !== answer) })

export const barre = quizCourse({
  id: 'barre',
  unit: 'Permis côtier',
  title: 'Règles de barre et de route',
  badge: 'Nouvelle règle',
  heading: 'Règles de route',
  cards: [
    {
      id: 'crossing-starboard', name: 'Il arrive sur ma droite', visual: scene('power', 'power', 60, 270),
      intro: 'Deux navires à moteur dont les routes se croisent : **celui qui voit l’autre sur son tribord s’écarte**, si possible en **passant derrière lui**. Ici, l’autre arrive de ma droite : **je manœuvre**.',
      questions: [
        { prompt: WHO, visual: scene('power', 'power', 60, 270), ...who('Moi') },
        { prompt: WHO, visual: scene('power', 'power', 95, 240), ...who('Moi') },
        { prompt: 'Que dois-je faire ?', visual: scene('power', 'power', 60, 270), answer: 'Venir sur tribord pour passer derrière lui', wrong: ['Venir sur bâbord pour passer devant lui', 'Garder mon cap et ma vitesse', 'Accélérer pour passer devant'] },
      ],
      statements: [
        ['Un navire à moteur qui voit un autre navire à moteur sur son tribord doit s’écarter.', true],
        ['Pour s’écarter, il vaut mieux couper la route devant l’autre navire.', false],
      ],
      exam: [
        {
          prompt: 'Deux navires à moteur : il arrive sur ma droite. Je dois :',
          visual: scene('power', 'power', 60, 270),
          statements: [
            ['m’écarter de sa route', true],
            ['passer derrière lui', true],
            ['garder mon cap et ma vitesse, je suis à moteur aussi', false],
            ['accélérer pour passer devant lui', false],
          ],
          explanation: 'Celui qui voit l’autre sur son tribord s’écarte, en passant derrière lui plutôt que devant.',
        },
      ],
    },
    {
      id: 'crossing-port', name: 'Il arrive sur ma gauche', visual: scene('power', 'power', 300, 90),
      intro: 'Si l’autre navire à moteur arrive de **ma gauche** (bâbord), c’est **lui** qui s’écarte. Je **garde mon cap** (la direction de mon avant) **et ma vitesse**, en surveillant : s’il ne manœuvre pas, j’agis seul, **sans venir sur bâbord**.',
      questions: [
        { prompt: WHO, visual: scene('power', 'power', 300, 90), ...who('Lui') },
        { prompt: 'Que dois-je faire ?', visual: scene('power', 'power', 300, 90), answer: 'Garder mon cap et ma vitesse', wrong: ['Venir sur bâbord', 'M’arrêter', 'Venir tout de suite sur tribord'] },
        { prompt: 'Il arrive sur ma gauche, ne manœuvre pas, et le risque d’abordage grandit. Je…', visual: scene('power', 'power', 320, 110), answer: 'Manœuvre seul, sans venir sur bâbord', wrong: ['Garde mon cap et ma vitesse jusqu’au bout', 'Manœuvre seul, en venant sur bâbord', 'Attends qu’il réponde à mon appel VHF'] },
        { prompt: '« Garder son cap », c’est…', answer: 'Garder la même direction', wrong: ['Garder la même vitesse', 'S’arrêter', 'Rester près de la côte'] },
      ],
      statements: [
        ['Le navire privilégié doit garder son cap et sa vitesse.', true],
        ['Le navire privilégié n’a jamais le droit de manœuvrer.', false],
      ],
      exam: [
        {
          prompt: 'Deux navires à moteur : il arrive sur ma gauche.',
          visual: scene('power', 'power', 300, 90),
          statements: [
            ['C’est à lui de s’écarter.', true],
            ['Je garde mon cap et ma vitesse en le surveillant.', true],
            ['Je viens sur bâbord pour l’éviter.', false],
            ['Je m’arrête pour le laisser passer.', false],
          ],
          explanation: 'Il me voit sur son tribord : c’est lui qui s’écarte. Je reste prévisible : même cap, même vitesse.',
        },
        {
          prompt: 'Il arrive sur ma gauche, ne manœuvre pas, et le risque d’abordage grandit :',
          visual: scene('power', 'power', 320, 110),
          statements: [
            ['je peux manœuvrer seul pour l’éviter', true],
            ['je garde mon cap jusqu’au bout, j’ai la priorité', false],
            ['je viens sur bâbord, vers lui', false],
            ['j’attends qu’il manœuvre, c’est son rôle', false],
          ],
          explanation: 'Le privilégié peut agir seul quand l’autre ne fait rien, mais sans venir sur bâbord vers un navire à bâbord.',
        },
      ],
    },
    {
      id: 'give-way-manner', name: 'Comment s’écarter', visual: picto('turn', 'barre'),
      intro: 'Celui qui doit s’écarter manœuvre **tôt et franchement**, pour passer **largement**. Le privilégié garde **cap et vitesse**, mais si l’abordage devient inévitable, il fait **la manœuvre la plus utile**.',
      questions: [
        { prompt: 'Le navire qui doit s’écarter manœuvre…', answer: 'Tôt et franchement', wrong: ['Au dernier moment', 'Par petites touches pour ne pas gêner', 'Quand l’autre a fini de manœuvrer'] },
        { prompt: 'L’abordage devient inévitable. Le navire privilégié…', answer: 'Fait la manœuvre la plus utile pour l’éviter', wrong: ['Garde quand même son cap et sa vitesse', 'Attend que l’autre manœuvre en premier'] },
      ],
      statements: [
        ['Une manœuvre d’évitement doit être nette pour que l’autre la voie.', true],
        ['Le navire privilégié reste sans rien faire, même si l’abordage devient inévitable.', false],
      ],
      exam: [
        {
          prompt: 'Je dois m’écarter d’un autre navire. Ma manœuvre doit être :',
          statements: [
            ['faite tôt, pour passer largement', true],
            ['franche, pour que l’autre la voie', true],
            ['faite au dernier moment', false],
            ['faite par petites touches pour ne pas le gêner', false],
          ],
          explanation: 'Tôt et franchement, pour passer largement : une petite correction ne se voit pas.',
        },
      ],
    },
    {
      id: 'head-on', name: 'Face à face', visual: scene('power', 'power', 0, 180),
      intro: 'Deux navires à moteur qui se font face : **chacun vient sur tribord** et ils se croisent **bâbord contre bâbord**. En cas de doute, on fait la même chose.',
      questions: [
        { prompt: WHO, visual: scene('power', 'power', 0, 180), ...who('Les deux') },
        { prompt: 'Que fait chacun des deux navires ?', visual: scene('power', 'power', 3, 182), answer: 'Il vient sur tribord', wrong: ['Il vient sur bâbord', 'Il garde son cap', 'L’un vient sur bâbord, l’autre sur tribord'] },
      ],
      statements: [
        ['Face à face, les deux navires à moteur viennent sur tribord.', true],
        ['Face à face, on se croise tribord contre tribord.', false],
      ],
      exam: [
        {
          prompt: 'Deux navires à moteur se font face :',
          visual: scene('power', 'power', 0, 180),
          statements: [
            ['chacun vient sur tribord', true],
            ['chacun vient sur bâbord', false],
            ['seul le plus petit manœuvre', false],
            ['ils se croisent tribord contre tribord', false],
          ],
          explanation: 'Face à face, les deux viennent sur tribord et se croisent bâbord contre bâbord.',
        },
      ],
    },
    {
      id: 'overtaking', name: 'Rattraper un navire', visual: scene('power', 'power', 0, 0),
      intro: 'Le navire qui en **rattrape** un autre (il arrive à plus de 22,5° sur l’arrière de son travers) **s’écarte**, quel qu’il soit, **même un voilier**. Il le reste jusqu’à ce qu’il soit dégagé. En cas de doute, on se considère comme rattrapant.',
      questions: [
        { prompt: 'Je vais plus vite que lui et je le rattrape. ' + WHO, visual: scene('power', 'power', 0, 0), ...who('Moi') },
        { prompt: 'Il va plus vite que moi et me rattrape. ' + WHO, visual: scene('power', 'power', 180, 0), ...who('Lui') },
        { prompt: 'Je suis un voilier et je rattrape un navire à moteur. ' + WHO, visual: scene('sail', 'power', 0, 0), ...who('Moi') },
      ],
      statements: [
        ['Un voilier qui rattrape un navire à moteur doit s’écarter.', true],
        ['Le rattrapant devient privilégié dès qu’il arrive par le travers de l’autre.', false],
      ],
      exam: [
        {
          prompt: 'Je suis un voilier et je rattrape ce navire à moteur :',
          visual: scene('sail', 'power', 0, 0),
          statements: [
            ['je dois m’écarter jusqu’à être dégagé', true],
            ['il doit s’écarter, je suis à la voile', false],
            ['je deviens privilégié une fois à son travers', false],
            ['le plus rapide des deux est privilégié', false],
          ],
          explanation: 'Le rattrapant s’écarte, même un voilier, et le reste jusqu’à être dégagé.',
        },
      ],
    },
    {
      id: 'hierarchy-power', name: 'Le navire à moteur s’écarte', visual: scene('power', 'sail', 300, 90),
      intro: 'Un **navire à moteur** s’écarte d’un **voilier**, d’un **navire en pêche**, d’un navire **à capacité de manœuvre restreinte** et d’un navire **non maître de sa manœuvre**, d’où qu’il vienne (sauf s’il le rattrape, ou en chenal étroit).',
      questions: [
        { prompt: 'Le voilier arrive de ma gauche. ' + WHO, visual: scene('power', 'sail', 300, 90, { wind: 0 }), ...who('Moi') },
        { prompt: WHO, visual: scene('power', 'fishing', 320, 100), ...who('Moi') },
        { prompt: WHO, visual: scene('power', 'nuc', 40, 250), ...who('Moi') },
      ],
      statements: [
        ['Un navire à moteur doit s’écarter d’un voilier, même si le voilier arrive de bâbord.', true],
        ['Un chalutier en pêche doit s’écarter d’un navire à moteur.', false],
      ],
      exam: [
        {
          prompt: 'Je suis à moteur. Ce navire en pêche arrive sur ma gauche :',
          visual: scene('power', 'fishing', 320, 100),
          statements: [
            ['je dois m’écarter de lui, même s’il vient de ma gauche', true],
            ['il doit s’écarter, il vient de ma gauche', false],
            ['je garde mon cap et ma vitesse', false],
            ['le plus petit des deux s’écarte', false],
          ],
          explanation: 'Un navire à moteur s’écarte d’un navire en pêche, d’où qu’il vienne (sauf s’il le rattrape ou en chenal étroit).',
        },
      ],
    },
    {
      id: 'hierarchy-sail', name: 'Qui passe avant le voilier', visual: scene('sail', 'fishing', 60, 270),
      intro: 'Un **voilier** s’écarte d’un navire **en pêche**, d’un navire **à capacité de manœuvre restreinte** et d’un navire **non maître de sa manœuvre**. Un **navire en pêche** s’écarte des deux derniers. Et tous évitent de **gêner** un navire **handicapé par son tirant d’eau**.',
      questions: [
        { prompt: 'Je suis à la voile. ' + WHO, visual: scene('sail', 'fishing', 60, 270, { wind: 300 }), ...who('Moi') },
        { prompt: 'Un chalutier en pêche croise un navire non maître de sa manœuvre. Qui s’écarte ?', answer: 'Le chalutier', wrong: ['Le navire non maître de sa manœuvre', 'Le plus rapide des deux'] },
        { prompt: 'Lequel de ces navires est le plus prioritaire ?', answer: 'Navire non maître de sa manœuvre', wrong: ['Chalutier en pêche', 'Voilier sous voiles', 'Navire à moteur de 50 m ou plus'] },
      ],
      statements: [
        ['Un voilier doit s’écarter d’un chalutier en pêche.', true],
        ['Un navire non maître de sa manœuvre doit s’écarter d’un voilier.', false],
      ],
      exam: [
        {
          prompt: 'Je navigue à la voile. Je dois m’écarter :',
          statements: [
            ['d’un chalutier en pêche', true],
            ['d’un navire non maître de sa manœuvre', true],
            ['d’un navire à moteur qui croise ma route', false],
            ['de tout navire qui vient de ma droite', false],
          ],
          explanation: 'Le voilier s’écarte des navires en pêche, à capacité de manœuvre restreinte et non maîtres de leur manœuvre ; le navire à moteur s’écarte du voilier.',
        },
      ],
    },
    {
      id: 'sail-tack', name: 'Deux voiliers, vent de bords différents', visual: scene('sail', 'sail', 50, 240, { wind: 300 }),
      intro: 'Deux voiliers qui reçoivent le vent de **bords différents** : celui qui reçoit le vent de **bâbord** (de sa gauche), dit **bâbord amures**, **s’écarte** de celui qui est **tribord amures**.',
      questions: [
        { prompt: 'Je reçois le vent de bâbord, lui de tribord. ' + WHO, visual: scene('sail', 'sail', 50, 240, { wind: 300 }), ...who('Moi') },
        { prompt: 'Je reçois le vent de tribord, lui de bâbord. ' + WHO, visual: scene('sail', 'sail', 310, 120, { wind: 60 }), ...who('Lui') },
        { prompt: 'Entre deux voiliers aux vents de bords différents, s’écarte celui qui reçoit le vent…', answer: 'De bâbord', wrong: ['De tribord', 'De l’arrière'] },
        { prompt: 'Un voilier bâbord amures croise un voilier tribord amures. Qui s’écarte ?', answer: 'Le voilier bâbord amures', wrong: ['Le voilier tribord amures', 'Le plus rapide'] },
      ],
      statements: [
        ['Un voilier qui reçoit le vent de bâbord s’écarte d’un voilier qui le reçoit de tribord.', true],
        ['Entre deux voiliers, celui qui vient de droite est toujours privilégié.', false],
      ],
      exam: [
        {
          prompt: 'Deux voiliers : je reçois le vent de bâbord, lui de tribord.',
          visual: scene('sail', 'sail', 50, 240, { wind: 300 }),
          statements: [
            ['Je suis bâbord amures.', true],
            ['Je dois m’écarter.', true],
            ['C’est à lui de s’écarter.', false],
            ['Le plus rapide s’écarte.', false],
          ],
          explanation: 'Vents de bords différents : celui qui reçoit le vent de bâbord (bâbord amures) s’écarte.',
        },
      ],
    },
    {
      id: 'sail-windward', name: 'Deux voiliers, même bord', visual: scene('sail', 'sail', 290, 20, { wind: 270 }),
      intro: 'Deux voiliers qui reçoivent le vent du **même bord** : celui qui est **au vent** (du côté d’où vient le vent) **s’écarte** de celui qui est **sous le vent**. En cas de doute sur le bord de l’autre, on s’écarte.',
      questions: [
        { prompt: 'Même bord de vent, il est plus près du vent que moi. ' + WHO, visual: scene('sail', 'sail', 290, 20, { wind: 270 }), ...who('Lui') },
        { prompt: 'Même bord de vent, je suis plus près du vent que lui. ' + WHO, visual: scene('sail', 'sail', 70, 340, { wind: 270 }), ...who('Moi') },
        { prompt: 'Deux voiliers reçoivent le vent du même bord. Qui s’écarte ?', answer: 'Celui qui est au vent', wrong: ['Celui qui est sous le vent', 'Le plus petit', 'Celui qui va le plus vite'] },
      ],
      statements: [
        ['Même bord de vent : le voilier au vent s’écarte.', true],
        ['Même bord de vent : le voilier sous le vent s’écarte.', false],
      ],
      exam: [
        {
          prompt: 'Deux voiliers, même bord de vent : je suis plus près du vent que lui.',
          visual: scene('sail', 'sail', 70, 340, { wind: 270 }),
          statements: [
            ['Je dois m’écarter, car je suis au vent de lui.', true],
            ['Il doit s’écarter, il est sous le vent.', false],
            ['Le plus grand des deux s’écarte.', false],
            ['Celui qui vient de droite est privilégié.', false],
          ],
          explanation: 'Même bord de vent : le voilier au vent (ici moi) s’écarte de celui qui est sous le vent.',
        },
      ],
    },
    {
      id: 'narrow-channel', name: 'Chenal étroit', visual: scene('sail', 'big', 0, 180, { channel: true }),
      intro: 'Un **chenal** est un passage, souvent étroit et balisé, assez profond pour les navires. Dans un **chenal étroit**, un navire de **moins de 20 m** ou un **voilier** ne doit pas **gêner** un navire qui ne peut naviguer qu’à l’intérieur du chenal. On navigue près du **bord situé sur tribord**.',
      questions: [
        { prompt: 'Je suis un voilier de 9 m. Ce cargo ne peut naviguer que dans le chenal. Qui doit éviter de gêner l’autre ?', visual: scene('sail', 'big', 0, 180, { channel: true }), answer: 'Moi', wrong: ['Le cargo', 'Personne'] },
        { prompt: 'Dans un chenal étroit, je navigue…', answer: 'Près du bord situé sur mon tribord', wrong: ['Au milieu du chenal', 'Près du bord situé sur mon bâbord'] },
      ],
      statements: [
        ['Dans un chenal étroit, un voilier ne doit pas gêner un grand navire qui ne peut naviguer que dans ce chenal.', true],
        ['Un voilier est toujours privilégié dans un chenal étroit.', false],
      ],
      exam: [
        {
          prompt: 'Je suis un voilier de 9 m dans ce chenal étroit. Le cargo ne peut naviguer que dans le chenal :',
          visual: scene('sail', 'big', 0, 180, { channel: true }),
          statements: [
            ['je ne dois pas gêner le cargo', true],
            ['je serre le bord situé sur mon tribord', true],
            ['le cargo doit s’écarter, je suis à la voile', false],
            ['je navigue au milieu du chenal, là où c’est profond', false],
          ],
          explanation: 'En chenal étroit, voiliers et navires de moins de 20 m ne gênent pas celui qui ne peut naviguer que dans le chenal. On serre le bord tribord.',
        },
      ],
    },
    {
      id: 'tss', name: 'Dispositif de séparation du trafic', visual: picto('lanes', 'barre'),
      intro: 'Dans un **dispositif de séparation du trafic** (« rail »), on suit la voie **dans le sens du trafic**, loin de la ligne de séparation. Pour le **traverser**, on le coupe **à peu près perpendiculairement**.',
      questions: [
        { prompt: 'Pour traverser un rail de navigation, je coupe le trafic…', answer: 'À peu près perpendiculairement', wrong: ['En biais, dans le sens du courant', 'En suivant la ligne de séparation'] },
        { prompt: 'Dans une voie de circulation, je navigue…', answer: 'Dans le sens général du trafic', wrong: ['À contre-sens pour mieux voir', 'Sur la ligne de séparation'] },
      ],
      statements: [
        ['On traverse un dispositif de séparation du trafic à peu près perpendiculairement.', true],
        ['On peut naviguer à contre-sens dans une voie de circulation si elle est vide.', false],
      ],
      exam: [
        {
          prompt: 'Je dois traverser un dispositif de séparation du trafic :',
          statements: [
            ['je le coupe à peu près perpendiculairement au trafic', true],
            ['je le traverse en suivant la ligne de séparation', false],
            ['je le traverse en biais, dans le sens du courant', false],
            ['je peux le remonter à contre-sens s’il est vide', false],
          ],
          explanation: 'On traverse un rail à peu près perpendiculairement, et on ne navigue jamais à contre-sens dans une voie.',
        },
      ],
    },
  ],
  lessons: [
    {
      id: 'croisements', title: 'Routes qui se croisent', icon: { type: 'emoji', char: '✖️' },
      cards: ['crossing-starboard', 'crossing-port', 'give-way-manner'], count: 8,
      tip: { emoji: '🚗', title: 'Comme la priorité à droite', text: 'Entre deux navires à moteur :',
        rows: [
          { visual: scene('power', 'power', 60, 270), label: 'Il vient de **ma droite** : **je m’écarte**' },
          { visual: scene('power', 'power', 300, 90), label: 'Il vient de **ma gauche** : je **garde ma route**' },
        ] },
    },
    {
      id: 'face-rattrapage', title: 'Face à face et rattrapage', icon: { type: 'emoji', char: '⏩' },
      cards: ['head-on', 'overtaking'], count: 8,
      tip: { emoji: '↗️', title: 'Tous sur tribord', text: 'Deux règles simples :',
        rows: [
          { visual: scene('power', 'power', 0, 180), label: '**Face à face** : chacun vient sur tribord' },
          { visual: scene('power', 'power', 0, 0), label: '**Je le rattrape** : je m’écarte, même à la voile' },
        ] },
    },
    {
      id: 'hierarchie', title: 'Qui est prioritaire ?', icon: { type: 'emoji', char: '🎣' },
      cards: ['hierarchy-power', 'hierarchy-sail'], count: 8,
      tip: { emoji: '🪜', title: 'L’échelle des priorités', text: 'Du plus prioritaire au moins prioritaire : **non maître de sa manœuvre** et **capacité de manœuvre restreinte** (au même niveau), puis **en pêche**, **voilier**, **à moteur**. Chacun s’écarte de ceux qui sont au-dessus de lui.' },
    },
    {
      id: 'voiliers', title: 'Entre voiliers', icon: { type: 'emoji', char: '⛵' },
      cards: ['sail-tack', 'sail-windward'], count: 8,
      tip: { emoji: '🌬️', title: 'Bâbord s’écarte, puis le plus au vent', text: 'Entre deux voiliers :',
        rows: [
          { visual: scene('sail', 'sail', 50, 240, { wind: 300 }), label: 'Vent reçu de **bâbord** : je m’écarte' },
          { visual: scene('sail', 'sail', 70, 340, { wind: 270 }), label: 'Même bord, je suis **au vent** : je m’écarte' },
        ] },
    },
    {
      id: 'chenaux', title: 'Chenaux et rails', icon: { type: 'emoji', char: '🛳️' }, cards: ['narrow-channel', 'tss'], count: 6,
    },
    {
      id: 'revision-barre', title: 'Révision', icon: { type: 'emoji', char: '🧭' }, count: 12, review: true,
      cards: ['crossing-starboard', 'crossing-port', 'give-way-manner', 'head-on', 'overtaking', 'hierarchy-power', 'hierarchy-sail', 'sail-tack', 'sail-windward', 'narrow-channel', 'tss'],
    },
  ],
})
