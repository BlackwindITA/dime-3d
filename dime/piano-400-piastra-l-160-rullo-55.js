// Foglio 95-100_3 — tre oggetti disegnati separati. In alto un rullo Ø55 × 100 col fianco rosso
// e le teste color legno: su una testa un dado M10 al centro, sull'altra due fori da 10 (le due
// teste e il fianco). A sinistra una piastra di metallo grigio a L, 160 × 160 con i due bracci
// larghi 50, spessa 6 (di fronte e di costa). A destra un piano di legno 400 × 150 × 15 con sotto,
// al centro, una mensola larga 80: una tavoletta 80 × 150 × 15, un montante 80 × 135 × 15 e una
// squadra triangolare 135 × 135 × 15 (dall'alto, di fronte e da sinistra).
//
// Il piano è posato come nel foglio, lungo lungo x, col montante dietro (z da 0 a 15) e la
// squadra che viene avanti: «Fronte» e «Sopra» sono le due viste grandi del foglio. La piastra a
// L è in piedi; il rullo ha l'asse lungo x, col dado a sinistra. Piastra e rullo sono scalati in
// diagonale (più a destra e più avanti del piano) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'piano-400-piastra-l-160-rullo-55';
export const foglio = '95-100_3';
export const nome = 'Piano 400 × 150 con mensola, piastra a L 160 e rullo Ø55';
export const descrizione = 'Piano di legno 400 × 150 × 15 con sotto una mensola larga 80 (montante alto 135 e squadra triangolare 135 × 135); piastra di metallo a L 160 × 160 con bracci da 50, spessa 6; rullo rosso Ø55 × 100 con dado M10 e due fori da 10.';

export const opzioni = [];

const S = 15; // spessore di tutte le tavole

// --- Piano con la mensola ---
const PIANO = { l: 400, p: 150 };
const MENSOLA = { x: 160, l: 80, h: 135 }; // dal fianco sinistro; la squadra ha i cateti lunghi `h`

// --- Piastra a L ---
const PIASTRA = { lato: 160, braccio: 50, s: 6 };

// --- Rullo ---
const RULLO = { d: 55, l: 100, rivestimento: 0.5 }; // lo spessore del rivestimento rosso non è quotato
const DADO = { chiave: 17, foro: 10, s: 8 }; // «M10»: misure indicative
const FORI_10 = { d: 10, dalCentro: 20, profondita: 20 }; // solo il diametro è quotato

