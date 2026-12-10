// Compétences du chapitre 3 de Seconde (Généralités sur les fonctions) : 10 exercices par compétence
const D = 'seconde/03 - Généralités sur les fonctions et fonctions de référence';
const img = (f, v) => ({ img: [f, v] }), ant = (f, v) => ({ ant: [f, v] });
const g = (gr, quoi, k) => ({ gr, lire: [quoi, k] });
const Q = (t, opts, r, c) => ({ t: t + ' [[choix:' + opts.map((o, i) => 'ABC'[i] + ') ' + o).join('|') + ']]', r, type: 'choix', consigne: 'Choisir la bonne réponse.', c });
const E = (t, r, c, consigne) => ({ t, r, type: 'ensemble', consigne: consigne || 'Résoudre l’équation (répondre « aucune » s’il n’y a pas de solution).', c });

// Courbes : un point à chaque abscisse entière, pour une lecture exacte
const GA = [[-4, -3], [-3, 0], [-2, 2], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -1], [4, 0], [5, 2]];
const GB = [[-2, 5], [-1, 0], [0, -3], [1, -4], [2, -3], [3, 0], [4, 5]];
const fig = (G) => `[[courbe:${G.map((q) => q.join(',')).join(' ')}]] `;
const CA = fig(GA) + 'Courbe de la fonction $f$, définie sur $[-4\\,;5]$. ';
const CB = fig(GB) + 'Courbe de la fonction $f$, définie sur $[-2\\,;4]$. ';

// Appartenance d'un point : A = oui, B = non (ou l'inverse, pour varier)
const OUI = 'Oui, le point appartient à $\\mathcal{C}_f$', NON = 'Non, le point n’appartient pas à $\\mathcal{C}_f$';
const P = (f, pt, calcul, oui, ordre) => Q(`$f(x) = ${f}$. Le point $${pt}$ appartient-il à la courbe $\\mathcal{C}_f$ ?`,
  ordre ? [NON, OUI] : [OUI, NON], (oui !== !!ordre) ? 'A' : 'B', calcul + (oui ? ' : le point appartient à $\\mathcal{C}_f$.' : ' : le point n’appartient pas à $\\mathcal{C}_f$.'));

