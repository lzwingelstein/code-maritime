# Permis côtier — Règles de jeu (résumé pour le code)

## Vision
On apprend le code du permis côtier par séries courtes de questions, avec les mécaniques de Duolingo.
Les thèmes de l'examen deviennent des **unités** ; la première est le balisage, le plus visuel et le plus piégeux.

## Premier lancement
- Un seul écran, facultatif (« Passer ») : **« Quand passes-tu l’examen ? »** — « J’ai une date » (sélecteur de jour), « Dans le mois », « Je ne sais pas encore ». Une ligne donne le rythme conseillé en direct.
- Rythme : les leçons restantes réparties sur les jours avant l’examen, en gardant **10 jours de révisions** à la fin ; si l’examen est plus proche que ça, elles sont réparties sur les jours qui restent (« c’est serré »). « Dans le mois » = dans un mois jour pour jour.
- Montré seulement à qui n’a encore fini aucune leçon ; modifiable depuis les stats (« Examen : … · Modifier »).
- Une date connue s’affiche en haut à droite de l’accueil (« Examen dans 30 jours ») et la jauge dit le rythme (« environ 3 par jour, puis 10 jours de révisions »).

## Accueil
- En haut, une seule action : la jauge **« Prêt pour l’examen »** (pourcentage, leçons restantes et date de fin estimée ; touche → stats), puis **un seul gros bouton**, choisi par l’appli : « Continuer ma révision » (nom de la leçon dessous), « Retravailler mes points faibles » (dès 5 points faibles), puis, le parcours fini, « Passer un examen blanc » tant que le dernier n’est pas réussi. La raison tient en une ligne ; pas d’alternative en lien.
- **Partie du jour** : tant que les leçons du jour ne sont pas faites (le rythme calculé pour la date d’examen, sinon 2 par jour), l’accueil n’affiche que ce bouton et une carte « Aujourd’hui : 1 / 2 leçons » : on suit le parcours adapté à sa progression. Une fois la partie du jour faite (« ✓ Partie du jour faite »), ou le parcours fini, le parcours complet et l’examen blanc réapparaissent. L’examen blanc reste aussi accessible depuis les stats.
- Dessous, **« Ton parcours »** en sommaire : une carte par unité (rond d’état ✓ / numéro / cadenas, titre, barre « 2 / 6 »). Seule l’unité de la prochaine leçon est ouverte au départ ; un toucher ouvre ou ferme les autres. Une unité ouverte liste ses leçons, une par ligne, avec leur état écrit (« ✓ Faite », « ↻ À revoir · erreurs récentes », « Prochaine leçon » avec un bouton « Commencer », « Verrouillée »). Puis l’examen blanc sur une ligne.
- Ni XP ni objectif du jour à l’écran : ils encombraient sans aider à se préparer (l’XP reste compté dans les données).

## Parcours
- Une unité = une suite de **leçons** débloquées dans l'ordre (la précédente finie une fois). Une leçon déjà faite reste ouverte, même si une leçon est ajoutée avant elle.
- **Préparation à l’examen** (en-tête, stats, fin de leçon) : moyenne du parcours fait et des fiches maîtrisées (niveau 3 = sue) ; date de fin du parcours estimée à ton rythme (nouvelles leçons par jour sur 14 jours, au moins 3 jours comptés ; 2 par jour tant qu'il n'est pas connu). La flamme (série de jours) n’est plus affichée.
- Une leçon finie affiche ✓ ; elle reste rejouable. Au plus 2 leçons avec des erreurs récentes sont marquées « À revoir ».
- La dernière leçon de l'unité est une **révision** : elle mélange toutes les marques et insiste sur les plus faibles.

