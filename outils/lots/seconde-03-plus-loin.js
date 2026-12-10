// Chapitre 3 de Seconde : « Pour aller plus loin » (avec correction) et « Défis » (sans correction affichée)
// Fichiers produits : « revision - N - Titre.csv », à renommer en « plus loin - N - … » ou « defi - N - … ».
const D = 'seconde/03 - Généralités sur les fonctions et fonctions de référence';
const Q = (t, opts, r, c) => ({ t: t + ' [[choix:' + opts.map((o, i) => 'ABC'[i] + ') ' + o).join('|') + ']]', r, type: 'choix', consigne: 'Choisir la bonne réponse.', c });
const E = (t, r, c, consigne) => ({ t, r, type: 'ensemble', consigne: consigne || 'Donner toutes les solutions, séparées par des points-virgules (répondre « aucune » s’il n’y en a pas).', c });
const N = (t, r, c, consigne) => ({ t, r, type: 'nombre', consigne: consigne || 'Répondre par un nombre.', c });
const DEV = (t, r, c) => ({ t, r, type: 'developpe', consigne: 'Développer et réduire.', c });
const L = (t, r, c, consigne) => ({ t, r, type: 'liste', consigne, c });
const SANS = ' '; // défis : pas de correction (le site ne l'affiche pas)
const RECT = '$ABCD$ est un rectangle avec $AB = 8$ et $AD = 6$. On place $M \\in [AB]$, $N \\in [BC]$, $P \\in [CD]$ et $Q \\in [DA]$ tels que $AM = BN = CP = DQ = x$. On note $\\mathcal{A}(x)$ l’aire du quadrilatère $MNPQ$.';
const F2 = '$f(x) = x^2 - 6x + 5$, définie sur $\\mathbb{R}$.';
const FA = '$f(x) = x^2 - 4|x|$, définie sur $\\mathbb{R}$.';
const FM = 'Une fonction $f$ définie sur $\\mathbb{R}$ vérifie, pour tout réel $x$ : $f(x) + 2f(-x) = x^2$.';
const S = '$|x - 1| + |x + 2|$';

