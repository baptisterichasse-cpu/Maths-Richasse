// Thème « Parallélogramme, milieu et parallélisme » (Géométrie, n°5) : prérequis du chapitre 4 de Seconde (Vecteurs)
// 30 exercices : 1-10 bases, 11-20 intermédiaire, 21-30 expert. Demandé par le professeur le 16/12/2026.
const D = '09 - Géométrie';
const NB = 'Répondre par un nombre, sans unité.';
const DEG = 'Donner la mesure demandée, en degrés (sans unité).';
const N = (t, r, c, consigne) => ({ t, r, type: 'nombre', consigne: consigne || NB, c });
// Q(énoncé, [bonne réponse, autre, autre], position de la bonne réponse 0/1/2, correction)
const Q = (t, opts, pos, c) => {
  const o = opts.slice(1); o.splice(pos, 0, opts[0]);
  return { t: t + ' [[choix:' + o.map((x, i) => 'ABC'[i] + ') ' + x).join('|') + ']]', r: 'ABC'[pos], type: 'choix', consigne: 'Choisir la bonne réponse.', c };
};
const a = (x) => '$\\widehat{' + x + '}$';
const d = (n) => '$' + n + '^\\circ$';
const PARA = 'Dans un parallélogramme, ';
const MIL = 'Dans un triangle, le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.';

