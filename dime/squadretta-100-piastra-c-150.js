// Foglio 93-94 — tre pezzi di metallo grigio spessi 4,5, disegnati separati (di fronte, con sotto
// la vista dello spessore). A sinistra una piastrina 30 × 60 con un foro M8 e due fori Ø5. Al
// centro una squadretta a L alta 100 e larga 30, col piede lungo 32: sull'ala in piedi un'asola
// 9 × 75, sul piede un'asola da 9 aperta sul bordo. A destra una piastra 50 × 150 a forma di C,
// con un incavo 25 × 90 su un fianco e un foro M8 in alto.
//
// I tre pezzi sono in piedi, come nella fila di viste frontali del foglio («Fronte»), con lo
// spessore lungo z; la squadretta ha l'ala con l'asola davanti e il piede che va verso dietro,
// come nella vista di lato del foglio. Sono scalati in diagonale (ciascuno più a destra e più
// avanti del precedente) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'squadretta-100-piastra-c-150';
export const foglio = '93-94';
export const nome = 'Squadretta 100 con asole, piastra a C 150 e piastrina 60';
export const descrizione = 'Tre pezzi di metallo spessi 4,5: squadretta a L 30 × 100 con piede da 32, un\'asola 9 × 75 e un\'asola aperta da 9; piastra 50 × 150 con incavo 25 × 90 e foro M8; piastrina 30 × 60 con un foro M8 e due fori Ø5.';

export const opzioni = [];

const S = 4.5; // spessore di tutti e tre i pezzi

// --- Piastrina ---
const PIASTRINA = { l: 30, h: 60 };
const M8_PIASTRINA = { d: 8, dallAlto: 15 };
const FORI_5 = { d: 5, dalBasso: 6, passo: 12 };

// --- Squadretta ---
const SQUADRETTA = { l: 30, h: 100, piede: 32 };
const ASOLA = { larghezza: 9, dallAlto: 10, lunghezza: 75, dalBasso: 15 }; // misure agli estremi tondi, non ai centri
const ASOLA_PIEDE = { larghezza: 9, profonda: 20 }; // dal bordo libero del piede al colmo dell'arco

// --- Piastra a C ---
const PIASTRA = { l: 50, h: 150 };
const INCAVO = { profondo: 25, dalBasso: 30, lungo: 90 };
const M8_PIASTRA = { d: 8, dalFianco: 12, dallAlto: 15 }; // `dallAlto` non è quotato: letto dal disegno