module.exports = [
  // ---------- Pour aller plus loin ----------
  {
    dossier: D, nb: 5, ordre: 1, libre: true, titre: 'Des ensembles de définition piégeux',
    exercices: [
      Q('Ensemble de définition de $f(x) = \\dfrac{\\sqrt{x+3}}{x^2-4}$ ?', ['$[-3\\,;+\\infty[$', '$[-3\\,;-2[\\,\\cup\\,]-2\\,;2[\\,\\cup\\,]2\\,;+\\infty[$', '$]-\\infty\\,;-2[\\,\\cup\\,]-2\\,;2[\\,\\cup\\,]2\\,;+\\infty[$'], 'B',
        'Deux conditions : $x + 3 \\geqslant 0$, soit $x \\geqslant -3$ (racine carrée), et $x^2 \\neq 4$, soit $x \\neq 2$ et $x \\neq -2$ (dénominateur).'),
      Q('Ensemble de définition de $g(x) = \\dfrac{1}{\\sqrt{5-x}}$ ?', ['$]-\\infty\\,;5]$', '$[5\\,;+\\infty[$', '$]-\\infty\\,;5[$'], 'C',
        'Il faut $5 - x \\geqslant 0$ (racine carrée) et $\\sqrt{5-x} \\neq 0$ (dénominateur), donc $5 - x > 0$ strictement : $x < 5$.'),
      Q('Ensemble de définition de $h(x) = \\sqrt{x^2+1}$ ?', ['$\\mathbb{R}$', '$[-1\\,;+\\infty[$', '$[0\\,;+\\infty[$'], 'A',
        'Pour tout réel $x$, $x^2 \\geqslant 0$, donc $x^2 + 1 \\geqslant 1 > 0$ : on peut toujours calculer $h(x)$.'),
      Q('Ensemble de définition de $k(x) = \\dfrac{1}{|x| - 3}$ ?', ['$\\mathbb{R} \\setminus \\{3\\}$', '$\\mathbb{R} \\setminus \\{-3\\,;3\\}$', '$]-3\\,;3[$'], 'B',
        'Il faut $|x| \\neq 3$, c’est-à-dire $x \\neq 3$ et $x \\neq -3$ : deux nombres ont pour valeur absolue $3$.'),
      Q('Ensemble de définition de $m(x) = \\sqrt{-x^2}$ ?', ['$\\varnothing$', '$]-\\infty\\,;0]$', '$\\{0\\}$'], 'C',
        'Il faut $-x^2 \\geqslant 0$, soit $x^2 \\leqslant 0$. Un carré est positif ou nul, donc $x^2 = 0$, c’est-à-dire $x = 0$ : $m$ n’est définie qu’en $0$.'),
    ],
  },
  {
    dossier: D, nb: 8, ordre: 2, libre: true, titre: "Combien d'antécédents",
    exercices: [
      DEV(F2 + ' Développer $(x-3)^2 - 4$ pour vérifier que c’est une autre écriture de $f(x)$.', 'x^2-6x+5',
        '$(x-3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5$ : c’est bien $f(x)$.'),
      E(F2 + ' Antécédent(s) de $5$ ?', '0;6', '$f(x) = 5 \\iff x^2 - 6x = 0 \\iff x(x - 6) = 0 \\iff x = 0$ ou $x = 6$.', 'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      E(F2 + ' Antécédent(s) de $-4$ ?', '3', '$f(x) = -4 \\iff (x-3)^2 - 4 = -4 \\iff (x-3)^2 = 0 \\iff x = 3$.', 'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      E(F2 + ' Antécédent(s) de $0$ ?', '1;5', '$f(x) = 0 \\iff (x-3)^2 = 4 \\iff x - 3 = 2$ ou $x - 3 = -2 \\iff x = 5$ ou $x = 1$.', 'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      E(F2 + ' Antécédent(s) de $12$ ?', '-1;7', '$f(x) = 12 \\iff (x-3)^2 = 16 \\iff x - 3 = 4$ ou $x - 3 = -4 \\iff x = 7$ ou $x = -1$.', 'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      E(F2 + ' Antécédent(s) de $-5$ ?', 'aucun', '$f(x) = -5 \\iff (x-3)^2 = -1$ : un carré n’est jamais négatif, $-5$ n’a pas d’antécédent.', 'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      N(F2 + ' Un seul nombre a exactement un antécédent par $f$. Lequel ?', '-4',
        '$f(x) = k \\iff (x-3)^2 = k + 4$. Cette équation a une seule solution quand $k + 4 = 0$, c’est-à-dire $k = -4$ (l’antécédent est $3$).'),
      { t: F2 + ' Pour quels nombres $k$ l’équation $f(x) = k$ n’a-t-elle aucune solution ?', r: 'k<-4', type: 'inequation', consigne: 'Répondre sous la forme k < … ou k > …',
        c: '$f(x) = k \\iff (x-3)^2 = k + 4$. Il n’y a aucune solution quand $k + 4 < 0$, c’est-à-dire $k < -4$.' },
    ],
  },
  {
    dossier: D, nb: 6, ordre: 3, libre: true, titre: 'Équations avec les fonctions de référence',
    exercices: [
      E('$\\dfrac{1}{x} = x$', '-1;1', 'Valeur interdite : $0$. Pour $x \\neq 0$, on multiplie par $x$ : $1 = x^2$, donc $x = 1$ ou $x = -1$.'),
      E('$\\dfrac{1}{x} = 4x$', '-1/2;1/2', 'Pour $x \\neq 0$ : $1 = 4x^2$, soit $x^2 = \\dfrac14$, donc $x = \\dfrac12$ ou $x = -\\dfrac12$.'),
      E('$\\sqrt{x} = x$', '0;1', 'Il faut $x \\geqslant 0$. En élevant au carré : $x = x^2$, soit $x(x - 1) = 0$, donc $x = 0$ ou $x = 1$. Vérification : $\\sqrt0 = 0$ et $\\sqrt1 = 1$.'),
      E('$|x - 2| = 3$', '-1;5', 'Deux nombres ont pour valeur absolue $3$ : $x - 2 = 3$ ou $x - 2 = -3$, donc $x = 5$ ou $x = -1$.'),
      E('$(2x - 1)^2 = 9$', '-1;2', '$2x - 1 = 3$ ou $2x - 1 = -3$, soit $2x = 4$ ou $2x = -2$, donc $x = 2$ ou $x = -1$.'),
      E('$\\dfrac{1}{x^2} = 25$', '-1/5;1/5', 'Pour $x \\neq 0$ : $x^2 = \\dfrac{1}{25}$, donc $x = \\dfrac15$ ou $x = -\\dfrac15$.'),
    ],
  },
  {
    dossier: D, nb: 8, ordre: 4, libre: true, titre: 'Un quadrilatère dans un rectangle',
    exercices: [
      Q(RECT + ' Quelles valeurs $x$ peut-il prendre ?', ['$[0\\,;8]$', '$[0\\,;6]$', '$]0\\,;6[$'], 'B',
        '$N$ est sur $[BC]$ avec $BN = x$ et $BC = 6$ : il faut $0 \\leqslant x \\leqslant 6$ (de même pour $Q$ sur $[DA]$).'),
      DEV(RECT + ' Les quatre triangles des coins ont pour aires $\\dfrac{x(6-x)}{2}$ (deux fois) et $\\dfrac{x(8-x)}{2}$ (deux fois). Développer leur aire totale $x(6-x) + x(8-x)$.', '14x-2x^2',
        '$x(6-x) + x(8-x) = 6x - x^2 + 8x - x^2 = 14x - 2x^2$.'),
      DEV(RECT + ' En déduire $\\mathcal{A}(x)$, sachant que l’aire du rectangle vaut $48$ : développer $48 - (14x - 2x^2)$.', '2x^2-14x+48',
        '$\\mathcal{A}(x) = 48 - (14x - 2x^2) = 2x^2 - 14x + 48$.'),
      N(RECT + ' On a $\\mathcal{A}(x) = 2x^2 - 14x + 48$. Calculer $\\mathcal{A}(3)$.', '24', '$\\mathcal{A}(3) = 2\\times 9 - 42 + 48 = 24$.'),
      N(RECT + ' On a $\\mathcal{A}(x) = 2x^2 - 14x + 48$. Calculer $\\mathcal{A}(6)$.', '36', '$\\mathcal{A}(6) = 2\\times 36 - 84 + 48 = 36$.'),
      E(RECT + ' On admet que $\\mathcal{A}(x) = 2\\left(x - \\dfrac72\\right)^2 + \\dfrac{47}{2}$. Pour quelles valeurs de $x$ l’aire de $MNPQ$ vaut-elle la moitié de celle du rectangle ?', '3;4',
        'On résout $\\mathcal{A}(x) = 24$ : $2\\left(x - \\dfrac72\\right)^2 = \\dfrac12$, soit $\\left(x - \\dfrac72\\right)^2 = \\dfrac14$. Donc $x - \\dfrac72 = \\dfrac12$ ou $-\\dfrac12$ : $x = 4$ ou $x = 3$.',
        'Donner les valeurs, séparées par des points-virgules.'),
      N(RECT + ' On admet que $\\mathcal{A}(x) = 2\\left(x - \\dfrac72\\right)^2 + \\dfrac{47}{2}$. Quelle est la plus petite aire possible ?', '47/2',
        'Un carré est positif ou nul, donc $\\mathcal{A}(x) \\geqslant \\dfrac{47}{2}$, avec égalité quand $x - \\dfrac72 = 0$. La plus petite aire est $\\dfrac{47}{2} = 23{,}5$.'),
      N(RECT + ' Pour quelle valeur de $x$ l’aire de $MNPQ$ est-elle la plus petite ?', '7/2',
        'L’aire $\\mathcal{A}(x) = 2\\left(x - \\dfrac72\\right)^2 + \\dfrac{47}{2}$ est la plus petite quand le carré est nul : $x = \\dfrac72 = 3{,}5$, qui est bien dans $[0\\,;6]$.'),
    ],
  },
  {
    dossier: D, nb: 7, ordre: 5, libre: true, titre: 'Comparer x, x² et 1 sur x',
    exercices: [
      E('Abscisses des points d’intersection de la parabole $y = x^2$ et de la droite $y = x$ ?', '0;1', '$x^2 = x \\iff x^2 - x = 0 \\iff x(x - 1) = 0 \\iff x = 0$ ou $x = 1$.', 'Donner les abscisses, séparées par des points-virgules.'),
      Q('Solutions de $x^2 < x$ ?', ['$]0\\,;1[$', '$]-\\infty\\,;0[\\,\\cup\\,]1\\,;+\\infty[$', '$[0\\,;1]$'], 'A',
        'La parabole est strictement sous la droite $y = x$ entre ses deux points d’intersection, d’abscisses $0$ et $1$ (exclues).'),
      Q('Solutions de $\\dfrac{1}{x} < x$ ?', ['$]1\\,;+\\infty[$', '$]-1\\,;0[\\,\\cup\\,]1\\,;+\\infty[$', '$]-\\infty\\,;-1[\\,\\cup\\,]0\\,;1[$'], 'B',
        'L’hyperbole coupe la droite $y = x$ en $(-1\\,;-1)$ et $(1\\,;1)$. Elle est en dessous pour $x$ entre $-1$ et $0$, et pour $x > 1$ ($0$ est une valeur interdite).'),
      Q('« Le carré d’un nombre est toujours supérieur ou égal à ce nombre. »', ['Vrai', 'Faux : par exemple pour $x = \\dfrac12$', 'Faux : par exemple pour $x = -1$'], 'B',
        '$\\left(\\dfrac12\\right)^2 = \\dfrac14 < \\dfrac12$. Pour $x = -1$, $(-1)^2 = 1 \\geqslant -1$ : ce n’est pas un contre-exemple. En fait $x^2 < x$ exactement pour $x \\in ]0\\,;1[$.'),
      DEV('Développer $(x - 2)(x + 1)$.', 'x^2-x-2', '$(x-2)(x+1) = x^2 + x - 2x - 2 = x^2 - x - 2$.'),
      E('Abscisses des points d’intersection de la parabole $y = x^2$ et de la droite $y = x + 2$ ?', '-1;2', '$x^2 = x + 2 \\iff x^2 - x - 2 = 0 \\iff (x-2)(x+1) = 0 \\iff x = 2$ ou $x = -1$.', 'Donner les abscisses, séparées par des points-virgules.'),
      Q('Solutions de $x^2 \\leqslant x + 2$ ?', ['$[-1\\,;2]$', '$]-1\\,;2[$', '$]-\\infty\\,;-1]\\cup[2\\,;+\\infty[$'], 'A',
        'La parabole est sous la droite $y = x + 2$ entre les points d’abscisses $-1$ et $2$ (par exemple en $0$ : $0 \\leqslant 2$). Bornes comprises : l’inégalité est large.'),
    ],
  },
  // ---------- Défis (sans correction) ----------
  {
    dossier: D, nb: 6, ordre: 1, libre: true, titre: "Combien d'antécédents avec une valeur absolue",
    exercices: [
      L(FA + ' Calculer $f(-4)$, $f(-2)$, $f(0)$, $f(2)$ et $f(4)$.', '0;-4;0;-4;0', SANS, 'Donner les cinq valeurs dans l’ordre, séparées par des points-virgules.'),
      N(FA + ' Combien d’antécédents le nombre $-4$ a-t-il ?', '2', SANS),
      N(FA + ' Combien d’antécédents le nombre $-3$ a-t-il ?', '4', SANS),
      N(FA + ' Combien d’antécédents le nombre $0$ a-t-il ?', '3', SANS),
      N(FA + ' Combien d’antécédents le nombre $-5$ a-t-il ?', '0', SANS),
      Q(FA + ' Pour quels nombres $k$ y a-t-il exactement quatre antécédents ?', ['$k < 0$', '$-4 < k < 0$', '$k > -4$'], 'B', SANS),
    ],
  },
  {
    dossier: D, nb: 4, ordre: 2, libre: true, titre: 'Une fonction mystère',
    exercices: [
      N(FM + ' Calculer $f(1)$. (Indication : écrire l’égalité pour $x = 1$ et pour $x = -1$.)', '1/3', SANS),
      N(FM + ' Calculer $f(-1)$.', '1/3', SANS),
      N(FM + ' Calculer $f(3)$.', '3', SANS),
      { t: FM + ' Donner l’expression de $f(x)$.', r: 'x^2/3', type: 'egal', consigne: 'Donner $f(x)$ en fonction de $x$.', c: SANS },
    ],
  },
  {
    dossier: D, nb: 4, ordre: 3, libre: true, titre: 'Des points à coordonnées entières',
    exercices: [
      N('Combien de points à coordonnées entières la courbe d’équation $y = \\dfrac{12}{x}$ contient-elle ?', '12', SANS),
      N('On veut écrire $\\dfrac{x+7}{x+1} = 1 + \\dfrac{a}{x+1}$ pour tout $x \\neq -1$. Quelle est la valeur de $a$ ?', '6', SANS),
      E('Pour quelles abscisses entières $x$ le point de la courbe $y = \\dfrac{x+7}{x+1}$ a-t-il une ordonnée entière ?', '-7;-4;-3;-2;0;1;2;5', SANS, 'Donner toutes les valeurs, séparées par des points-virgules.'),
      N('Combien de points à coordonnées entières la courbe d’équation $y = \\dfrac{x+7}{x+1}$ contient-elle ?', '8', SANS),
    ],
  },
  {
    dossier: D, nb: 4, ordre: 4, libre: true, titre: 'Le rectangle le plus économe',
    exercices: [
      N('Pour $x > 0$, $x + \\dfrac1x \\geqslant 2$. Pour quelle valeur de $x$ a-t-on l’égalité $x + \\dfrac1x = 2$ ?', '1', SANS),
      N('Parmi tous les rectangles d’aire $1$ m², quel est le plus petit périmètre possible, en mètres ?', '4', SANS),
      N('Parmi tous les rectangles d’aire $9$ m², quel est le plus petit périmètre possible, en mètres ?', '12', SANS),
      N('Parmi tous les rectangles de périmètre $20$ m, quelle est la plus grande aire possible, en m² ?', '25', SANS),
    ],
  },
  {
    dossier: D, nb: 5, ordre: 5, libre: true, titre: 'Deux valeurs absolues',
    exercices: [
      E('Résoudre ' + S + ' $= 5$.', '-3;2', SANS),
      E('Résoudre ' + S + ' $= 7$.', '-4;3', SANS),
      Q('Solutions de ' + S + ' $= 3$ ?', ['$\\{-2\\,;1\\}$', '$[-2\\,;1]$', 'Aucune solution'], 'B', SANS),
      E('Résoudre ' + S + ' $= 2$.', 'aucune', SANS),
      N('Quelle est la plus petite valeur possible de ' + S + ' ?', '3', SANS),
    ],
  },
];