module.exports = [
  {
    dossier: D, nb: 10, ordre: 1, titre: "Calculer l'image d'un nombre", type: 'nombre',
    exercices: [
      img('2x+3', '4'), img('x^2', '-5'), img('x^2-3x+2', '-2'), img('-x^2+4', '3'), img('(x+3)^2-4', '2'),
      img('3x^2-x', '-1'), img('x^2-4x+1', '1/2'), img('(x-1)(x+2)', '-3'), img('2x^2-5x', '-2'), img('-2x^2+x+1', '1/2'),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 2, titre: "Déterminer par le calcul un antécédent", type: 'ensemble',
    exercices: [
      ant('2x+3', '11'), ant('5-x', '8'), ant('x^2', '25'), ant('x^2', '-4'), ant('x^2-3', '6'),
      ant('2x^2', '18'), ant('(x-2)(x+5)', '0'), ant('x^2+7', '7'),
      E('$f(x) = x^2 - 4x + 1$. Antécédent(s) de $1$ ?', '0;4',
        'On cherche $x$ tel que $x^2 - 4x + 1 = 1$, soit $x^2 - 4x = 0$, c’est-à-dire $x(x - 4) = 0$. Un produit est nul si l’un de ses facteurs est nul : $x = 0$ ou $x = 4$.',
        'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
      E('$f(x) = (x+3)^2 - 4$. Antécédent(s) de $0$ ?', '-1;-5',
        'On cherche $x$ tel que $(x+3)^2 - 4 = 0$, soit $(x+3)^2 = 4$. Donc $x + 3 = 2$ ou $x + 3 = -2$, c’est-à-dire $x = -1$ ou $x = -5$.',
        'Donner le ou les antécédents (répondre « aucun » s’il n’y en a pas).'),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 3, titre: 'Lire graphiquement une image et des antécédents', type: 'nombre',
    exercices: [
      g(GA, 'img', -2), g(GA, 'img', 2), g(GB, 'img', 1), g(GB, 'img', 4), g(GA, 'ant', 2),
      g(GA, 'ant', 0), g(GB, 'ant', -3), g(GB, 'ant', 5), g(GA, 'nb', 1), g(GB, 'ant', -5),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 4, titre: "Vérifier si un point appartient à une courbe", libre: true,
    exercices: [
      P('2x - 5', 'A(3\\,;1)', '$f(3) = 2\\times 3 - 5 = 1$', true),
      P('x^2 + 1', 'B(-2\\,;3)', '$f(-2) = (-2)^2 + 1 = 5 \\neq 3$', false, true),
      P('x^2 - 4x + 1', 'C(-1\\,;6)', '$f(-1) = (-1)^2 - 4\\times(-1) + 1 = 1 + 4 + 1 = 6$', true, true),
      P('-x^2 + 3x', 'D(2\\,;-2)', '$f(2) = -(2^2) + 3\\times 2 = -4 + 6 = 2 \\neq -2$', false),
      P('x^2 - 2x - 3', 'E(4\\,;5)', '$f(4) = 16 - 8 - 3 = 5$', true),
      P('\\dfrac{1}{x}', 'F\\left(\\dfrac12\\,;2\\right)', '$f\\left(\\dfrac12\\right) = 1 \\div \\dfrac12 = 2$', true, true),
      P('\\sqrt{x}', 'G(9\\,;-3)', '$f(9) = \\sqrt{9} = 3 \\neq -3$ (une racine carrée n’est jamais négative)', false, true),
      P('(x+3)^2 - 4', 'H(-5\\,;0)', '$f(-5) = (-2)^2 - 4 = 4 - 4 = 0$', true),
      P('3x^2 - x', 'I(-1\\,;2)', '$f(-1) = 3\\times(-1)^2 - (-1) = 3 + 1 = 4 \\neq 2$', false),
      P('x^3', 'J(-2\\,;-8)', '$f(-2) = (-2)^3 = -8$', true, true),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 5, titre: 'Résoudre graphiquement une équation ou une inéquation', libre: true,
    exercices: [
      E(CB + 'Résoudre graphiquement $f(x) = 0$.', '-1;3', 'On lit les abscisses des points de la courbe situés sur l’axe des abscisses (droite $y = 0$) : $S = \\{-1\\,;3\\}$.', 'Donner les solutions, séparées par des points-virgules.'),
      E(CB + 'Résoudre graphiquement $f(x) = -3$.', '0;2', 'On trace la droite d’équation $y = -3$ : elle coupe la courbe aux points d’abscisses $0$ et $2$. $S = \\{0\\,;2\\}$.', 'Donner les solutions, séparées par des points-virgules.'),
      E(CA + 'Résoudre graphiquement $f(x) = 0$.', '-3;0;4', 'La courbe coupe l’axe des abscisses aux points d’abscisses $-3$, $0$ et $4$. $S = \\{-3\\,;0\\,;4\\}$.', 'Donner les solutions, séparées par des points-virgules.'),
      E(CA + 'Résoudre graphiquement $f(x) = 2$.', '-2;5', 'La droite d’équation $y = 2$ coupe la courbe aux points d’abscisses $-2$ et $5$. $S = \\{-2\\,;5\\}$.', 'Donner les solutions, séparées par des points-virgules.'),
      E(CB + 'Résoudre graphiquement $f(x) = 5$.', '-2;4', 'La droite d’équation $y = 5$ coupe la courbe à ses deux extrémités, d’abscisses $-2$ et $4$. $S = \\{-2\\,;4\\}$.', 'Donner les solutions, séparées par des points-virgules.'),
      Q(CB + 'Résoudre graphiquement $f(x) < 0$.', ['$S = ]-1\\,;3[$', '$S = [-1\\,;3]$', '$S = [-2\\,;-1[\\,\\cup\\,]3\\,;4]$'], 'A',
        'On cherche les abscisses des points de la courbe strictement en dessous de l’axe des abscisses : $S = ]-1\\,;3[$. Les bornes $-1$ et $3$ sont exclues car $f(-1) = f(3) = 0$.'),
      Q(CB + 'Résoudre graphiquement $f(x) \\geqslant 0$.', ['$S = ]-1\\,;3[$', '$S = [-2\\,;-1]\\cup[3\\,;4]$', '$S = \\{-1\\,;3\\}$'], 'B',
        'On cherche les abscisses des points de la courbe sur ou au-dessus de l’axe des abscisses : $S = [-2\\,;-1]\\cup[3\\,;4]$ (bornes comprises : l’inégalité est large).'),
      Q(CA + 'Résoudre graphiquement $f(x) > 0$.', ['$S = [-3\\,;0]\\cup[4\\,;5]$', '$S = [-4\\,;-3[\\,\\cup\\,]0\\,;4[$', '$S = ]-3\\,;0[\\,\\cup\\,]4\\,;5]$'], 'C',
        'On cherche les abscisses des points de la courbe strictement au-dessus de l’axe des abscisses : $S = ]-3\\,;0[\\,\\cup\\,]4\\,;5]$. $-3$, $0$ et $4$ sont exclus car leur image vaut $0$ ; $5$ est compris car $f(5) = 2 > 0$.'),
      Q(CA + 'Résoudre graphiquement $f(x) \\leqslant 0$.', ['$S = [-4\\,;-3]\\cup[0\\,;4]$', '$S = ]-4\\,;-3[\\,\\cup\\,]0\\,;4[$', '$S = [-3\\,;0]\\cup[4\\,;5]$'], 'A',
        'On cherche les abscisses des points de la courbe sur ou en dessous de l’axe des abscisses : $S = [-4\\,;-3]\\cup[0\\,;4]$.'),
      Q(CB + 'Résoudre graphiquement $f(x) \\leqslant -3$.', ['$S = \\{0\\,;2\\}$', '$S = [0\\,;2]$', '$S = [-2\\,;0]\\cup[2\\,;4]$'], 'B',
        'On trace la droite d’équation $y = -3$. Les points de la courbe sur ou en dessous de cette droite ont des abscisses entre $0$ et $2$, bornes comprises : $S = [0\\,;2]$.'),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 6, titre: 'Résoudre une équation avec une fonction de référence', libre: true,
    exercices: [
      { eq: 'x^2=64' }, { eq: 'x^2=-16' }, { eq: 'x^2=11' }, { eq: 'x^2+5=5' }, { eq: '3x^2-27=0' }, { eq: '4x^2+3=x^2+15' },
      E('$\\sqrt{x} = 6$', '36', 'On cherche le nombre positif dont la racine carrée vaut $6$. $x = 6^2 = 36$. Vérification : $\\sqrt{36} = 6$.'),
      E('$\\sqrt{x} = -1$', 'aucune', 'Une racine carrée n’est jamais négative : l’équation n’a pas de solution. $S = \\emptyset$.'),
      E('$\\dfrac{1}{x} = 5$', '1/5', '$0$ est une valeur interdite. $x$ est l’inverse de $5$ : $x = \\dfrac{1}{5}$. Vérification : $1 \\div \\dfrac15 = 5$.'),
      E('$\\dfrac{1}{x} = -\\dfrac{1}{3}$', '-3', '$0$ est une valeur interdite. $x$ est l’inverse de $-\\dfrac{1}{3}$ : $x = -3$. Vérification : $\\dfrac{1}{-3} = -\\dfrac13$.'),
    ],
  },
  {
    dossier: D, nb: 10, ordre: 7, titre: 'Résoudre une inéquation avec une fonction de référence', libre: true,
    exercices: [
      Q('Résoudre $x^2 < 9$.', ['$]-\\infty\\,;3[$', '$]-3\\,;3[$', '$]-\\infty\\,;-3[\\,\\cup\\,]3\\,;+\\infty[$'], 'B',
        'On trace la parabole $y = x^2$ et la droite $y = 9$ : elles se coupent en $x = -3$ et $x = 3$. La parabole est strictement sous la droite entre ces deux abscisses : $S = ]-3\\,;3[$.'),
      Q('Résoudre $x^2 \\geqslant 4$.', ['$[-2\\,;2]$', '$[2\\,;+\\infty[$', '$]-\\infty\\,;-2]\\cup[2\\,;+\\infty[$'], 'C',
        'La parabole $y = x^2$ coupe la droite $y = 4$ en $x = -2$ et $x = 2$. Elle est sur ou au-dessus de la droite à gauche de $-2$ et à droite de $2$ : $S = ]-\\infty\\,;-2]\\cup[2\\,;+\\infty[$. Ne pas oublier les nombres négatifs : $(-3)^2 = 9 \\geqslant 4$.'),
      Q('Résoudre $x^2 \\leqslant -1$.', ['$\\varnothing$', '$\\mathbb{R}$', '$[-1\\,;1]$'], 'A',
        'Un carré est toujours positif ou nul : la parabole est entièrement au-dessus de l’axe des abscisses, donc jamais sous la droite $y = -1$. $S = \\varnothing$.'),
      Q('Résoudre $x^2 > 0$.', ['$\\mathbb{R}$', '$]0\\,;+\\infty[$', '$]-\\infty\\,;0[\\,\\cup\\,]0\\,;+\\infty[$'], 'C',
        'La parabole touche l’axe des abscisses seulement en $x = 0$ (car $0^2 = 0$) ; partout ailleurs $x^2 > 0$. $S = ]-\\infty\\,;0[\\,\\cup\\,]0\\,;+\\infty[ = \\mathbb{R} \\setminus \\{0\\}$.'),
      Q('Résoudre $\\sqrt{x} > 2$.', ['$]4\\,;+\\infty[$', '$]2\\,;+\\infty[$', '$[0\\,;4[$'], 'A',
        'La courbe $y = \\sqrt{x}$ coupe la droite $y = 2$ en $x = 4$ (car $\\sqrt4 = 2$), puis reste au-dessus : $S = ]4\\,;+\\infty[$.'),
      Q('Résoudre $\\sqrt{x} \\leqslant 3$.', ['$]-\\infty\\,;9]$', '$[0\\,;3]$', '$[0\\,;9]$'], 'C',
        '$\\sqrt{x}$ n’existe que pour $x \\geqslant 0$. La courbe $y = \\sqrt{x}$ coupe la droite $y = 3$ en $x = 9$ et reste en dessous avant : $S = [0\\,;9]$.'),
      Q('Résoudre $\\sqrt{x} > -1$.', ['$\\varnothing$', '$]1\\,;+\\infty[$', '$[0\\,;+\\infty[$'], 'C',
        'Une racine carrée est toujours positive ou nulle, donc toujours supérieure à $-1$ : l’inéquation est vraie pour tout $x$ de l’ensemble de définition. $S = [0\\,;+\\infty[$.'),
      Q('Résoudre $\\dfrac{1}{x} > 2$.', ['$]0\\,;\\tfrac12[$', '$]-\\infty\\,;\\tfrac12[$', '$]\\tfrac12\\,;+\\infty[$'], 'A',
        'L’hyperbole $y = \\dfrac1x$ coupe la droite $y = 2$ en $x = \\dfrac12$. Elle est au-dessus de la droite pour $x$ entre $0$ (exclu, valeur interdite) et $\\dfrac12$ ; pour $x < 0$, $\\dfrac1x$ est négatif. $S = \\left]0\\,;\\dfrac12\\right[$.'),
      Q('Résoudre $\\dfrac{1}{x} \\leqslant -1$.', ['$]-\\infty\\,;-1]$', '$[-1\\,;0[$', '$[-1\\,;0]$'], 'B',
        'L’hyperbole coupe la droite $y = -1$ en $x = -1$. Elle est sous la droite pour $x$ entre $-1$ (compris) et $0$ (exclu, valeur interdite). Pour $x > 0$, $\\dfrac1x$ est positif. $S = [-1\\,;0[$.'),
      Q('Résoudre $x^3 < 8$.', ['$]-\\infty\\,;2[$', '$]-2\\,;2[$', '$]2\\,;+\\infty[$'], 'A',
        'La courbe $y = x^3$ coupe la droite $y = 8$ en $x = 2$ (car $2^3 = 8$) et elle monte de gauche à droite : elle est sous la droite pour tout $x < 2$, y compris les nombres négatifs. $S = ]-\\infty\\,;2[$.'),
    ],
  },
];
