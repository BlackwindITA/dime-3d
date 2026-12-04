// Foglio 43 — base 400 × 400 × 15 con al centro un ponte largo 150: due blocchi 150 × 52 × 52
// alle due teste e, sopra, una piastra 150 × 400 × 12 con una finestra lunga e quattro fori Ø5;
// sulla base, sotto la finestra, un perno Ø10 alto 10 (vista dall'alto, di fianco e frontale).
//
// La base è sdraiata: larga 400 lungo x, profonda 400 (z da 0 a 400, il davanti a 400). Le due
// viti M8 della piastra sono dietro. «Sopra» è la vista grande del foglio, «Fronte» quella sotto.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'piano-ponte-400';
export const foglio = '43';
export const nome = 'Piano 400 × 400 con ponte da 150 e perno Ø10';
export const descrizione = 'Base 400 × 400 × 15 con due blocchi 150 × 52 × 52 che reggono una piastra 150 × 400 × 12 con finestra e quattro fori Ø5; sulla base un perno Ø10 alto 10.';

export const opzioni = [];

const BASE = { l: 400, p: 400, s: 15 };
const PONTE = { l: 150, x: 125 };
const BLOCCO = { p: 52, h: 52 };
const PIASTRA = { s: 12 };
const PERNO = { d: 10, h: 10, x: 245 }; // a metà profondità; la posizione lungo x è stimata
const SAGOMA = { dalDietro: 61, l: 122, p: 260 }; // rettangolo tratteggiato: quotato solo il 61
const FORO = 5;
// Non quotati, letti dal disegno: x dal fianco sinistro della piastra, z dal bordo dietro.
const FORI = [[53, 125], [141, 125], [141, 236], [45, 280]];
const FINESTRA = { x: 92, l: 38, da: 112.5, a: 287.5, raggio: 7 };
const VITI = { x: [31, 120], z: 30, d: 8, lunghezza: 40, chiave: 13, testa: 6, rondella: 22 };
const INSERTO = { x: 18, z: 335, d: 10 };
const TAGLIO = { da: 179, a: 221 }; // linea rossa, dal bordo dietro

/** Rettangolo con gli angoli tondi, tra (x0, y0) e (x1, y1). */
function rettangoloTondo(x0, y0, x1, y1, r, passi = 8) {
  const centri = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]];
  return centri.flatMap(([cx, cy, inizio]) =>
    Array.from({ length: passi + 1 }, (_, i) => {
      const angolo = ((inizio + (i * 90) / passi) * Math.PI) / 180;
      return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
    }),
  );
}

