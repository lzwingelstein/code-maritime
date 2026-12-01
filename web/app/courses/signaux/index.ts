/**
 * Sound and light signals: manoeuvring and warning (RIPAM rule 34), restricted visibility (rule 35),
 * distress (rule 37, annex IV), port traffic signals and strong wind warning lights (SHOM ouvrage 3C).
 * See docs/VERIFICATION.md.
 */
import { quizCourse } from '../quiz'
import type { HornNote, PortLight, Visual } from '../types'
import { picto } from '../pictos'

const horn = (caption: string | undefined, ...pattern: HornNote[]): Visual => ({ type: 'horn', pattern, caption })
const quiet = (...pattern: HornNote[]): Visual => ({ type: 'horn', pattern, autoplay: false })
const port = (lights: PortLight[], extra: { flashing?: boolean, exemption?: boolean } = {}): Visual => ({ type: 'port', lights, ...extra })
const S = 'short' as const
const L = 'long' as const

const MEANINGS = {
  starboard: 'Je viens sur tribord',
  port: 'Je viens sur bâbord',
  astern: 'Je bats en arrière (marche arrière)',
  doubt: 'Je doute de vos intentions',
  bend: 'J’approche d’un coude sans visibilité',
}
const heard = 'Que signifie ce signal ?'
const others = (answer: string, pool: Record<string, string>) => Object.values(pool).filter(x => x !== answer)

const FOG = {
  power: 'Navire à moteur faisant route',
  stopped: 'Navire à moteur stoppé, sans erre',
  restricted: 'Voilier, pêcheur ou navire gêné',
  anchor: 'Navire au mouillage',
}

const PORT = {
  emergency: 'Danger grave : tous les navires s’arrêtent',
  closed: 'Interdiction de passer',
  oneWay: 'Passage autorisé, trafic à sens unique',
  twoWay: 'Passage autorisé, trafic à double sens',
  orders: 'Passage seulement sur instruction',
}