module.exports = [
  {
    dossier: D, ordre: 5, titre: 'Parallélogramme, milieu et parallélisme', libre: true,
    exercices: [
      // ---------- Bases (1-10)
      N('$ABCD$ est un parallélogramme et $AB = 7$ cm. Combien mesure $CD$ (en cm) ?', '7',
        PARA + 'les côtés opposés ont la même longueur : $CD = AB = 7$ cm.'),
      N('$ABCD$ est un parallélogramme et $BC = 4{,}5$ cm. Combien mesure $AD$ (en cm) ?', '4,5',
        PARA + 'les côtés opposés ont la même longueur : $AD = BC = 4{,}5$ cm.'),
      N('$ABCD$ est un parallélogramme de centre $O$ et $AC = 12$ cm. Combien mesure $AO$ (en cm) ?', '6',
        PARA + 'les diagonales se coupent en leur milieu : $O$ est le milieu de $[AC]$, donc $AO = 12 \\div 2 = 6$ cm.'),
      N('$ABCD$ est un parallélogramme de centre $O$ et $OB = 3{,}5$ cm. Combien mesure $BD$ (en cm) ?', '7',
        PARA + 'les diagonales se coupent en leur milieu : $O$ est le milieu de $[BD]$, donc $BD = 2 \\times 3{,}5 = 7$ cm.'),
      N(`$ABCD$ est un parallélogramme et ${a('ABC')} $= 70^\\circ$. Combien mesure ${a('ADC')} ?`, '70',
        PARA + `les angles opposés ont la même mesure : ${a('ADC')} $=$ ${a('ABC')} $= 70^\\circ$.`, DEG),
      Q('$ABCD$ est un parallélogramme. Que peut-on dire des droites $(AB)$ et $(CD)$ ?',
        ['Elles sont parallèles.', 'Elles sont perpendiculaires.', 'Elles se coupent en $A$.'], 0,
        PARA + 'les côtés opposés sont parallèles : $(AB) \\parallel (CD)$.'),
      Q('Deux droites parallèles à une même troisième droite sont :',
        ['parallèles entre elles.', 'perpendiculaires entre elles.', 'forcément sécantes.'], 1,
        'Si deux droites sont parallèles à une même droite, alors elles sont parallèles entre elles.'),
      N('Sur une droite graduée, $A$ a pour abscisse $2$ et $B$ a pour abscisse $10$. Quelle est l’abscisse du milieu de $[AB]$ ?', '6',
        'Le milieu est à égale distance de $A$ et de $B$ : $(2 + 10) \\div 2 = 12 \\div 2 = 6$.'),
      N('$I$ est le milieu de $[AB]$ et $AB = 9$ cm. Combien mesure $AI$ (en cm) ?', '4,5',
        'Le milieu partage le segment en deux segments de même longueur : $AI = 9 \\div 2 = 4{,}5$ cm.'),
      Q('$A\'$ est le symétrique du point $A$ par rapport au point $I$. Alors :',
        ['$I$ est le milieu de $[AA\']$.', '$A$ est le milieu de $[IA\']$.', '$A\'$ est le milieu de $[AI]$.'], 2,
        'Par définition de la symétrie centrale, le centre $I$ est le milieu du segment qui joint un point à son symétrique.'),

      // ---------- Intermédiaire (11-20)
      N(`$ABCD$ est un parallélogramme et ${a('DAB')} $= 65^\\circ$. Combien mesure ${a('ABC')} ?`, '115',
        PARA + `deux angles consécutifs ont pour somme $180^\\circ$ (les angles opposés sont égaux et la somme des quatre angles vaut $360^\\circ$). ${a('ABC')} $= 180 - 65 = 115^\\circ$.`, DEG),
      N('$ABCD$ est un parallélogramme de périmètre $30$ cm et $AB = 9$ cm. Combien mesure $BC$ (en cm) ?', '6',
        'Les côtés opposés ont la même longueur, donc le périmètre vaut $2 \\times (AB + BC)$. $AB + BC = 30 \\div 2 = 15$, donc $BC = 15 - 9 = 6$ cm.'),
      Q('$ABCD$ est un quadrilatère dont les diagonales $[AC]$ et $[BD]$ ont le même milieu. Alors :',
        ['$ABCD$ est un parallélogramme.', '$ABCD$ est forcément un rectangle.', 'On ne peut rien dire.'], 1,
        'Un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme. Rien ne dit que ses angles sont droits.'),
      Q('$ABCD$ est un quadrilatère non croisé avec $(AB) \\parallel (CD)$ et $AB = CD$. Alors $ABCD$ est :',
        ['un parallélogramme.', 'un losange.', 'un trapèze qui n’est pas un parallélogramme.'], 0,
        'Un quadrilatère non croisé qui a deux côtés opposés parallèles et de même longueur est un parallélogramme.'),
      Q('Un parallélogramme a des diagonales de même longueur. C’est :',
        ['un rectangle.', 'un losange.', 'un parallélogramme quelconque.'], 2,
        'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.'),
      Q('Un parallélogramme a des diagonales perpendiculaires. C’est :',
        ['un losange.', 'un rectangle.', 'un parallélogramme quelconque.'], 1,
        'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.'),
      N('Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$. $BC = 11$ cm. Combien mesure $IJ$ (en cm) ?', '5,5',
        MIL + ' $IJ = 11 \\div 2 = 5{,}5$ cm.'),
      N('Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$. $IJ = 4{,}2$ cm. Combien mesure $BC$ (en cm) ?', '8,4',
        MIL + ' Donc $BC = 2 \\times IJ = 2 \\times 4{,}2 = 8{,}4$ cm.'),
      Q('Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$. Que peut-on dire des droites $(IJ)$ et $(BC)$ ?',
        ['Elles sont parallèles.', 'Elles sont perpendiculaires.', 'Elles se coupent en $B$.'], 2,
        MIL),
      N('Sur une droite graduée, $A$ a pour abscisse $-3$ et le milieu $I$ de $[AB]$ a pour abscisse $2$. Quelle est l’abscisse de $B$ ?', '7',
        '$I$ est le milieu de $[AB]$, donc $IB = AI$. De $-3$ à $2$, on avance de $5$ ; on avance encore de $5$ à partir de $2$ : $2 + 5 = 7$.'),

      // ---------- Expert (21-30)
      Q('Les droites $(d_1)$ et $(d_2)$ sont toutes les deux perpendiculaires à la droite $(d)$. Alors $(d_1)$ et $(d_2)$ sont :',
        ['parallèles.', 'perpendiculaires.', 'sécantes.'], 1,
        'Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles.'),
      Q('On sait que $(d_1) \\parallel (d_2)$ et $(d_3) \\perp (d_1)$. Alors :',
        ['$(d_3) \\perp (d_2)$', '$(d_3) \\parallel (d_2)$', 'On ne peut rien dire.'], 0,
        'Si deux droites sont parallèles, toute droite perpendiculaire à l’une est perpendiculaire à l’autre.'),
      N('Dans un triangle $ABC$, $I$ est le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$. $AC = 13$ cm. Combien mesure $AJ$ (en cm) ?', '6,5',
        'Dans un triangle, la droite qui passe par le milieu d’un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu. $J$ est donc le milieu de $[AC]$ : $AJ = 13 \\div 2 = 6{,}5$ cm.'),
      N('$ABCD$ est un parallélogramme de centre $O$, avec $AC = 10$ cm, $BD = 6$ cm et $AB = 4$ cm. Quel est le périmètre du triangle $AOB$ (en cm) ?', '12',
        'Les diagonales se coupent en leur milieu : $AO = 10 \\div 2 = 5$ cm et $OB = 6 \\div 2 = 3$ cm. Périmètre : $5 + 3 + 4 = 12$ cm.'),
      N(`$ABCD$ est un parallélogramme et ${a('ABC')} mesure le triple de ${a('BAD')}. Combien mesure ${a('BAD')} ?`, '45',
        `Deux angles consécutifs d’un parallélogramme ont pour somme $180^\\circ$. Si ${a('BAD')} $= x$, alors $x + 3x = 180$, soit $4x = 180$ et $x = 45^\\circ$.`, DEG),
      N('Dans un triangle $ABC$, $AB = 8$ cm, $BC = 10$ cm et $AC = 6$ cm. $I$, $J$ et $K$ sont les milieux de $[BC]$, $[CA]$ et $[AB]$. Quel est le périmètre du triangle $IJK$ (en cm) ?', '12',
        'Chaque côté du triangle $IJK$ joint les milieux de deux côtés de $ABC$ : il mesure la moitié du troisième côté. $JK = 10 \\div 2 = 5$, $IK = 6 \\div 2 = 3$, $IJ = 8 \\div 2 = 4$. Périmètre : $5 + 3 + 4 = 12$ cm.'),
      Q('$ABCD$ est un parallélogramme, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[DC]$. Le quadrilatère $AIJD$ est :',
        ['un parallélogramme.', 'un quadrilatère croisé.', 'un triangle.'], 2,
        '$(AI) \\parallel (DJ)$ car $(AB) \\parallel (DC)$, et $AI = \\dfrac{AB}{2} = \\dfrac{DC}{2} = DJ$. $AIJD$ est non croisé, avec deux côtés opposés parallèles et de même longueur : c’est un parallélogramme.'),
      N('$ABCD$ est un parallélogramme, $M$ est le milieu de $[AB]$ et $N$ le milieu de $[BC]$. $AC = 14$ cm. Combien mesure $MN$ (en cm) ?', '7',
        'Dans le triangle $ABC$, $M$ et $N$ sont les milieux de $[AB]$ et $[BC]$ : $MN = \\dfrac{AC}{2} = 14 \\div 2 = 7$ cm.'),
      N('$ABCD$ est un quadrilatère avec $AC = 10$ cm et $BD = 8$ cm. $I$, $J$, $K$ et $L$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$. Quel est le périmètre de $IJKL$ (en cm) ?', '18',
        'Dans les triangles $ABC$ et $ACD$ : $IJ = KL = \\dfrac{AC}{2} = 5$ cm. Dans les triangles $ABD$ et $BCD$ : $IL = JK = \\dfrac{BD}{2} = 4$ cm. Périmètre : $5 + 4 + 5 + 4 = 18$ cm.'),
      Q('$ABCD$ est un quadrilatère quelconque. $I$, $J$, $K$ et $L$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$. Le quadrilatère $IJKL$ est :',
        ['toujours un parallélogramme.', 'toujours un rectangle.', 'parfois un parallélogramme, parfois non.'], 1,
        'Dans les triangles $ABC$ et $ACD$, $(IJ) \\parallel (AC)$ et $(LK) \\parallel (AC)$, avec $IJ = LK = \\dfrac{AC}{2}$. $IJKL$ a deux côtés opposés parallèles et de même longueur : c’est toujours un parallélogramme (pas forcément un rectangle).'),
    ],
  },
];