export function costruisci() {
  const zFronte = BASE.p; // 400
  const yBlocchi = BASE.s; // 15
  const yPiastra = yBlocchi + BLOCCO.h; // 67
  const ySopra = yPiastra + PIASTRA.s; // 79
  const xDx = PONTE.x + PONTE.l; // 275
  const zMezzo = BASE.p / 2; // 200
  const luce = (BASE.p - 2 * BLOCCO.p) / 2; // 148
  const zBlocchi = [0, BASE.p - BLOCCO.p];
  // Nei pezzi sdraiati il profilo si disegna dall'alto, col davanti in basso: y = profondità − z.
  const daDietro = (z, profondita = BASE.p) => profondita - z;

  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ({ ...pezzo, nome: '', ferramenta: true, nascosto: true });

  const vite = (n, x) => [
    ferro({
      ...tondo({ id: `vite-${n}`, nome: 'Viti M8 con rondella (2)', d: VITI.d, lunghezza: VITI.lunghezza, centro: [PONTE.x + x, ySopra - VITI.lunghezza, VITI.z], asse: 'y', materiale: 'acciaio' }),
      misure: `M8, circa ${VITI.lunghezza} mm sotto testa`,
      esploso: [0, 1.2, 0],
      montaggio: `Dall'alto, attraverso la piastra, nel blocco dietro: a circa ${VITI.z} mm dal bordo dietro e a circa ${VITI.x[0]} mm dai fianchi della piastra.`,
      nascosto: n > 1,
    }),
    muto({ ...tondo({ id: `vite-${n}-rondella`, d: VITI.rondella, lunghezza: 2, centro: [PONTE.x + x, ySopra, VITI.z], asse: 'y', materiale: 'acciaio' }), esploso: [0, 1.2, 0] }),
    muto({
      ...tondo({ id: `vite-${n}-testa`, d: VITI.chiave, lunghezza: VITI.testa, centro: [PONTE.x + x, ySopra + 2, VITI.z], asse: 'y', materiale: 'acciaio' }),
      contorno: contornoEsagono(VITI.chiave),
      esploso: [0, 1.2, 0],
    }),
  ];

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.p, s: BASE.s, piano: 'sopra' }),
      misure: `${BASE.l} × ${BASE.p} × ${BASE.s} mm`,
      esploso: [0, -0.5, 0],
    },
    ...zBlocchi.map((z, i) => ({
      ...tavola({ id: `blocco-${i + 1}`, nome: 'Blocchi (2)', l: PONTE.l, h: BLOCCO.p, s: BLOCCO.h, piano: 'sopra', a: [PONTE.x, yBlocchi, z], materiale: 'legno' }),
      fori: i === 0 ? VITI.x.map((x) => ({ x, y: daDietro(VITI.z, BLOCCO.p), d: VITI.d, muto: true })) : [],
      misure: `${PONTE.l} × ${BLOCCO.p} × ${BLOCCO.h} mm`,
      montaggio: `Sulla base, al centro della larghezza (${PONTE.x} mm per parte), a filo dietro e davanti: tra l'uno e l'altro restano ${2 * luce} mm.`,
      nascosto: i > 0,
    })),
    {
      ...tavola({ id: 'piastra', nome: 'Piastra', l: PONTE.l, h: BASE.p, s: PIASTRA.s, piano: 'sopra', a: [PONTE.x, yPiastra, 0] }),
      misure: `${PONTE.l} × ${BASE.p} × ${PIASTRA.s} mm`,
      esploso: [0, 0.7, 0],
      fori: [
        ...FORI.map(([x, z], i) => ({ x, y: daDietro(z), d: FORO, ...(i ? { muto: true } : { testo: `Quattro fori Ø${FORO}: a circa ${FORI.map(([fx, fz]) => `${fx} × ${fz}`).join(', ')} mm dal fianco sinistro e dal bordo dietro (posizioni lette dal disegno).` }) })),
        ...VITI.x.map((x, i) => ({ x, y: daDietro(VITI.z), d: VITI.d + 0.5, ...(i ? { muto: true } : { testo: `Due fori passanti per le viti M8, a circa ${VITI.z} mm dal bordo dietro e a circa ${VITI.x[0]} mm dai fianchi (posizioni lette dal disegno).` }) })),
        { x: INSERTO.x, y: daDietro(INSERTO.z), d: INSERTO.d, testo: `Foro per un inserto filettato M8, a circa ${INSERTO.x} mm dal fianco sinistro e ${BASE.p - INSERTO.z} mm dal bordo davanti (posizione letta dal disegno).` },
      ],
      tagli: [rettangoloTondo(FINESTRA.x, daDietro(FINESTRA.a), FINESTRA.x + FINESTRA.l, daDietro(FINESTRA.da), FINESTRA.raggio)],
      dettagli: [
        `Finestra con gli angoli tondi, circa ${FINESTRA.l} × ${FINESTRA.a - FINESTRA.da} mm, a metà profondità e a circa ${PONTE.l - FINESTRA.x - FINESTRA.l} mm dal fianco destro (stimata).`,
        `Un rettangolo tratteggiato ${SAGOMA.l} × ${SAGOMA.p} mm, a ${SAGOMA.dalDietro} mm dal bordo dietro e a filo del fianco destro, racchiude finestra e fori Ø${FORO}: non è modellato.`,
      ],
      montaggio: 'Sopra i due blocchi, a filo su tutti i lati.',
    },
    {
      ...tondo({ id: 'perno', nome: 'Perno', d: PERNO.d, lunghezza: PERNO.h, centro: [PERNO.x, yBlocchi, zMezzo], asse: 'y', materiale: 'legnoScuro' }),
      montaggio: `Sulla base, a metà profondità e a circa ${PERNO.x} mm dal fianco sinistro (stimato): sotto la finestra, in linea con la linea rossa.`,
    },
    ...vite(1, VITI.x[0]),
    ...vite(2, VITI.x[1]),
    ferro({
      ...tondo({ id: 'inserto', nome: 'Inserto filettato M8', d: INSERTO.d, lunghezza: PIASTRA.s, centro: [PONTE.x + INSERTO.x, yPiastra, INSERTO.z], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: 6.8, muto: true }],
      misure: 'M8',
      dettagli: ['Il disegno lo segna con un cerchio grigio e la scritta «M8», senza testa di vite: qui è un inserto nello spessore della piastra.'],
    }),
  ];

  const xForo = PONTE.x + FORI[1][0];
  const zForo = FORI[1][1];
  const quote = [
    // Larghezze, davanti.
    quota('base', [0, 0, zFronte], [PONTE.x, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [PONTE.x, 0, zFronte], [xDx, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('base', [xDx, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('base', [0, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),

    // Profondità, a destra: i due blocchi e la luce, divisa dall'asse del perno.
    quota('blocco-1', [BASE.l, 0, 0], [BASE.l, 0, BLOCCO.p], DESTRA, 25, { alt: { dir: SOTTO, dist: 20 } }),
    quota('base', [BASE.l, 0, BLOCCO.p], [BASE.l, 0, zMezzo], DESTRA, 25, { alt: { dir: SOTTO, dist: 20 } }),
    quota('base', [BASE.l, 0, zMezzo], [BASE.l, 0, zBlocchi[1]], DESTRA, 25, { alt: { dir: SOTTO, dist: 20 } }),
    quota('blocco-2', [BASE.l, 0, zBlocchi[1]], [BASE.l, 0, zFronte], DESTRA, 25, { alt: { dir: SOTTO, dist: 20 } }),
    quota('base', [BASE.l, 0, 0], [BASE.l, 0, zFronte], DESTRA, 55, { alt: { dir: SOTTO, dist: 45 } }),

    // Spessori.
    quota('base', [BASE.l, 0, zFronte], [BASE.l, yBlocchi, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocco-2', [xDx, yBlocchi, zFronte], [xDx, yPiastra, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [xDx, yPiastra, zFronte], [xDx, ySopra, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),

    // Rettangolo tratteggiato e fori Ø5, sulla piastra.
    quota('piastra', [xDx, ySopra, 0], [xDx, ySopra, SAGOMA.dalDietro], DESTRA, 18),
    quota('piastra', [xForo - FORO / 2, ySopra, zForo], [xForo + FORO / 2, ySopra, zForo], DIETRO, 22, { prefisso: 'Ø', staccoTesto: -9 }),

    // Perno: diametro e altezza.
    quota('perno', [PERNO.x, yBlocchi + PERNO.h, zMezzo - PERNO.d / 2], [PERNO.x, yBlocchi + PERNO.h, zMezzo + PERNO.d / 2], SOPRA, 14, { prefisso: 'Ø' }),
    quota('perno', [PERNO.x, yBlocchi, zMezzo + PERNO.d / 2], [PERNO.x, yBlocchi + PERNO.h, zMezzo + PERNO.d / 2], DAVANTI, 18),

    // Non quotata: la posizione del perno lungo la larghezza.
    quota('perno', [0, yBlocchi, zMezzo], [PERNO.x, yBlocchi, zMezzo], DAVANTI, zMezzo + 72, { testo: `≈${PERNO.x}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Del perno il foglio quota diametro (${PERNO.d}) e altezza (${PERNO.h}) e lo mette a metà profondità; la posizione lungo la larghezza non è quotata: letta dal disegno, è a circa ${PERNO.x} mm dal fianco sinistro della base (in arancione), cioè a circa ${xDx - PERNO.x} mm dal fianco destro della piastra.`,
    `Sopra il perno, nella finestra, il disegno segna una linea rossa lunga circa ${TAGLIO.a - TAGLIO.da} mm (da circa ${TAGLIO.da} a ${TAGLIO.a} mm dal bordo dietro), che passa per il suo asse: è la traccia di una lama. Come le altre linee rosse non è modellata.`,
    `La quota 61 va dal bordo dietro della piastra a un rettangolo tratteggiato di circa ${SAGOMA.l} × ${SAGOMA.p} mm, a filo del fianco destro, che racchiude la finestra e i quattro fori Ø${FORO}. Il foglio non dice che cosa sia e il rettangolo non è modellato. È largo quanto il canale del foglio 42 (${SAGOMA.l} mm) e la linea rossa gli corre a circa 31 mm da un bordo, come là: con ogni probabilità è l'ingombro della base dello stesso utensile, fissato alla piastra coi fori Ø${FORO} e con la lama che scende dalla finestra. È una lettura.`,
    `Non sono quotati, e sono quindi letti dal disegno: la finestra della piastra (circa ${FINESTRA.l} × ${FINESTRA.a - FINESTRA.da} mm), la posizione dei quattro fori Ø${FORO}, delle due viti M8 e del terzo punto «M8».`,
    'Le due scritte «M8» indicano una delle due viti a testa esagonale con rondella, dietro, e un cerchio grigio senza testa davanti a sinistra, in un punto dove sotto la piastra non c\'è il blocco: qui è reso come un inserto filettato nella piastra. A che cosa serva non è nel disegno.',
    'La vista frontale mostra il blocco davanti alto 52 tra base e piastra; il disegno non indica come sono uniti base e blocchi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