// Dove stanno squadretta e piastra a C rispetto alla piastrina: non sono misure.
const POSTO = { squadretta: [130, 0, 80], piastra: [270, 0, 180] };

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const metallo = { materiale: 'alluminio' };

  // --- Piastrina: in piedi, spessa lungo z. ---
  const xMezzo = PIASTRINA.l / 2;
  const yM8 = PIASTRINA.h - M8_PIASTRINA.dallAlto; // 45
  const yFori = [FORI_5.dalBasso, FORI_5.dalBasso + FORI_5.passo]; // 6 e 18
  const pezziPiastrina = [
    {
      ...tavola({ id: 'piastrina', nome: 'Piastrina con tre fori', l: PIASTRINA.l, h: PIASTRINA.h, s: S, ...metallo, tinta: 0 }),
      fori: [
        { x: xMezzo, y: yM8, d: M8_PIASTRINA.d, testo: `Foro M8 in mezzeria, a ${M8_PIASTRINA.dallAlto} mm dall'alto.` },
        { x: xMezzo, y: yFori[1], d: FORI_5.d, testo: `Due fori Ø${FORI_5.d} in mezzeria: uno a ${FORI_5.dalBasso} mm dal basso, l'altro ${FORI_5.passo} mm più su.` },
        { x: xMezzo, y: yFori[0], d: FORI_5.d, muto: true },
      ],
    },
  ];
  const quotePiastrina = [
    // A destra: il foro M8 dall'alto, i due fori Ø5 dal basso, l'altezza.
    quota('piastrina', [PIASTRINA.l, PIASTRINA.h, S], [xMezzo, yM8, S], DESTRA, 15),
    quota('piastrina', [xMezzo, yFori[1], S], [xMezzo, yFori[0], S], DESTRA, xMezzo + 15),
    quota('piastrina', [xMezzo, yFori[0], S], [PIASTRINA.l, 0, S], DESTRA, 15, { staccoTesto: 8 }),
    quota('piastrina', [PIASTRINA.l, 0, S], [PIASTRINA.l, PIASTRINA.h, S], DESTRA, 38),
    // A sinistra: il diametro dei due fori piccoli (sul foglio è la scritta «Φ5»).
    quota('piastrina', [xMezzo, yFori[1] - FORI_5.d / 2, S], [xMezzo, yFori[1] + FORI_5.d / 2, S], SINISTRA, xMezzo + 15, { prefisso: 'Ø' }),
    // Sotto: la larghezza; di lato: lo spessore.
    quota('piastrina', [0, 0, S], [PIASTRINA.l, 0, S], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piastrina', [PIASTRINA.l, 0, 0], [PIASTRINA.l, 0, S], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOTTO, dist: 15, staccoTesto: 9 } }),
  ];

  // --- Squadretta: l'ala con l'asola davanti (z da 27,5 a 32), il piede dietro di lei, sul banco. ---
  const zFronte = SQUADRETTA.piede; // 32
  const pPiede = SQUADRETTA.piede - S; // 27,5: quanto sporge il piede dall'ala
  const xSq = SQUADRETTA.l / 2;
  const yAsola = [ASOLA.dalBasso, ASOLA.dalBasso + ASOLA.lunghezza]; // 15 e 90: gli estremi dell'asola
  const rAsola = ASOLA.larghezza / 2;
  const zColmo = ASOLA_PIEDE.profonda; // 20: il colmo dell'arco, dal bordo libero (z = 0)
  const pezziSquadretta = [
    {
      ...tavola({ id: 'squadretta', nome: 'Squadretta a L con due asole', l: SQUADRETTA.l, h: SQUADRETTA.h, s: S, a: [0, 0, pPiede], ...metallo, tinta: 1 }),
      asole: [{ da: [xSq, yAsola[0] + rAsola], a: [xSq, yAsola[1] - rAsola], larghezza: ASOLA.larghezza }],
      misure: `${SQUADRETTA.l} × ${SQUADRETTA.h} mm, piede ${SQUADRETTA.piede} mm, spessore ${virgola(S)} mm`,
      dettagli: [
        `Sull'ala in piedi un'asola larga ${ASOLA.larghezza} mm e lunga ${ASOLA.lunghezza}, in mezzeria: comincia a ${ASOLA.dallAlto} mm dall'alto e finisce a ${ASOLA.dalBasso} mm dal basso.`,
        `Sul piede un'asola larga ${ASOLA_PIEDE.larghezza} mm, in mezzeria, aperta sul bordo libero e profonda ${ASOLA_PIEDE.profonda} mm.`,
      ],
    },
    {
      // Il piede visto dall'alto (il davanti in basso): l'asola esce dal bordo dietro.
      ...tavola({ id: 'squadretta-piede', nome: '', l: SQUADRETTA.l, h: pPiede, s: S, piano: 'sopra', ...metallo, tinta: 1 }),
      fori: [{ x: xSq, y: pPiede - (zColmo - rAsola), d: ASOLA_PIEDE.larghezza, asola: { verso: [0, 1], larghezza: ASOLA_PIEDE.larghezza }, muto: true }],
      nascosto: true,
    },
  ];
  const yCatena = [0, yAsola[0], yAsola[1], SQUADRETTA.h]; // 0, 15, 90, 100
  const quoteSquadretta = [
    // Di fronte: la larghezza dell'asola, la catena a sinistra, l'altezza, la larghezza.
    quota('squadretta', [xSq - rAsola, yAsola[1] - rAsola, zFronte], [xSq + rAsola, yAsola[1] - rAsola, zFronte], SOPRA, SQUADRETTA.h - yAsola[1] + rAsola + 15),
    ...yCatena.slice(1).map((y, i) => quota('squadretta', [0, yCatena[i], zFronte], [0, y, zFronte], SINISTRA, 15)),
    quota('squadretta', [SQUADRETTA.l, 0, zFronte], [SQUADRETTA.l, SQUADRETTA.h, zFronte], DESTRA, 15, { alt: { dir: DIETRO, dist: zFronte + 38 } }),
    quota('squadretta', [0, 0, zFronte], [SQUADRETTA.l, 0, zFronte], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    // Di lato: i due spessori.
    quota('squadretta', [SQUADRETTA.l, SQUADRETTA.h, pPiede], [SQUADRETTA.l, SQUADRETTA.h, zFronte], SOPRA, 15, { staccoTesto: 9 }),
    quota('squadretta-piede', [SQUADRETTA.l, 0, 0], [SQUADRETTA.l, S, 0], DIETRO, 15, { staccoTesto: 9 }),
    // Il piede dall'alto: la larghezza dell'asola aperta, la sua profondità, la lunghezza del piede.
    quota('squadretta-piede', [xSq - rAsola, S, 0], [xSq + rAsola, S, 0], DIETRO, 15),
    quota('squadretta-piede', [SQUADRETTA.l, S, 0], [xSq, S, zColmo], DESTRA, 15),
    quota('squadretta-piede', [SQUADRETTA.l, 0, 0], [SQUADRETTA.l, 0, zFronte], DESTRA, 38, { alt: { dir: SOTTO, dist: 15 } }),
  ];

  // --- Piastra a C: in piedi, l'incavo sul fianco sinistro. ---
  const xIncavo = INCAVO.profondo; // 25
  const yIncavo = [INCAVO.dalBasso, INCAVO.dalBasso + INCAVO.lungo]; // 30 e 120
  const xM8 = PIASTRA.l - M8_PIASTRA.dalFianco; // 38
  const yM8Piastra = PIASTRA.h - M8_PIASTRA.dallAlto; // 135
  const pezziPiastra = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra a C con foro M8', l: PIASTRA.l, h: PIASTRA.h, s: S, ...metallo, tinta: 2 }),
      contorno: [[0, 0], [PIASTRA.l, 0], [PIASTRA.l, PIASTRA.h], [0, PIASTRA.h], [0, yIncavo[1]], [xIncavo, yIncavo[1]], [xIncavo, yIncavo[0]], [0, yIncavo[0]]],
      fori: [{ x: xM8, y: yM8Piastra, d: M8_PIASTRA.d, testo: `Foro M8 a ${M8_PIASTRA.dalFianco} mm dal fianco dritto e a circa ${M8_PIASTRA.dallAlto} mm dall'alto (la seconda misura non è quotata).` }],
      dettagli: [`Sul fianco sinistro un incavo profondo ${INCAVO.profondo} mm e lungo ${INCAVO.lungo}, a ${INCAVO.dalBasso} mm dalle due teste.`],
    },
  ];
  const yCatenaPiastra = [0, yIncavo[0], yIncavo[1], PIASTRA.h]; // 0, 30, 120, 150
  const quotePiastra = [
    // Sopra: il foro M8 dal fianco dritto.
    quota('piastra', [xM8, yM8Piastra, S], [PIASTRA.l, PIASTRA.h, S], SOPRA, 15),
    // A sinistra: l'incavo; a destra: l'altezza.
    ...yCatenaPiastra.slice(1).map((y, i) => quota('piastra', [0, yCatenaPiastra[i], S], [0, y, S], SINISTRA, 15)),
    quota('piastra', [PIASTRA.l, 0, S], [PIASTRA.l, PIASTRA.h, S], DESTRA, 15),
    // Sotto: la profondità dell'incavo, il resto, la larghezza.
    quota('piastra', [0, 0, S], [xIncavo, yIncavo[0], S], SOTTO, 15),
    quota('piastra', [xIncavo, yIncavo[0], S], [PIASTRA.l, 0, S], SOTTO, 15),
    quota('piastra', [0, 0, S], [PIASTRA.l, 0, S], SOTTO, 38, { alt: { dir: DAVANTI, dist: 15 } }),
    // Di lato: lo spessore.
    quota('piastra', [PIASTRA.l, 0, 0], [PIASTRA.l, 0, S], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOTTO, dist: 15, staccoTesto: 9 } }),
    // Il foro M8 dall'alto: non quotato.
    quota('piastra', [PIASTRA.l, PIASTRA.h, S], [xM8, yM8Piastra, S], DESTRA, 38, { stimata: true }),
  ];

  const pezzi = [
    ...pezziPiastrina,
    ...pezziSquadretta.map((p) => sposta(p, POSTO.squadretta)),
    ...pezziPiastra.map((p) => sposta(p, POSTO.piastra)),
  ];
  const quote = [
    ...quotePiastrina,
    ...quoteSquadretta.map((q) => sposta(q, POSTO.squadretta)),
    ...quotePiastra.map((q) => sposta(q, POSTO.piastra)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'I tre pezzi sono disegnati staccati, senza dire come si montano né a che cosa servono. Qui sono in piedi come nelle viste frontali del foglio e scalati in diagonale, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio del disegno indica metallo: qui è reso come alluminio (lo spessore 4,5 fa pensare a piatto e angolare d\'acciaio, ma il foglio non lo dice).',
    `Piastrina: «M8» e «Φ5» sono scritti accanto ai fori con un richiamo curvo. «M8» indica una filettatura o un foro per vite M8, reso come foro passante Ø8: non è una quota. «Φ5» è il diametro dei due fori piccoli ed è riportato come quota, una volta sola. I tre fori sono disegnati in mezzeria (posizione non quotata).`,
    `Squadretta: le quote ${ASOLA.dallAlto}, ${ASOLA.lunghezza} e ${ASOLA.dalBasso} arrivano agli estremi tondi dell'asola, non ai centri degli archi; la quota ${ASOLA_PIEDE.profonda} va dal bordo libero del piede al colmo dell'arco dell'asola aperta. Le due asole sono disegnate in mezzeria (posizione non quotata).`,
    `Il piede della squadretta è quotato ${SQUADRETTA.piede}, spessore dell'ala compreso, ma è disegnato lungo circa 30 mm, quanto la larghezza: qui vale la quota scritta. Il piccolo raccordo all'interno dell'angolo non è modellato.`,
    `Piastra a C: la quota ${M8_PIASTRA.dalFianco} è la distanza del foro M8 dal fianco dritto; la sua distanza dall'alto non è quotata (circa ${M8_PIASTRA.dallAlto} mm, a metà del braccio da ${PIASTRA.h - yIncavo[1]}: stimata dal disegno).`,
  ];

  return { pezzi, quote, note };
}