export const signaux = quizCourse({
  id: 'signaux',
  unit: 'Permis côtier',
  title: 'Signaux sonores, de détresse et portuaires',
  badge: 'Nouveau signal',
  heading: 'Signaux',
  cards: [
    {
      id: 'sound-starboard', name: '1 son bref', visual: horn(undefined, S),
      intro: 'Entre navires **en vue**, un navire à moteur qui manœuvre l’annonce : **1 son bref** (environ 1 s) = **je viens sur tribord**.',
      questions: [
        { prompt: heard, visual: horn(undefined, S), answer: MEANINGS.starboard, wrong: others(MEANINGS.starboard, MEANINGS) },
        { prompt: 'Je viens sur tribord. Quel signal fais-je entendre ?', answer: '1 son bref', wrong: ['2 sons brefs', '3 sons brefs', '1 son prolongé'] },
      ],
      statements: [['Un son bref signifie : je viens sur tribord.', true], ['Un son bref dure de 4 à 6 secondes.', false]],
      exam: [
        {
          prompt: 'J’entends ce signal d’un navire à moteur en vue :',
          visual: horn(undefined, S),
          statements: [
            ['il vient sur tribord', true],
            ['il vient sur bâbord', false],
            ['il bat en arrière', false],
            ['il doute de mes intentions', false],
          ],
          explanation: '1 son bref : je viens sur tribord. 2 brefs : bâbord ; 3 brefs : je bats en arrière.',
        },
      ],
    },
    {
      id: 'sound-port', name: '2 sons brefs', visual: horn(undefined, S, S),
      intro: '**2 sons brefs** = **je viens sur bâbord**.',
      questions: [
        { prompt: heard, visual: horn(undefined, S, S), answer: MEANINGS.port, wrong: others(MEANINGS.port, MEANINGS) },
        { prompt: 'Je viens sur bâbord. Quel signal fais-je entendre ?', answer: '2 sons brefs', wrong: ['1 son bref', '3 sons brefs', '2 sons prolongés'] },
      ],
      statements: [['Deux sons brefs signifient : je viens sur bâbord.', true], ['Deux sons brefs signifient : je viens sur tribord.', false]],
      exam: [
        {
          prompt: 'Je suis à moteur, un autre navire en vue, et je viens sur bâbord :',
          statements: [
            ['j’émets 2 sons brefs', true],
            ['j’émets 1 son bref', false],
            ['j’émets 2 sons prolongés', false],
            ['je manœuvre sans rien signaler', false],
          ],
          explanation: 'Entre navires en vue, la manœuvre s’annonce : 2 sons brefs pour venir sur bâbord.',
        },
      ],
    },
    {
      id: 'sound-astern', name: '3 sons brefs', visual: horn(undefined, S, S, S),
      intro: '**3 sons brefs** = **je bats en arrière** (je mets la machine en arrière).',
      questions: [
        { prompt: heard, visual: horn(undefined, S, S, S), answer: MEANINGS.astern, wrong: others(MEANINGS.astern, MEANINGS) },
        { prompt: 'Je bats en arrière. Quel signal fais-je entendre ?', answer: '3 sons brefs', wrong: ['2 sons brefs', '5 sons brefs', '1 son prolongé'] },
      ],
      statements: [['Trois sons brefs signifient : je bats en arrière.', true], ['Trois sons brefs signifient : je suis en détresse.', false]],
      exam: [
        {
          prompt: 'J’entends ce signal d’un navire en vue :',
          visual: horn(undefined, S, S, S),
          statements: [
            ['il met sa machine en arrière', true],
            ['il est en détresse et demande de l’aide', false],
            ['il vient sur bâbord', false],
            ['il me demande de m’écarter', false],
          ],
          explanation: '3 sons brefs : je bats en arrière. Ce n’est pas un signal de détresse.',
        },
      ],
    },
    {
      id: 'sound-doubt', name: 'Au moins 5 sons brefs', visual: horn(undefined, S, S, S, S, S),
      intro: '**Au moins 5 sons brefs et rapides** = **je doute de vos intentions** (ou que vous manœuvriez assez pour éviter l’abordage).',
      questions: [
        { prompt: heard, visual: horn(undefined, S, S, S, S, S), answer: MEANINGS.doubt, wrong: others(MEANINGS.doubt, MEANINGS) },
        { prompt: 'Je ne comprends pas ce que fait l’autre navire. Quel signal fais-je ?', answer: 'Au moins 5 sons brefs et rapides', wrong: ['3 sons brefs, bien espacés', '1 son prolongé et 2 brefs', '2 sons prolongés et 1 bref'] },
      ],
      statements: [['Au moins cinq sons brefs rapides expriment un doute sur les intentions de l’autre navire.', true], ['Cinq sons brefs sont un signal de détresse.', false]],
      exam: [
        {
          prompt: 'Un navire qui vient vers moi émet ce signal :',
          visual: horn(undefined, S, S, S, S, S),
          statements: [
            ['il doute de mes intentions', true],
            ['il m’annonce qu’il vient sur tribord', false],
            ['il est en détresse', false],
            ['il me demande de passer devant lui', false],
          ],
          explanation: 'Au moins 5 sons brefs et rapides : doute sur les intentions de l’autre, ou sur sa manœuvre pour éviter l’abordage.',
        },
      ],
    },
    {
      id: 'sound-bend', name: '1 son prolongé (coude)', visual: horn(undefined, L),
      intro: 'À l’approche d’un **coude** ou d’un endroit qui **masque la vue** : **1 son prolongé** (4 à 6 s). Un navire qui l’entend de l’autre côté répond par 1 son prolongé.',
      questions: [
        { prompt: 'En chenal, par beau temps, ce signal veut dire…', visual: horn(undefined, L), answer: MEANINGS.bend, wrong: others(MEANINGS.bend, MEANINGS) },
        { prompt: 'Derrière un coude, un navire caché signale son approche. Je réponds par…', answer: '1 son prolongé', wrong: ['1 son bref', '5 sons brefs', '2 sons prolongés'] },
      ],
      statements: [['Un son prolongé dure de 4 à 6 secondes.', true], ['À l’approche d’un coude sans visibilité, on émet 3 sons brefs.', false]],
      exam: [
        {
          prompt: 'En chenal, j’approche d’un coude qui cache la vue :',
          statements: [
            ['j’émets 1 son prolongé, de 4 à 6 secondes', true],
            ['un navire caché derrière me répond pareil', true],
            ['j’émets 3 sons brefs pour prévenir les autres', false],
            ['je ralentis sans émettre de signal sonore', false],
          ],
          explanation: 'Devant un coude : 1 son prolongé (4 à 6 s) ; un navire de l’autre côté répond par 1 son prolongé.',
        },
      ],
    },
    {
      id: 'sound-overtake', name: 'Dépasser en chenal étroit', visual: horn(undefined, L, L, S),
      intro: 'En **chenal étroit**, pour dépasser : **2 prolongés + 1 bref** = je veux vous dépasser **par tribord** ; **2 prolongés + 2 brefs** = **par bâbord**. Le navire dépassé **accepte** par **prolongé, bref, prolongé, bref**.',
      questions: [
        { prompt: heard, visual: horn(undefined, L, L, S), answer: 'Je veux vous dépasser par tribord', wrong: ['Je veux vous dépasser par bâbord', 'J’accepte d’être dépassé', 'Je viens sur tribord'] },
        { prompt: heard, visual: horn(undefined, L, L, S, S), answer: 'Je veux vous dépasser par bâbord', wrong: ['Je veux vous dépasser par tribord', 'J’accepte d’être dépassé', 'Je bats en arrière'] },
        { prompt: 'On me demande de me dépasser et j’accepte. Ce signal…', visual: horn(undefined, L, S, L, S), answer: 'Est le bon : prolongé, bref, prolongé, bref', wrong: ['Est faux : il faut 2 prolongés et 1 bref', 'Est faux : il faut 5 sons brefs et rapides'] },
      ],
      statements: [['Deux prolongés et un bref : je veux vous dépasser par tribord.', true], ['Le navire dépassé accepte par trois sons brefs.', false]],
      exam: [
        {
          prompt: 'En chenal étroit, le navire qui me suit émet ce signal :',
          visual: horn(undefined, L, L, S, S),
          statements: [
            ['il veut me dépasser par bâbord', true],
            ['j’accepte par prolongé, bref, prolongé, bref', true],
            ['il veut me dépasser par tribord, sur ma droite', false],
            ['il me demande de m’arrêter pour le laisser passer', false],
          ],
          explanation: '2 prolongés + 2 brefs : dépassement par bâbord (+ 1 bref : par tribord). On accepte par prolongé, bref, prolongé, bref.',
        },
      ],
    },
    {
      id: 'fog-power', name: 'Brume : navire à moteur faisant route', visual: horn('toutes les 2 min au plus', L),
      intro: 'Par **visibilité réduite**, de jour comme de nuit, un navire à moteur **qui avance** émet **1 son prolongé** au plus **toutes les 2 minutes**.',
      questions: [
        { prompt: 'Dans la brume, j’entends ce signal toutes les 2 minutes. C’est…', visual: horn('toutes les 2 min au plus', L), answer: FOG.power, wrong: others(FOG.power, FOG) },
        { prompt: 'Par brume, un navire à moteur qui avance émet…', answer: '1 son prolongé toutes les 2 minutes', wrong: ['2 sons prolongés toutes les 2 minutes', '1 prolongé et 2 brefs toutes les 2 minutes', 'Un coup de cloche chaque minute'] },
      ],
      statements: [['Les signaux de brume s’emploient de jour comme de nuit.', true], ['Par brume, un navire à moteur qui avance émet 1 son bref par minute.', false]],
      exam: [
        {
          prompt: 'Dans la brume, mon bateau à moteur avance. J’émets :',
          statements: [
            ['1 son prolongé, toutes les 2 min au plus, de jour comme de nuit', true],
            ['2 sons prolongés, toutes les 2 min au plus', false],
            ['1 prolongé et 2 brefs, toutes les 2 min au plus', false],
            ['rien de jour : ces signaux ne servent que la nuit', false],
          ],
          explanation: 'À moteur, avec de l’erre : 1 prolongé toutes les 2 minutes au plus, de jour comme de nuit.',
        },
      ],
    },
    {
      id: 'fog-stopped', name: 'Brume : navire à moteur stoppé', visual: horn('toutes les 2 min au plus', L, L),
      intro: 'Navire à moteur **en route mais stoppé, sans erre** : **2 sons prolongés** (séparés d’environ 2 s) au plus **toutes les 2 minutes**.',
      questions: [
        { prompt: 'Dans la brume, j’entends ce signal toutes les 2 minutes. C’est…', visual: horn('toutes les 2 min au plus', L, L), answer: FOG.stopped, wrong: others(FOG.stopped, FOG) },
        { prompt: 'Par brume, mon bateau à moteur est stoppé, sans erre. J’émets…', answer: '2 sons prolongés toutes les 2 minutes', wrong: ['1 son prolongé toutes les 2 minutes', '1 prolongé et 2 brefs toutes les 2 minutes', 'Un coup de cloche chaque minute'] },
      ],
      statements: [['Deux sons prolongés par brume : navire à moteur stoppé, sans erre.', true], ['Deux sons prolongés par brume : navire au mouillage.', false]],
      exam: [
        {
          prompt: 'Dans la brume, j’entends ce signal toutes les 2 minutes :',
          visual: horn('toutes les 2 min au plus', L, L),
          statements: [
            ['un navire à moteur stoppé, sans erre', true],
            ['un navire au mouillage, ancre au fond', false],
            ['un voilier qui fait route sous voiles', false],
            ['un navire à moteur qui fait route', false],
          ],
          explanation: '2 prolongés : navire à moteur stoppé, sans erre. Au mouillage, c’est la cloche.',
        },
      ],
    },
    {
      id: 'fog-restricted', name: 'Brume : voilier, pêcheur, navire gêné', visual: horn('toutes les 2 min au plus', L, S, S),
      intro: '**1 prolongé + 2 brefs** au plus toutes les 2 minutes : **voilier**, **navire en pêche**, **non maître de sa manœuvre**, **à capacité restreinte**, **handicapé par son tirant d’eau**, **remorqueur ou pousseur**.',
      questions: [
        { prompt: 'Dans la brume, j’entends ce signal toutes les 2 minutes. C’est…', visual: horn('toutes les 2 min au plus', L, S, S), answer: FOG.restricted, wrong: others(FOG.restricted, FOG) },
        { prompt: 'Par brume, un voilier émet…', answer: '1 son prolongé suivi de 2 brefs', wrong: ['1 son prolongé, seul', '2 sons prolongés de suite', '1 son prolongé suivi de 3 brefs'] },
      ],
      statements: [['Par brume, un voilier émet 1 prolongé et 2 brefs.', true], ['Par brume, un voilier n’émet aucun signal.', false]],
      exam: [
        {
          prompt: 'Dans la brume, j’entends 1 prolongé suivi de 2 brefs. Ce peut être :',
          statements: [
            ['un voilier sous voiles', true],
            ['un navire occupé à pêcher', true],
            ['un navire à moteur qui avance', false],
            ['un navire au mouillage', false],
          ],
          explanation: '1 prolongé + 2 brefs : voilier, pêcheur, non maître, capacité restreinte, tirant d’eau, remorqueur ou pousseur.',
        },
      ],
    },
    {
      id: 'fog-anchor', name: 'Brume : navire au mouillage', visual: horn('chaque minute', 'bell'),
      intro: 'Au **mouillage** par brume : la **cloche** sonne rapidement pendant **environ 5 secondes**, **chaque minute**. Un navire de **moins de 12 m** peut faire **tout autre signal sonore efficace**.',
      questions: [
        { prompt: 'Dans la brume, j’entends une cloche chaque minute. C’est…', visual: horn('chaque minute', 'bell'), answer: FOG.anchor, wrong: others(FOG.anchor, FOG) },
        { prompt: 'Un bateau de moins de 12 m au mouillage dans la brume…', answer: 'Peut faire un autre signal sonore efficace', wrong: ['Doit sonner la cloche comme un grand navire', 'Émet 2 sons prolongés toutes les 2 minutes'] },
      ],
      statements: [['Au mouillage par brume, on sonne la cloche environ 5 secondes chaque minute.', true], ['Au mouillage par brume, on émet un son prolongé toutes les 2 minutes.', false]],
      exam: [
        {
          prompt: 'Au mouillage dans la brume, à bord de mon voilier de 8 m :',
          statements: [
            ['je peux faire tout autre signal sonore efficace', true],
            ['je n’ai besoin d’aucun signal, je suis arrêté', false],
            ['j’émets 1 prolongé et 2 brefs chaque minute', false],
            ['j’émets 3 sons brefs toutes les 2 minutes', false],
          ],
          explanation: 'Au mouillage : cloche environ 5 s chaque minute ; sous 12 m, tout autre signal sonore efficace convient.',
        },
      ],
    },
    {
      id: 'distress-visual', name: 'Signaux de détresse visuels', visual: picto('flare', 'signaux'),
      intro: 'Pour signaler une **détresse** : **fusée à parachute** ou **feu à main rouge**, **fumigène orange**, **bras tendus levés et abaissés** lentement, **flammes** à bord, pavillons **N sur C**, pavillon carré avec une **boule**. On ne s’en sert **qu’en cas de vraie détresse**.',
      questions: [
        { prompt: 'Lequel de ces signaux est un signal de détresse ?', answer: 'Un fumigène orange', wrong: ['Un fumigène blanc', 'Un feu vert à main', 'Un pavillon jaune'] },
        { prompt: 'Quel geste signale une détresse ?', answer: 'Lever et abaisser lentement les bras tendus', wrong: ['Agiter un bras au-dessus de la tête', 'Croiser les bras'] },
        { prompt: 'De quelle couleur est une fusée à parachute de détresse ?', answer: 'Rouge', wrong: ['Verte', 'Blanche', 'Bleue'] },
      ],
      statements: [['Un signal fumigène orange est un signal de détresse.', true], ['On peut tirer une fusée de détresse pour saluer un autre bateau.', false]],
      exam: [
        {
          prompt: 'Sont des signaux de détresse :',
          statements: [
            ['un fumigène orange', true],
            ['lever et abaisser lentement les bras tendus', true],
            ['un fumigène blanc, tiré vers le ciel', false],
            ['agiter un bras au-dessus de la tête', false],
          ],
          explanation: 'Détresse : fumigène orange, bras tendus levés et abaissés, fusée ou feu à main rouge, flammes, N sur C…',
        },
        {
          prompt: 'De nuit, je veux signaler une détresse :',
          statements: [
            ['je tire une fusée rouge, à parachute ou à main', true],
            ['je tire une fusée verte, bien visible la nuit', false],
            ['j’allume mon feu de mouillage et j’attends', false],
            ['j’émets 3 sons brefs à la corne de brume', false],
          ],
          explanation: 'La fusée de détresse est rouge, à parachute ou à main. On ne s’en sert qu’en vraie détresse.',
        },
      ],
    },
    {
      id: 'distress-sound-radio', name: 'Détresse : son et radio', visual: picto('sos', 'signaux'),
      intro: 'Par le son ou la radio : **son continu** d’un appareil de brume, **coups de canon** environ chaque minute, **SOS** en Morse (··· — — — ···), **« MAYDAY »** à la radio, **alerte ASN** (canal 70), **radiobalise**.',
      questions: [
        { prompt: 'Lequel de ces signaux sonores est un signal de détresse ?', answer: 'Un son continu d’un appareil de brume', wrong: ['3 sons brefs', '1 son prolongé toutes les 2 minutes', '5 sons brefs'] },
        { prompt: 'À la radio, le mot de détresse est…', answer: 'MAYDAY', wrong: ['PAN PAN', 'SÉCURITÉ', 'HELP'] },
        { prompt: 'L’alerte de détresse ASN se déclenche en VHF sur…', answer: 'Le canal 70', wrong: ['Le canal 16', 'Le canal 9', 'Le canal 72'] },
      ],
      statements: [['SOS en Morse est un signal de détresse.', true], ['Cinq sons brefs sont un signal de détresse.', false]],
      exam: [
        {
          prompt: 'Sont aussi des signaux de détresse :',
          statements: [
            ['SOS en Morse', true],
            ['un son continu de l’appareil de brume', true],
            ['5 sons brefs à la corne de brume', false],
            ['« PAN PAN » répété à la radio', false],
          ],
          explanation: 'Détresse : son continu, coups de canon, SOS, MAYDAY, alerte ASN, radiobalise. 5 brefs, c’est un doute.',
        },
        {
          prompt: 'Je déclenche une alerte de détresse ASN :',
          statements: [
            ['elle part sur le canal 70', true],
            ['elle part sur le canal 16', false],
            ['elle part sur le canal 9', false],
            ['je dois d’abord dire « SÉCURITÉ »', false],
          ],
          explanation: 'L’alerte de détresse ASN part sur le canal 70.',
        },
      ],
    },
    {
      id: 'port-emergency', name: '3 feux rouges à éclats', visual: port(['red', 'red', 'red'], { flashing: true }),
      intro: 'À l’entrée d’un port, **3 feux rouges à éclats** : **danger grave**, tous les navires **s’arrêtent** ou se déroutent selon les instructions.',
      questions: [{ prompt: 'Que signifient ces feux ?', visual: port(['red', 'red', 'red'], { flashing: true }), answer: PORT.emergency, wrong: others(PORT.emergency, PORT) }, { prompt: 'Le seul signal portuaire à éclats signifie…', answer: 'Un danger grave', wrong: ['Une entrée autorisée', 'Un trafic à sens unique'] }],
      statements: [['Trois feux rouges à éclats signalent un danger grave.', true], ['Trois feux rouges à éclats autorisent les petits bateaux à passer.', false]],
      exam: [
        {
          prompt: 'À l’entrée du port, ces feux :',
          visual: port(['red', 'red', 'red'], { flashing: true }),
          statements: [
            ['signalent un danger grave', true],
            ['imposent de s’arrêter ou de suivre les ordres', true],
            ['laissent entrer les bateaux de moins de 20 m', false],
            ['annoncent un trafic à sens unique dans le chenal', false],
          ],
          explanation: '3 feux rouges à éclats, le seul signal à éclats : danger grave, tout le monde s’arrête ou suit les instructions.',
        },
      ],
    },
    {
      id: 'port-closed', name: '3 feux rouges fixes', visual: port(['red', 'red', 'red']),
      intro: '**3 feux rouges** fixes (ou à occultations lentes) : **interdiction de passer**. Un **feu jaune** à gauche ajoute une **exception** : seuls les navires qui peuvent naviguer **hors du chenal principal** peuvent passer.',
      questions: [
        { prompt: 'Que signifient ces feux ?', visual: port(['red', 'red', 'red']), answer: PORT.closed, wrong: others(PORT.closed, PORT) },
        { prompt: 'Avec un feu jaune à gauche, ces feux signifient…', visual: port(['red', 'red', 'red'], { exemption: true }), answer: 'Seuls les navires hors du chenal principal passent', wrong: ['Personne ne passe, même hors du chenal', 'Les bateaux de moins de 20 m passent', 'Danger grave : tout le monde s’arrête'] },
      ],
      statements: [['Trois feux rouges fixes : interdiction de passer.', true], ['Un feu jaune à gauche annule l’interdiction pour tous les navires.', false]],
      exam: [
        {
          prompt: 'À l’entrée du port, ces feux, avec un feu jaune à gauche :',
          visual: port(['red', 'red', 'red'], { exemption: true }),
          statements: [
            ['passage possible hors du chenal principal', true],
            ['personne ne peut passer, même hors du chenal', false],
            ['l’interdiction est levée pour tous', false],
            ['un danger grave impose de s’arrêter', false],
          ],
          explanation: '3 rouges : interdit. Le feu jaune à gauche fait une exception pour qui navigue hors du chenal principal.',
        },
      ],
    },
    {
      id: 'port-green', name: '3 feux verts', visual: port(['green', 'green', 'green']),
      intro: '**3 feux verts** : **passage autorisé**, trafic à **sens unique**. **Vert, vert, blanc** : passage autorisé, trafic à **double sens**.',
      questions: [
        { prompt: 'Que signifient ces feux ?', visual: port(['green', 'green', 'green']), answer: PORT.oneWay, wrong: others(PORT.oneWay, PORT) },
        { prompt: 'Que signifient ces feux ?', visual: port(['green', 'green', 'white']), answer: PORT.twoWay, wrong: others(PORT.twoWay, PORT) },
      ],
      statements: [['Trois feux verts : passage autorisé, trafic à sens unique.', true], ['Vert, vert, blanc : passage interdit.', false]],
      exam: [
        {
          prompt: 'À l’entrée du port, ces feux :',
          visual: port(['green', 'green', 'white']),
          statements: [
            ['autorisent le passage', true],
            ['annoncent un trafic à double sens', true],
            ['annoncent un trafic à sens unique', false],
            ['imposent d’attendre une instruction', false],
          ],
          explanation: 'Vert, vert, blanc : passage autorisé à double sens. 3 verts : sens unique.',
        },
      ],
    },
    {
      id: 'port-orders', name: 'Vert, blanc, vert', visual: port(['green', 'white', 'green']),
      intro: '**Vert, blanc, vert** : on ne passe **que sur instruction** (souvent par VHF auprès de la capitainerie).',
      questions: [{ prompt: 'Que signifient ces feux ?', visual: port(['green', 'white', 'green']), answer: PORT.orders, wrong: others(PORT.orders, PORT) },
        { prompt: 'Devant vert, blanc, vert à l’entrée du port, je…', answer: 'Demande l’autorisation, souvent par VHF', wrong: ['Entre librement, trafic à double sens', 'Attends que les feux passent au vert'] }],
      statements: [['Vert, blanc, vert : on attend l’autorisation de passer.', true], ['Vert, blanc, vert : trafic à double sens, on passe librement.', false]],
      exam: [
        {
          prompt: 'À l’entrée du port, ces feux :',
          visual: port(['green', 'white', 'green']),
          statements: [
            ['je n’entre que sur instruction, souvent demandée par VHF', true],
            ['j’entre librement, trafic à double sens', false],
            ['le port est fermé pour la journée', false],
            ['un danger grave impose de s’arrêter', false],
          ],
          explanation: 'Vert, blanc, vert : passage sur instruction, souvent demandée par VHF à la capitainerie.',
        },
      ],
    },
    {
      id: 'wind-warning', name: 'Avis de vent fort', visual: picto('wind', 'signaux'),
      intro: 'À la sortie de certains ports, un **feu blanc scintillant**, **de jour seulement**, annonce un **vent fort** : vent de **force 6 ou plus** observé ou prévu dans les prochaines heures. Éteint : pas d’avis.',
      questions: [
        { prompt: 'À la sortie du port, de jour, un feu blanc scintillant est allumé. Il annonce…', answer: 'Un vent de force 6 ou plus, observé ou prévu', wrong: ['Une entrée de port interdite', 'Un danger grave dans le chenal', 'Une forte marée, à fort coefficient'] },
        { prompt: 'Le feu d’avis de vent fort fonctionne…', answer: 'De jour seulement', wrong: ['De nuit seulement', 'Jour et nuit'] },
      ],
      statements: [['Le feu d’avis de vent fort est un feu blanc scintillant visible de jour.', true], ['Le feu d’avis de vent fort s’allume au-dessus de force 3.', false]],
      exam: [
        {
          prompt: 'De jour, un feu blanc scintillant s’allume à la sortie du port :',
          statements: [
            ['un vent de force 6 ou plus est observé ou prévu', true],
            ['ce feu s’allume aussi la nuit', false],
            ['l’entrée du port est interdite', false],
            ['un vent de force 3 est prévu', false],
          ],
          explanation: 'Feu d’avis de vent fort : blanc scintillant, de jour seulement, force 6 ou plus observée ou prévue.',
        },
      ],
    },
  ],
  lessons: [
    {
      id: 'sons-manoeuvre', title: 'Signaux de manœuvre', icon: { type: 'emoji', char: '📯' },
      cards: ['sound-starboard', 'sound-port', 'sound-astern', 'sound-doubt'], count: 10,
      tip: { emoji: '📯', title: 'Compte les sons brefs', text: '● = son bref (1 s environ)',
        rows: [
          { visual: quiet(S), label: '**1 bref** : je viens sur tribord' },
          { visual: quiet(S, S), label: '**2 brefs** : je viens sur bâbord' },
          { visual: quiet(S, S, S), label: '**3 brefs** : je bats en arrière' },
          { visual: quiet(S, S, S, S, S), label: '**5 brefs ou plus** : je doute' },
        ] },
    },
    {
      id: 'sons-chenal', title: 'Coudes et dépassements', icon: { type: 'emoji', char: '↪️' }, cards: ['sound-bend', 'sound-overtake'], count: 6,
    },
    {
      id: 'brume', title: 'Signaux de brume', icon: { type: 'emoji', char: '🌫️' },
      cards: ['fog-power', 'fog-stopped', 'fog-restricted', 'fog-anchor'], count: 10,
      tip: { emoji: '🌫️', title: 'Toutes les 2 minutes', text: '▬ = son prolongé (4 à 6 s)',
        rows: [
          { visual: quiet(L), label: '**Moteur qui avance**' },
          { visual: quiet(L, L), label: '**Moteur stoppé**' },
          { visual: quiet(L, S, S), label: '**Voilier, pêcheur, navire gêné**' },
          { visual: quiet('bell'), label: '**Mouillage** : cloche chaque minute' },
        ] },
    },
    {
      id: 'detresse', title: 'Signaux de détresse', icon: { type: 'emoji', char: '🆘' }, cards: ['distress-visual', 'distress-sound-radio'], count: 8,
    },
    {
      id: 'port-meteo', title: 'Entrée de port et vent fort', icon: { type: 'emoji', char: '🚦' },
      cards: ['port-emergency', 'port-closed', 'port-green', 'port-orders', 'wind-warning'], count: 10,
      tip: { emoji: '🚦', title: 'Rouge : on attend, vert : on passe', text: 'Un **feu jaune** à gauche : exception pour ceux qui naviguent hors du chenal.',
        rows: [
          { visual: port(['red', 'red', 'red'], { flashing: true }), label: '**À éclats** : danger grave' },
          { visual: port(['red', 'red', 'red']), label: '**Rouges** : interdit' },
          { visual: port(['green', 'green', 'green']), label: '**Verts** : sens unique' },
          { visual: port(['green', 'green', 'white']), label: '**Vert, vert, blanc** : double sens' },
          { visual: port(['green', 'white', 'green']), label: '**Vert, blanc, vert** : sur instruction' },
        ] },
    },
    {
      id: 'revision-signaux', title: 'Révision', icon: { type: 'emoji', char: '🧭' }, count: 12, review: true,
      cards: ['sound-starboard', 'sound-port', 'sound-astern', 'sound-doubt', 'sound-bend', 'sound-overtake', 'fog-power', 'fog-stopped', 'fog-restricted', 'fog-anchor', 'distress-visual', 'distress-sound-radio', 'port-emergency', 'port-closed', 'port-green', 'port-orders', 'wind-warning'],
    },
  ],
})
