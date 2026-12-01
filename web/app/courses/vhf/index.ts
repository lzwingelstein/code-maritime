/**
 * VHF, GMDSS basics and rescue organisation. Sources: ANFR / ministère de la Mer leaflet « La VHF » (2021),
 * CROSS Gris-Nez, ministère de la Mer (196). See docs/VERIFICATION.md.
 */
import { quizCourse } from '../quiz'
import { picto } from '../pictos'

const e = (char: string) => ({ type: 'emoji' as const, char })

const PRIORITY = { mayday: 'MAYDAY (détresse)', panpan: 'PAN PAN (urgence)', securite: 'SÉCURITÉ (sécurité)' }

export const vhf = quizCourse({
  id: 'vhf',
  unit: 'Permis côtier',
  title: 'VHF et sauvetage',
  badge: 'À retenir',
  heading: 'VHF',
  cards: [
    {
      id: 'ch16', name: 'Le canal 16', visual: picto('radio', 'vhf'),
      intro: 'Le **canal 16** est le canal d’**appel**, de **détresse**, d’**urgence** et de **sécurité** : tout le monde l’écoute, les CROSS aussi. On y fait des appels **courts**, puis on **dégage** sur un canal de travail.',
      questions: [
        { prompt: 'Quel canal VHF est celui de la détresse et de l’appel ?', answer: '16', wrong: ['9', '70', '72'] },
        { prompt: 'Après avoir appelé un ami sur le 16, je…', answer: 'Lui propose de passer sur un canal de travail', wrong: ['Continue la conversation sur le 16, en restant bref', 'Lui propose de passer sur le canal 70'] },
      ],
      statements: [
        ['Le canal 16 doit être réservé aux appels et à la sécurité.', true],
        ['On peut discuter longuement sur le canal 16 s’il n’y a pas de détresse.', false],
      ],
      exam: [
        {
          prompt: 'Le canal 16 :',
          statements: [
            ['sert aux appels et à la détresse', true],
            ['est veillé en permanence par les CROSS', true],
            ['sert aux longues conversations entre amis', false],
            ['est réservé aux capitaineries des ports', false],
          ],
          explanation: 'Canal 16 : appel, détresse, urgence et sécurité ; tout le monde l’écoute, les CROSS aussi.',
        },
        {
          prompt: 'J’appelle un ami sur le canal 16 pour discuter :',
          statements: [
            ['je lui propose de passer sur un canal de travail', true],
            ['nous restons sur le 16, il n’y a pas de détresse', false],
            ['nous passons sur le canal 70 pour parler', false],
            ['nous passons sur le 9, le canal des plaisanciers', false],
          ],
          explanation: 'Sur le 16, appels courts ; on dégage sur un canal de travail (6, 8, 72, 77). Le 70 est réservé à l’ASN.',
        },
      ],
    },
    {
      id: 'ch-work', name: 'Canaux de travail', visual: picto('swap', 'vhf'),
      intro: 'Les canaux **6, 8, 72 et 77** servent aux échanges **de navire à navire**. Le canal **9** est le plus utilisé par les **capitaineries** des ports de plaisance.',
      questions: [
        { prompt: 'Lequel de ces canaux sert aux échanges entre navires ?', answer: '72', wrong: ['16', '70', '9'] },
        { prompt: 'Pour joindre la capitainerie d’un port de plaisance, on utilise le plus souvent le canal…', answer: '9', wrong: ['16', '70', '77'] },
        { prompt: 'Quelle liste contient uniquement des canaux navire à navire ?', answer: '6, 8, 72, 77', wrong: ['9, 16, 70, 72', '6, 16, 70, 77', '8, 9, 12, 16'] },
      ],
      statements: [
        ['Les canaux 6, 8, 72 et 77 sont des canaux navire à navire.', true],
        ['Le canal 70 sert aux conversations entre plaisanciers.', false],
      ],
      exam: [
        {
          prompt: 'Pour joindre la capitainerie d’un port de plaisance :',
          statements: [
            ['j’appelle le plus souvent sur le canal 9', true],
            ['j’appelle sur le canal 70, celui des ports', false],
            ['j’appelle sur le 72, réservé aux capitaineries', false],
            ['j’envoie une alerte ASN', false],
          ],
          explanation: 'Capitaineries : le plus souvent le 9. Le 72 sert entre navires, le 70 à l’ASN.',
        },
      ],
    },
    {
      id: 'licence-vhf', name: 'Qui peut utiliser une VHF ?', visual: picto('idcard', 'vhf'),
      intro: 'Dans les **eaux territoriales françaises**, le **permis plaisance** suffit pour utiliser **toute VHF** (fixe, portable, avec ou sans ASN). Une **portable sans ASN de 6 W au plus** ne demande aucune qualification. **Hors des eaux françaises**, il faut le **CRR** (certificat restreint de radiotéléphoniste).',
      questions: [
        { prompt: 'Avec mon permis côtier, puis-je utiliser une VHF fixe dans les eaux françaises ?', answer: 'Oui, le permis suffit', wrong: ['Non, il faut le CRR', 'Non, il faut le permis hauturier', 'Non, sauf en cas de détresse'] },
        { prompt: 'Hors des eaux territoriales françaises, pour utiliser une VHF, il faut…', answer: 'Le CRR', wrong: ['Le permis côtier suffit', 'Une simple déclaration au port'] },
      ],
      statements: [
        ['Le permis plaisance permet d’utiliser une VHF dans les eaux territoriales françaises.', true],
        ['Le permis côtier remplace le CRR dans les eaux internationales.', false],
      ],
      exam: [
        {
          prompt: 'J’ai le permis côtier et une VHF fixe à bord :',
          statements: [
            ['je peux l’utiliser dans les eaux françaises', true],
            ['hors des eaux françaises, il me faut le CRR', true],
            ['il me faut aussi le CRR, même dans les eaux françaises', false],
            ['seule une VHF portable de 6 W m’est permise', false],
          ],
          explanation: 'Dans les eaux françaises, le permis suffit pour toute VHF ; au-delà, il faut le CRR.',
        },
      ],
    },
    {
      id: 'asn', name: 'ASN, canal 70 et MMSI', visual: picto('sos', 'vhf'),
      intro: 'L’**ASN** (appel sélectif numérique) envoie une alerte automatique sur le **canal 70** avec le bouton **DISTRESS** : il transmet l’**identité** du bateau (son **MMSI**, **9 chiffres**, qui commence par **226, 227 ou 228** en France) et sa **position** si la VHF est reliée au GPS. On confirme ensuite en phonie sur le **16**.',
      questions: [
        { prompt: 'Sur quel canal passe l’alerte numérique ASN ?', answer: '70', wrong: ['16', '9', '6'] },
        { prompt: 'Combien de chiffres compte un numéro MMSI ?', answer: '9', wrong: ['6', '10', '12'] },
        { prompt: 'Après une alerte ASN de détresse, je…', answer: 'Donne mon message MAYDAY en phonie sur le 16', wrong: ['Éteins la VHF pour économiser la batterie', 'Attends en silence que le CROSS rappelle', 'Donne mon message MAYDAY sur le 70'] },
      ],
      statements: [
        ['Le MMSI identifie le bateau lors d’une alerte ASN.', true],
        ['On parle sur le canal 70 pour donner son message de détresse.', false],
      ],
      exam: [
        {
          prompt: 'J’appuie sur le bouton DISTRESS de ma VHF ASN :',
          statements: [
            ['l’alerte part sur le canal 70', true],
            ['elle transmet mon MMSI', true],
            ['je donne ensuite mon message sur le 70', false],
            ['elle envoie ma position même sans GPS relié', false],
          ],
          explanation: 'L’alerte ASN part sur le 70 avec le MMSI (et la position si la VHF est reliée au GPS) ; le message MAYDAY se dit ensuite sur le 16.',
        },
        {
          prompt: 'Mon numéro MMSI :',
          statements: [
            ['compte 9 chiffres et identifie mon bateau', true],
            ['compte 6 chiffres, comme un code postal', false],
            ['commence par 33, comme le téléphone', false],
            ['change à chaque sortie en mer', false],
          ],
          explanation: 'MMSI : 9 chiffres, commençant par 226, 227 ou 228 en France ; il identifie le bateau.',
        },
      ],
    },
    {
      id: 'cross', name: 'Le sauvetage en mer', visual: picto('helicopter', 'vhf'),
      intro: 'Les **CROSS** (centres régionaux opérationnels de surveillance et de sauvetage) coordonnent le sauvetage en mer et veillent le **canal 16**. On les joint par **VHF 16** en mer (en priorité) ou au **196** par téléphone. Les bénévoles de la **SNSM** font une grande partie des interventions.',
      questions: [
        { prompt: 'Qui coordonne les opérations de sauvetage en mer en France ?', answer: 'Le CROSS', wrong: ['La capitainerie', 'Météo-France', 'Le club nautique'] },
        { prompt: 'En mer, le moyen prioritaire pour alerter le CROSS est…', answer: 'La VHF canal 16', wrong: ['Un SMS', 'Le téléphone fixe du port', 'Les réseaux sociaux'] },
      ],
      statements: [
        ['Le 196 permet de joindre le CROSS par téléphone.', true],
        ['La SNSM est un service payant de remorquage.', false],
      ],
      exam: [
        {
          prompt: 'Le CROSS :',
          statements: [
            ['coordonne le sauvetage en mer', true],
            ['se joint au 196 par téléphone', true],
            ['est un service payant de remorquage', false],
            ['n’écoute que le canal 9 des ports', false],
          ],
          explanation: 'Les CROSS coordonnent le sauvetage, veillent le 16 et se joignent au 196. La SNSM fait beaucoup d’interventions.',
        },
      ],
    },
    {
      id: 'mayday', name: 'MAYDAY : détresse', visual: picto('sos', 'vhf'),
      intro: '**MAYDAY** = **détresse** : **danger grave et imminent**, une **aide immédiate** est demandée. Sur le 16 : « **MAYDAY MAYDAY MAYDAY**, ici [nom du bateau ×3, MMSI] », puis **position**, **nature de la détresse**, **aide demandée**, **nombre de personnes**, autres informations, « **à vous** ».',
      questions: [
        { prompt: 'Mon bateau coule et nous devons l’abandonner. Je lance…', answer: PRIORITY.mayday, wrong: [PRIORITY.panpan, PRIORITY.securite] },
        { prompt: 'Après « MAYDAY, ici [nom du bateau] », quelle information donner en premier ?', answer: 'Ma position', wrong: ['La couleur de ma coque', 'Le nom de mon port d’attache', 'L’heure de mon départ'] },
        { prompt: 'Lequel de ces messages passe en priorité sur tous les autres ?', answer: PRIORITY.mayday, wrong: [PRIORITY.panpan, PRIORITY.securite] },
      ],
      statements: [
        ['Un message MAYDAY passe avant tous les autres.', true],
        ['On lance un MAYDAY pour une simple panne de moteur par beau temps près du port.', false],
      ],
      exam: [
        {
          prompt: 'Mon bateau prend l’eau et coule, nous allons l’abandonner :',
          statements: [
            ['je lance un MAYDAY sur le 16', true],
            ['après mon identité, je donne ma position', true],
            ['je lance un PAN PAN, personne n’est encore à l’eau', false],
            ['j’attends d’être à l’eau pour appeler', false],
          ],
          explanation: 'Danger grave et imminent : MAYDAY. Après « ici [nom du bateau] », la position vient en premier.',
        },
        {
          prompt: 'Je lance un MAYDAY pour :',
          statements: [
            ['un danger grave et imminent qui demande une aide immédiate', true],
            ['une simple panne près du port, par beau temps', false],
            ['signaler un conteneur à la dérive', false],
            ['demander la météo du lendemain', false],
          ],
          explanation: 'MAYDAY : danger grave et imminent, aide immédiate. Un conteneur à la dérive, c’est SÉCURITÉ.',
        },
      ],
    },
    {
      id: 'panpan', name: 'PAN PAN : urgence', visual: picto('alert', 'vhf'),
      intro: '**PAN PAN** = **urgence** : un problème sérieux pour le bateau ou une personne, **sans danger immédiat pour la vie** (panne moteur qui dérive vers des cailloux loin, blessé léger…). Même structure que le MAYDAY : « PAN PAN ×3, à tous ×3, ici… », position, problème, aide demandée.',
      questions: [
        { prompt: 'Panne de moteur, je dérive lentement au large, personne n’est en danger immédiat. Je lance…', answer: PRIORITY.panpan, wrong: [PRIORITY.mayday, PRIORITY.securite] },
        { prompt: 'Un équipier s’est blessé, sans danger vital, et il faut un avis médical. Je lance…', answer: PRIORITY.panpan, wrong: [PRIORITY.mayday, PRIORITY.securite] },
      ],
      statements: [
        ['PAN PAN signale une urgence sans danger immédiat pour la vie.', true],
        ['PAN PAN passe avant MAYDAY.', false],
      ],
      exam: [
        {
          prompt: 'Panne de moteur au large : je dérive lentement, personne n’est en danger.',
          statements: [
            ['Je lance un PAN PAN.', true],
            ['Je lance un MAYDAY.', false],
            ['Je lance un SÉCURITÉ.', false],
            ['Je n’ai rien à signaler à la radio.', false],
          ],
          explanation: 'Problème sérieux sans danger immédiat pour la vie : PAN PAN, l’urgence.',
        },
      ],
    },
    {
      id: 'securite', name: 'SÉCURITÉ : information', visual: picto('megaphone', 'vhf'),
      intro: '**SÉCURITÉ** annonce une **information pour la sécurité de la navigation** ou la **météo** : conteneur à la dérive, bouée cardinale manquante, avis de coup de vent…',
      questions: [
        { prompt: 'Je vois un conteneur flottant entre deux eaux. Je lance…', answer: PRIORITY.securite, wrong: [PRIORITY.mayday, PRIORITY.panpan] },
        { prompt: 'Une marque cardinale a disparu. Quel message ?', answer: PRIORITY.securite, wrong: [PRIORITY.mayday, PRIORITY.panpan] },
      ],
      statements: [
        ['Un bulletin d’avis de coup de vent est annoncé par « SÉCURITÉ ».', true],
        ['« SÉCURITÉ » sert à demander un remorquage urgent.', false],
      ],
      exam: [
        {
          prompt: 'Je constate qu’une bouée cardinale a disparu :',
          statements: [
            ['je lance un message SÉCURITÉ', true],
            ['c’est une information pour les autres navigateurs', true],
            ['je lance un MAYDAY, c’est un danger pour tous', false],
            ['je lance un PAN PAN, c’est une urgence', false],
          ],
          explanation: 'SÉCURITÉ : information pour la sécurité de la navigation ou la météo.',
        },
      ],
    },
    {
      id: 'english', name: 'Anglais de base', visual: picto('english', 'vhf'),
      intro: 'Quelques mots à connaître : **Over** = « à vous » (j’attends la réponse), **Out** = « terminé », **Say again** = « répétez », **Roger** = « reçu », **Mayday relay** = relais d’un message de détresse.',
      questions: [
        { prompt: 'À la VHF, « Over » signifie…', answer: 'À vous, j’attends votre réponse', wrong: ['Terminé, je coupe la communication', 'Répétez votre dernier message', 'Reçu, j’ai bien compris'] },
        { prompt: 'Je n’ai pas compris le message. Je dis…', answer: 'Say again', wrong: ['Roger', 'Stand by', 'Over and out'] },
        { prompt: '« Out » signifie…', answer: 'Terminé, fin de la communication', wrong: ['À vous, j’attends votre réponse', 'Reçu, message bien compris', 'Attendez, je reviens vers vous'] },
      ],
      statements: [
        ['« Roger » signifie « reçu ».', true],
        ['« Over » signifie que la communication est terminée.', false],
      ],
      exam: [
        {
          prompt: 'À la VHF, j’ai fini de parler et j’attends la réponse. Je dis :',
          statements: [
            ['« Over »', true],
            ['« Out »', false],
            ['« Say again »', false],
            ['« Roger »', false],
          ],
          explanation: 'Over : à vous. Out : terminé. Say again : répétez. Roger : reçu.',
        },
      ],
    },
  ],
  lessons: [
    {
      id: 'canaux', title: 'Les canaux', icon: e('📻'), cards: ['ch16', 'ch-work', 'licence-vhf'], count: 8,
      tip: { emoji: '📻', title: '16 pour appeler, 6-8-72-77 pour parler', text: 'On appelle sur le **16**, on parle sur **6, 8, 72 ou 77**, la capitainerie est souvent sur le **9**, l’ASN passe par le **70**.' },
    },
    { id: 'asn-cross', title: 'ASN et sauvetage', icon: e('🚁'), cards: ['asn', 'cross'], count: 8 },
    {
      id: 'messages', title: 'MAYDAY, PAN PAN, SÉCURITÉ', icon: e('🆘'), cards: ['mayday', 'panpan', 'securite'], count: 10,
      tip: { emoji: '🆘', title: 'Trois niveaux', text: '**MAYDAY** : vie en danger, aide immédiate. **PAN PAN** : urgence sans danger immédiat pour la vie. **SÉCURITÉ** : information pour les autres navigateurs.' },
    },
    { id: 'alphabet-anglais', title: 'Anglais de base', icon: e('🔤'), cards: ['english'], count: 8 },
    {
      id: 'revision-vhf', title: 'Révision', icon: e('🧭'), count: 12, review: true,
      cards: ['ch16', 'ch-work', 'licence-vhf', 'asn', 'cross', 'mayday', 'panpan', 'securite', 'english'],
    },
  ],
})