// Dove stanno piastra e rullo rispetto al piano: non sono misure.
const POSTO = { piastra: [500, 0, 230], rullo: [760, 0, 300] };

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });

  // --- Piano: il montante dietro, la squadra davanti a lui sul suo fianco sinistro. ---
  const zFronte = PIANO.p; // 150
  const yTavoletta = MENSOLA.h; // 135
  const yPiano = MENSOLA.h + S; // 150
  const yCima = yPiano + S; // 165
  const xMensola = [MENSOLA.x, MENSOLA.x + S, MENSOLA.x + MENSOLA.l]; // 160, 175, 240
  const cateto = PIANO.p - S; // 135
  const pezziPiano = [
    {
      ...tavola({ id: 'piano', nome: 'Piano', l: PIANO.l, h: PIANO.p, s: S, piano: 'sopra', a: [0, yPiano, 0] }),
      misure: `${PIANO.l} × ${PIANO.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
    },
    {
      ...tavola({ id: 'tavoletta', nome: 'Tavoletta sotto il piano', l: MENSOLA.l, h: PIANO.p, s: S, piano: 'sopra', a: [xMensola[0], yTavoletta, 0] }),
      misure: `${MENSOLA.l} × ${PIANO.p} × ${S} mm`,
      montaggio: `Sotto il piano, a ${MENSOLA.x} mm dai due fianchi, a filo davanti e dietro.`,
    },
    {
      ...tavola({ id: 'montante', nome: 'Montante', l: MENSOLA.l, h: MENSOLA.h, s: S, a: [xMensola[0], 0, 0] }),
      esploso: [0, -0.4, -0.4],
      montaggio: 'Sotto la tavoletta, a filo dietro e sui fianchi.',
    },
    {
      // Vista da destra (il davanti a sinistra): l'angolo retto è in alto, contro il montante.
      ...tavola({ id: 'squadra', nome: 'Squadra triangolare', l: cateto, h: MENSOLA.h, s: S, piano: 'lato', a: [xMensola[0], 0, S] }),
      contorno: [[cateto, 0], [cateto, MENSOLA.h], [0, MENSOLA.h]],
      misure: `triangolo ${cateto} × ${MENSOLA.h}, spessore ${S} mm`,
      esploso: [-0.4, -0.4, 0.4],
      montaggio: 'Nell\'angolo tra tavoletta e montante, a filo del loro fianco sinistro.',
    },
  ];
  const xCatena = [0, ...xMensola, PIANO.l]; // 0, 160, 175, 240, 400
  const yCatena = [yCima, yPiano, yTavoletta, 0]; // 165, 150, 135, 0
  const quotePiano = [
    // Di fronte, sotto: la mensola lungo il piano e la lunghezza.
    ...xCatena.slice(1).map((x, i) => quota(['piano', 'squadra', 'montante', 'piano'][i], [xCatena[i], 0, zFronte], [x, 0, zFronte], SOTTO, 15)),
    quota('piano', [0, 0, zFronte], [PIANO.l, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    // Di fronte, a destra: gli spessori, il montante, l'altezza. Le etichette dei due 15 sono vicine: la prima va oltre la linea.
    ...yCatena.slice(1).map((y, i) => quota(['piano', 'tavoletta', 'montante'][i], [PIANO.l, yCatena[i], zFronte], [PIANO.l, y, zFronte], DESTRA, 15, i === 0 ? { staccoTesto: 10 } : {})),
    quota('piano', [PIANO.l, 0, zFronte], [PIANO.l, yCima, zFronte], DESTRA, 48),
    // Dall'alto: la profondità del piano.
    quota('piano', [PIANO.l, yCima, 0], [PIANO.l, yCima, zFronte], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    // Di lato: lo spessore del montante e il cateto della squadra.
    quota('montante', [xMensola[2], 0, 0], [xMensola[2], 0, S], SOTTO, 15),
    quota('squadra', [xMensola[2], 0, S], [xMensola[2], 0, zFronte], SOTTO, 15),
  ];

  // --- Piastra a L: in piedi, un braccio in basso verso sinistra e uno a destra verso l'alto. ---
  const P = PIASTRA.lato;
  const gomito = P - PIASTRA.braccio; // 110
  const pezziPiastra = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra a L', l: P, h: P, s: PIASTRA.s, materiale: 'alluminio' }),
      contorno: [[0, 0], [P, 0], [P, P], [gomito, P], [gomito, PIASTRA.braccio], [0, PIASTRA.braccio]],
      misure: `${P} × ${P} mm, bracci da ${PIASTRA.braccio} mm, spessore ${PIASTRA.s} mm`,
    },
  ];
  const quotePiastra = [
    quota('piastra', [P, 0, PIASTRA.s], [P, PIASTRA.braccio, PIASTRA.s], DESTRA, 15),
    quota('piastra', [P, PIASTRA.braccio, PIASTRA.s], [P, P, PIASTRA.s], DESTRA, 15),
    quota('piastra', [P, 0, PIASTRA.s], [P, P, PIASTRA.s], DESTRA, 38),
    quota('piastra', [0, 0, PIASTRA.s], [gomito, 0, PIASTRA.s], SOTTO, 15),
    quota('piastra', [gomito, 0, PIASTRA.s], [P, 0, PIASTRA.s], SOTTO, 15),
    quota('piastra', [0, 0, PIASTRA.s], [P, 0, PIASTRA.s], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [P, 0, 0], [P, 0, PIASTRA.s], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOTTO, dist: 15, staccoTesto: 9 } }),
  ];

  // --- Rullo: asse lungo x in (x, 27,5, 27,5); il dado a sinistra, i due fori sulla testa destra. ---
  const r = RULLO.d / 2;
  const dAnima = RULLO.d - 2 * RULLO.rivestimento; // 54
  const centro = [0, r, r];
  const esagono = contornoEsagono(DADO.chiave);
  const pezziRullo = [
    {
      ...tondo({ id: 'rullo', nome: 'Rullo di legno', d: dAnima, lunghezza: RULLO.l, centro, asse: 'x', materiale: 'legno' }),
      // Dalla testa sinistra: la sede del dado, il pieno, i due fori ciechi.
      strati: [
        { s: DADO.s, tagli: [esagono] },
        { s: RULLO.l - DADO.s - FORI_10.profondita },
        { s: FORI_10.profondita, fori: [1, -1].map((verso) => ({ x: 0, y: verso * FORI_10.dalCentro, d: FORI_10.d })) },
      ],
      misure: `Ø${RULLO.d} × ${RULLO.l} mm col rivestimento`,
      dettagli: [
        'Su una testa, al centro, la sede del dado M10.',
        `Sull'altra testa due fori Ø${FORI_10.d}, uno sopra e uno sotto il centro, a circa ${FORI_10.dalCentro} mm (posizione non quotata). Il foglio non dice quanto sono profondi: qui ${FORI_10.profondita} mm, ciechi.`,
      ],
    },
    {
      ...tondo({ id: 'rivestimento', nome: 'Rivestimento rosso', d: RULLO.d, lunghezza: RULLO.l, centro, asse: 'x', materiale: 'rosso' }),
      fori: [{ x: 0, y: 0, d: dAnima, muto: true }],
      misure: `Ø${RULLO.d} × ${RULLO.l} mm, spessore circa ${virgola(RULLO.rivestimento)} mm`,
      dettagli: ['Il fianco del rullo è disegnato rosso e sulle teste si vede un bordo sottile attorno al legno: è reso come una fascia sottile attorno al rullo. Il foglio non dice di che cosa è fatta.'],
    },
    {
      ...tondo({ id: 'dado', nome: 'Dado M10', d: DADO.chiave, lunghezza: DADO.s, centro, asse: 'x', materiale: 'acciaio' }),
      contorno: esagono,
      fori: [{ x: 0, y: 0, d: DADO.foro, muto: true }],
      ferramenta: true,
      misure: `M10, chiave ${DADO.chiave}`,
      esploso: [-0.8, 0, 0],
      dettagli: ['Disegnato al centro di una testa del rullo: qui è incassato a filo (misure indicative).'],
    },
  ];
  const yForo = r + FORI_10.dalCentro; // 47,5
  const quoteRullo = [
    quota('rullo', [0, 0, r], [RULLO.l, 0, r], SOTTO, 15, { alt: { dir: DAVANTI, dist: r + 15 } }),
    quota('rivestimento', [RULLO.l, 0, r], [RULLO.l, RULLO.d, r], DESTRA, 15, { prefisso: 'Ø', alt: { dir: DAVANTI, dist: r + 15 } }),
    quota('rullo', [RULLO.l, yForo, r - FORI_10.d / 2], [RULLO.l, yForo, r + FORI_10.d / 2], SOPRA, RULLO.d - yForo + 15, { prefisso: 'Ø' }),
  ];

  const pezzi = [
    ...pezziPiano,
    ...pezziPiastra.map((p) => sposta(p, POSTO.piastra)),
    ...pezziRullo.map((p) => sposta(p, POSTO.rullo)),
  ];
  const quote = [
    ...quotePiano,
    ...quotePiastra.map((q) => sposta(q, POSTO.piastra)),
    ...quoteRullo.map((q) => sposta(q, POSTO.rullo)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 95-100 è in quattro fogli (questo è il terzo): i pezzi sono disegnati staccati, senza dire come si montano. Qui piastra e rullo sono scalati in diagonale rispetto al piano, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio della piastra indica metallo: qui è reso come alluminio.',
    `Piano: sotto, al centro, il foglio disegna una tavoletta ${MENSOLA.l} × ${PIANO.p} × ${S}, un montante da ${S} alto ${MENSOLA.h} e una squadra triangolare coi cateti da ${cateto}. Di fronte il montante e la squadra occupano ${S} + ${MENSOLA.l - S} mm: qui il montante è largo ${MENSOLA.l} e la squadra, spessa ${S}, gli sta davanti a filo del fianco sinistro. Il foglio non dice la larghezza del montante: potrebbe essere largo ${MENSOLA.l - S}, di fianco alla squadra.`,
    'La vista di lato del foglio è quella da sinistra: il montante è dal lato opposto a chi guarda il fronte. Qui «Lato» è visto da destra, quindi appare specchiata.',
    `Rullo: il fianco è rosso (materiale non detto), le teste color legno. La quota ${RULLO.d} è il diametro, ${RULLO.l} la lunghezza. La quota ${FORI_10.d}, scritta sopra due richiami che attraversano i due cerchi di una testa, è il loro diametro; la loro posizione (a circa ${FORI_10.dalCentro} mm dal centro) e la profondità (qui ${FORI_10.profondita} mm) non sono quotate. «M10» è scritto accanto al dado esagonale al centro dell'altra testa: non è una quota.`,
    `Lo spessore del rivestimento rosso (circa ${virgola(RULLO.rivestimento)} mm) è stimato dal doppio bordo disegnato sulle teste.`,
    `Lettura, non scritta sul foglio: la mensola larga ${MENSOLA.l} ha la larghezza del piatto del foglio 95-100_1; il rullo Ø${RULLO.d} passa nell'incavo tondo da 60 del piano del foglio 95-100_4.`,
  ];

  return { pezzi, quote, note };
}