### Pour commencer · Les bases du bord (hors examen)
Le vocabulaire que les questions utilisent sans l'expliquer. Ce n'est pas un point du programme : l'unité ouvre le parcours mais l'examen blanc n'y puise pas. Schéma d'un bateau vu de dessus (ou de profil), la partie demandée marquée « ? ».
1. Se repérer à bord : avant (proue) et arrière (poupe), bâbord et tribord, travers (et « plus de 22,5° sur l'arrière du travers »)
2. La coque et le vent : ligne de flottaison et tirant d'eau ; amures, au vent, sous le vent
3. Révision

### Unité 1 · Le balisage (région A)
1. Marques latérales (bâbord, tribord)
2. Voyants cardinaux (le voyant seul)
3. Couleurs et passage (bouée entière, côté des eaux saines)
4. Feux cardinaux (rythmes de nuit)
5. Autres marques (danger isolé, eaux saines, marque spéciale)
6. Révision

### Unité 2 · Feux et marques des navires
1. Navire à moteur (moins et plus de 50 m) : secteurs des feux, « sous quel angle je le vois »
2. Le voilier (pas de feu de tête de mât)
3. Pêche et bateau pilote (vert sur blanc, rouge sur blanc, blanc sur rouge)
4. Mouillage et navires gênés (un blanc, deux rouges, rouge-blanc-rouge, trois rouges)
5. Marques de jour (boule, deux boules, boule-losange-boule, cylindre, cônes, voilier au moteur)
6. Révision

De nuit, on ne voit que les feux visibles sous cet angle (tête de mât vers l'avant, rouge à bâbord, vert à tribord,
poupe vers l'arrière, les autres sur tout l'horizon). Jamais de question d'identification vue de l'arrière :
presque tous les navires n'y montrent qu'un feu blanc. Deux navires aux mêmes marques de jour (chalutier et autre
pêcheur) ne sont jamais proposés ensemble.

### Unité · L’alphabet radio (après VHF et sauvetage)
Une **fiche par lettre** (26), pour que la répétition espacée suive chaque lettre. Trois formes de question :
lettre → mot (grande tuile, 4 mots qui commencent **tous** par cette lettre : « P » → Papa, Pierre, Peter, Paris),
le vrai mot (« Lequel fait partie de l’alphabet radio ? » : 4 mots aux initiales différentes, un seul est le bon),
épeler (« Épelle KAYAK » : on touche les mots dans l’ordre pour remplir une case par lettre, « Effacer » pour corriger ;
les tuiles en trop sont de faux mots pour les lettres du mot, par exemple King à côté de Kilo).
Les faux mots (`DECOYS`) viennent de l’ancien alphabet français (Anatole, Berthe…), de l’alphabet anglais des années 1940
(Able, Baker…) ou de prénoms et lieux : on ne trouve jamais la réponse à sa seule initiale. L’ancienne forme
« mot → lettre » est retirée : la lettre était l’initiale du mot affiché.
1. De A à I · 2. De J à R · 3. De S à Z · 4. Épeler un nom · 5. Révision
Hors examen blanc : à parts égales, une unité de 26 lettres pèserait 4 questions sur 40. La leçon VHF « Alphabet et anglais » devient « Anglais de base ».
L’ancienne fiche « alphabet » (une seule pour tout l’alphabet) est migrée au chargement : son niveau sert de départ à chaque lettre pas encore vue.

Les unités se suivent : la première leçon d'une unité s'ouvre quand la dernière de la précédente est faite.

## Une leçon
- Une **astuce** d'ouverture (moyen mnémotechnique), puis pour chaque marque jamais vue une carte
  **« Nouvelle marque »** suivie d'une première question facile, puis un mélange (8 à 12 questions).
- Formes de question (balisage) : reconnaître (bouée → nom), retrouver (nom → bouée), naviguer (de quel côté passer),
  de nuit (feu animé → marque), comprendre (signification → bouée), vrai ou faux, et **comme à l’examen**.
- **Comme à l’examen** : quatre affirmations écrites à la main, **1 ou 2 justes**, à cocher toutes (« 1 ou 2 bonnes réponses :
  coche-les toutes »). Juste seulement si toutes les bonnes sont cochées et aucune autre : une réponse incomplète est une faute,
  comme à l’examen. Le verdict marque chaque réponse « ✓ Juste », « ✗ Erreur » ou « Oubliée » (bordure pointillée).
  Progression : une leçon commence par les formes de découverte, puis **finit par 2 ou 3 questions comme à l’examen**
  sur ce qu’elle vient d’apprendre (une question n’apparaît qu’à partir de sa leçon) ; la révision de l’unité en pose
  davantage (environ un tiers des tirages), et l’entraînement et l’examen blanc en profitent puisqu’ils tirent de la révision.
  **Toutes les unités du programme** en ont (120 questions, au moins une par fiche ; ni les bases du bord ni l’alphabet,
  hors examen). Environ la moitié n’a **qu’une** bonne réponse, pour qu’on ne prenne pas l’habitude d’en cocher deux,
  et la bonne réponse n’est pas plus souvent la plus longue.
- On choisit puis **« Vérifier »** ; le verdict s'affiche dans une bannière en bas (✓/✗ et texte), puis « Continuer ».
  Pas de passage automatique.
- **Pas de cœurs** : une question ratée revient à la fin sous une autre forme (nouveaux choix), marquée
  « ↻ Tu l'avais ratée », **jusqu'à ce qu'elle soit réussie**. La série ne se termine que quand tout est bon ;
  l'en-tête affiche le nombre de questions ratées encore à refaire. La barre de progression ne recule jamais.

## Fiches
- Chaque fiche montre son **niveau de maîtrise** : 3 points (un par niveau, plein au 3ᵉ) et un mot : « Nouvelle », « En cours », « ✓ Sue » (niveau 3), « ! À revoir » (niveau 0 ou 1 et à revoir).
- Filtres « Toutes », « À revoir (n) », « Sues (n) » ; chaque unité indique « x sues sur y ».

## Progression
- **XP** (compté, plus affiché) : 10 par leçon, +5 sans aucune erreur, +1 par série de 3 bonnes réponses (5 au plus).
- **Objectif du jour** (30 XP) et **série** : comptés dans les données, plus affichés.
- **Répétition espacée** (comme BirdGuessr) : bonne réponse → la marque monte d'un niveau et revient après
  1 jour, 3 jours, 1 semaine puis 3 semaines ; erreur → elle redescend et redevient à revoir. Sert aux révisions.
- Tout est gardé dans le navigateur (pas de compte dans le prototype).

## Entraînement
- Série de **15 questions** qui **mélange toutes les unités**, uniquement sur les fiches **déjà vues**.
- Tirage pondéré par la maîtrise (répétition espacée), **au carré** : les fiches ratées récemment ou à revoir
  reviennent bien plus souvent que les fiches sues. Jamais deux fois la même fiche d'affilée.
- Comme une leçon : pas de cœurs, les erreurs reviennent jusqu'à être réussies ; XP et série du jour comptés.
- Entraînement **par thème** depuis les stats (une seule unité, dès 2 fiches vues).
- Ouvert dès 4 fiches vues ; l'accueil affiche le nombre de « points à retravailler »
  (fiches au niveau 0 ou 1 et à revoir).

## Examen blanc
- Au format officiel : **40 questions**, **5 erreurs au plus**, environ **30 minutes** (chrono affiché, pas bloquant).
- Questions tirées **à parts égales de toutes les unités** (leur leçon de révision), jamais deux fois la même.
- Pas de cœurs ni de question qui revient : chaque erreur compte. On garde la correction après chaque réponse pour apprendre.
- Résultat : « Reçu » ou « Pas encore », score, erreurs, temps (20 XP comptés si reçu, 10 sinon, non affichés). Les 10 derniers résultats sont gardés ; l'accueil affiche le meilleur et le dernier.
- Accessible depuis les stats, et sous le parcours une fois la partie du jour faite.

## Pistes
- Unités suivantes (issues GitHub) : règles de barre et de route, signaux sonores et de détresse, VHF,
  sécurité et armement, météo.
