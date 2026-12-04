// Foglio 31 — squadra a T lunga: una tavola 700 × 150 × 15 con una maniglia rossa sopra e un foro
// Ø30, e sotto, a filo con l'estremità destra, un listello 80 × 400 × 9 messo di traverso
// (vista dall'alto e, sotto, frontale).
//
// La squadra è sdraiata sul banco: il listello sta sotto (y da 0 a 9, z da 0 a 400, il davanti
// a 400), la tavola sopra (y da 9 a 24) lungo x, con z da 110 a 260: il listello sporge di 110
// dietro e di 140 davanti. La maniglia è avvitata sopra la tavola, vicino al bordo davanti.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';
import { contornoManiglia } from './ferramenta.js';

export const id = 'squadra-t-700';
export const foglio = '31';
export const nome = 'Squadra a T 700 con maniglia';
export const descrizione = 'Tavola 700 × 150 × 15 con maniglia e foro Ø30 e, sotto un\'estremità, un listello 80 × 400 × 9 di traverso che sporge 110 mm da una parte e 140 dall\'altra.';

export const opzioni = [];

const TAVOLA = { l: 700, p: 150, s: 15 };
const LISTELLO = { l: 80, p: 400, s: 9, dietro: 110, davanti: 140 };
const FORO = { d: 30, dalBordo: 23 }; // 23 dal bordo davanti della tavola e 23 dal bordo sinistro del listello
const MANIGLIA = { l: 155, dallaTesta: 250, h: 42, p: 28, piede: 27, dalDavanti: 9 }; // quotate solo lunghezza e distanza dalla testa
const TAGLIO = 20; // distanza della linea rossa dall'estremità dietro del listello: non quotata, letta dal disegno

