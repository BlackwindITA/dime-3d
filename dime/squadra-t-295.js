// Foglio 28 — squadra a T con la traversa alta: un travetto 295 × 90 × 90 e, sopra, un listello
// 80 × 280 × 9 messo di traverso (vista dall'alto e, sotto, frontale).
//
// Il travetto è lungo x, alto 90 (y da 0 a 90) e profondo 90 (z da 190 a 280, il davanti a 280);
// il listello gli sta sopra (y da 90 a 99), a filo davanti, e va verso dietro.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'squadra-t-295';
export const foglio = '28';
export const nome = 'Squadra a T 295 con travetto 90 × 90';
export const descrizione = 'Travetto 295 × 90 × 90 con sopra un listello 80 × 280 × 9 a 90 mm da un\'estremità: restano 125 mm dall\'altra parte.';

export const opzioni = [];

const TRAVETTO = { l: 295, h: 90, p: 90 };
const LISTELLO = { l: 80, p: 280, s: 9, x: 90 };
const TAGLIO = { dallaTesta: 35, profondita: 66 }; // linea rossa: non quotata, letta dal disegno

export function costruisci() {
  const zFronte = LISTELLO.p; // 280
  const zTravetto = zFronte - TRAVETTO.p; // 190: faccia dietro del travetto
  const x0 = LISTELLO.x; // 90
  const x1 = x0 + LISTELLO.l; // 170
  const ySopra = TRAVETTO.h + LISTELLO.s; // 99
  const xTaglio = TRAVETTO.l - TAGLIO.dallaTesta; // 260

  const pezzi = [
    {
      ...tavola({ id: 'travetto', nome: 'Travetto', l: TRAVETTO.l, h: TRAVETTO.h, s: TRAVETTO.p, a: [0, 0, zTravetto], materiale: 'legno' }),
      esploso: [0, -0.4, 0],
      dettagli: [
        'Il disegno lo mostra 90 × 90 sia dall\'alto sia di fronte, senza giunzioni: è inteso come un pezzo pieno.',
        `A circa ${TAGLIO.dallaTesta} mm dalla testa destra il disegno segna una linea rossa di taglio che attraversa la faccia superiore e scende per circa ${TAGLIO.profondita} mm su quella davanti: non è modellata.`,
      ],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: LISTELLO.l, h: LISTELLO.p, s: LISTELLO.s, piano: 'sopra', a: [x0, TRAVETTO.h, 0] }),
      misure: `${LISTELLO.l} × ${LISTELLO.p} × ${LISTELLO.s} mm`,
      esploso: [0, 0.6, 0],
      montaggio: `Sopra il travetto, a squadra, a filo con la faccia davanti: lascia ${LISTELLO.x} mm a sinistra e ${TRAVETTO.l - x1} mm a destra.`,
    },
  ];

  const quote = [
    // Di fronte (sul foglio, la vista in basso): larghezze, altezza del travetto, spessore del listello.
    quota('travetto', [0, 0, zFronte], [x0, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('listello', [x0, 0, zFronte], [x1, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('travetto', [x1, 0, zFronte], [TRAVETTO.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('travetto', [0, 0, zFronte], [TRAVETTO.l, 0, zFronte], SOTTO, 42, { alt: { dir: DAVANTI, dist: 42 } }),
    quota('travetto', [TRAVETTO.l, 0, zFronte], [TRAVETTO.l, TRAVETTO.h, zFronte], DESTRA, 42, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('listello', [x1, TRAVETTO.h, zFronte], [x1, ySopra, zFronte], DESTRA, TRAVETTO.l - x1 + 20, { staccoTesto: 9 }),

    // Dall'alto: profondità del travetto e lunghezza del listello.
    quota('travetto', [TRAVETTO.l, TRAVETTO.h, zTravetto], [TRAVETTO.l, TRAVETTO.h, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 22 } }),
    quota('listello', [x1, ySopra, 0], [x1, ySopra, zFronte], DESTRA, TRAVETTO.l - x1 + 45, { alt: { dir: SOPRA, dist: 40 } }),

    // Non quotate: posizione e profondità della linea rossa di taglio, lette dal disegno.
    quota('travetto', [xTaglio, TRAVETTO.h, zTravetto], [TRAVETTO.l, TRAVETTO.h, zTravetto], DIETRO, 18, { testo: `≈${TAGLIO.dallaTesta}`, stimata: true }),
    quota('travetto', [xTaglio, TRAVETTO.h - TAGLIO.profondita, zFronte], [xTaglio, TRAVETTO.h, zFronte], DESTRA, TAGLIO.dallaTesta + 20, { testo: `≈${TAGLIO.profondita}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'La traversa è disegnata 295 × 90 sia dall\'alto sia di fronte, senza linee di giunzione né spessori quotati: è modellata come un travetto pieno 90 × 90. Se fosse fatta di due tavole a squadra, il disegno non lo dice.',
    `A circa ${TAGLIO.dallaTesta} mm dalla testa destra, cioè a circa ${xTaglio - x1} mm dal bordo del listello, il disegno segna una linea rossa di taglio larga circa 3 mm: attraversa tutta la faccia superiore del travetto e scende per circa ${TAGLIO.profondita} mm su quella davanti (misure non quotate, lette dal disegno: in arancione). È il solco che l'utensile guidato dal listello lascia nel travetto: non è modellato.`,
    'Il disegno non indica come sono uniti i due pezzi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