export function costruisci() {
  const zDietro = LISTELLO.dietro; // 110: bordo dietro della tavola
  const zTavola = zDietro + TAVOLA.p; // 260: bordo davanti della tavola
  const zFronte = LISTELLO.p; // 400: estremità davanti del listello
  const yTavola = LISTELLO.s; // 9
  const ySopra = LISTELLO.s + TAVOLA.s; // 24
  const xListello = TAVOLA.l - LISTELLO.l; // 620
  const xForo = xListello + FORO.dalBordo; // 643
  const zForo = zTavola - FORO.dalBordo; // 237
  const xManiglia = TAVOLA.l - MANIGLIA.dallaTesta - MANIGLIA.l; // 295
  const zManiglia = zTavola - MANIGLIA.dalDavanti; // 251: faccia davanti della maniglia
  const testoForo = `Foro Ø${FORO.d} a ${FORO.dalBordo} mm dal bordo davanti della tavola e a ${FORO.dalBordo} mm dal bordo sinistro del listello: attraversa tavola e listello.`;

  const pezzi = [
    {
      ...tavola({ id: 'tavola', nome: 'Tavola', l: TAVOLA.l, h: TAVOLA.p, s: TAVOLA.s, piano: 'sopra', a: [0, yTavola, zDietro] }),
      misure: `${TAVOLA.l} × ${TAVOLA.p} × ${TAVOLA.s} mm`,
      fori: [{ x: xForo, y: FORO.dalBordo, d: FORO.d, testo: testoForo }],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello di traverso', l: LISTELLO.l, h: LISTELLO.p, s: LISTELLO.s, piano: 'sopra', a: [xListello, 0, 0] }),
      misure: `${LISTELLO.l} × ${LISTELLO.p} × ${LISTELLO.s} mm`,
      esploso: [0, -0.8, 0],
      fori: [{ x: FORO.dalBordo, y: LISTELLO.davanti + FORO.dalBordo, d: FORO.d, muto: true }],
      dettagli: [`A circa ${TAGLIO} mm dall'estremità dietro il disegno segna una linea rossa di taglio: non è modellata.`],
      montaggio: `Sotto la tavola, a squadra, a filo con la sua estremità destra: sporge di ${LISTELLO.dietro} mm dietro e di ${LISTELLO.davanti} mm davanti.`,
    },
    {
      ...tavola({ id: 'maniglia', nome: 'Maniglia a ponte', l: MANIGLIA.l, h: MANIGLIA.h, s: MANIGLIA.p, a: [xManiglia, ySopra, zManiglia - MANIGLIA.p], materiale: 'rosso' }),
      contorno: contornoManiglia(MANIGLIA.l, MANIGLIA.h, MANIGLIA.piede),
      ferramenta: true,
      misure: `${MANIGLIA.l} × circa ${MANIGLIA.p} mm, alta circa ${MANIGLIA.h} mm, due viti`,
      esploso: [0, 0.8, 0],
      montaggio: `Avvitata sopra la tavola, a ${MANIGLIA.dallaTesta} mm dall'estremità destra e a circa ${MANIGLIA.dalDavanti} mm dal bordo davanti.`,
    },
  ];

  const zQuote = zFronte - zTavola; // 140: per portare le quote oltre l'estremità davanti del listello
  const quote = [
    // Dall'alto, a destra: i tre tratti del listello e la sua lunghezza.
    quota('listello', [TAVOLA.l, yTavola, 0], [TAVOLA.l, yTavola, zDietro], DESTRA, 25, { alt: { dir: SOTTO, dist: yTavola + 20 } }),
    quota('tavola', [TAVOLA.l, ySopra, zDietro], [TAVOLA.l, ySopra, zTavola], DESTRA, 25, { alt: { dir: SOPRA, dist: MANIGLIA.h + 18 } }),
    quota('listello', [TAVOLA.l, yTavola, zTavola], [TAVOLA.l, yTavola, zFronte], DESTRA, 25, { alt: { dir: SOTTO, dist: yTavola + 20 } }),
    quota('listello', [TAVOLA.l, 0, 0], [TAVOLA.l, 0, zFronte], DESTRA, 60, { alt: { dir: SOTTO, dist: 45 } }),

    // Il foro: diametro, distanza dal bordo davanti della tavola e dal bordo sinistro del listello.
    quota('tavola', [xForo - FORO.d / 2, ySopra, zForo], [xForo + FORO.d / 2, ySopra, zForo], DIETRO, 60, { prefisso: 'Ø' }),
    quota('tavola', [xForo, ySopra, zForo], [xForo, ySopra, zTavola], SINISTRA, 56, { staccoTesto: 12 }),
    quota('listello', [xListello, yTavola, zForo], [xForo, yTavola, zForo], DAVANTI, FORO.dalBordo + 32, { staccoTesto: 10 }),

    // La maniglia: lunghezza e distanza dall'estremità destra.
    quota('maniglia', [xManiglia, ySopra, zManiglia], [xManiglia + MANIGLIA.l, ySopra, zManiglia], DAVANTI, MANIGLIA.dalDavanti + zQuote + 50, { alt: { dir: SOPRA, dist: MANIGLIA.h + 18 } }),
    quota('tavola', [xManiglia + MANIGLIA.l, ySopra, zTavola], [TAVOLA.l, ySopra, zTavola], DAVANTI, zQuote + 50, { alt: { dir: SOPRA, dist: MANIGLIA.h + 18 } }),

    // Di fronte (sul foglio, la vista in basso): spessori, larghezza del listello, lunghezza.
    quota('tavola', [TAVOLA.l, yTavola, zTavola], [TAVOLA.l, ySopra, zTavola], DESTRA, 20, { staccoTesto: 12, spostaTesto: 4 }),
    quota('listello', [TAVOLA.l, 0, zFronte], [TAVOLA.l, yTavola, zFronte], DESTRA, 20, { staccoTesto: 12, spostaTesto: -5 }),
    quota('listello', [xListello, 0, zFronte], [TAVOLA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 22 } }),
    quota('tavola', [0, yTavola, zTavola], [TAVOLA.l, yTavola, zTavola], SOTTO, yTavola + 42, { alt: { dir: DAVANTI, dist: zQuote + 78 } }),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('listello', [xListello, yTavola, 0], [xListello, yTavola, TAGLIO], SINISTRA, 20, { testo: `≈${TAGLIO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Sull'estremità dietro del listello il disegno segna una linea rossa di taglio a circa ${TAGLIO} mm dalla testa, cioè a circa ${LISTELLO.dietro - TAGLIO} mm dal bordo dietro della tavola (distanza non quotata, letta dal disegno: in arancione), e colora il legno solo fino a lì: è il punto dove l'utensile guidato dal bordo della tavola rifila il listello. Qui il listello è intero, lungo ${LISTELLO.p} come da quote (${LISTELLO.dietro} + ${TAVOLA.p} + ${LISTELLO.davanti}).`,
    `Il foro Ø${FORO.d} cade sopra il listello ed è disegnato vuoto: qui attraversa tavola e listello.`,
    `Della maniglia il disegno quota solo la lunghezza (${MANIGLIA.l}) e la distanza dall'estremità destra (${MANIGLIA.dallaTesta}): altezza (circa ${MANIGLIA.h}), larghezza (circa ${MANIGLIA.p}) e distanza dal bordo davanti (circa ${MANIGLIA.dalDavanti}) sono lette dal disegno. È disegnata rossa, con due viti a croce dall'alto.`,
    'Il disegno non indica come sono uniti tavola e listello (colla o viti).',
  ];

  return { pezzi, quote, note };
}
