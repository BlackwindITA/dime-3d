// Foglio 65-66 — battuta a L: una striscia da 3 alta 65 con un listello 15 × 20 incollato al piede,
// per tutta la lunghezza (vista frontale e di testa). In alto, a circa 4 mm dal bordo, una linea
// rossa di taglio. La lunghezza non è quotata.
//
// La battuta è in piedi, lunga lungo x: la striscia dietro (z da 0 a 3), il listello davanti (z da
// 3 a 18), come nella vista frontale del foglio, dove si vede lo spigolo alto del listello. La
// vista di testa del foglio ha la striscia a sinistra: è «Lato» visto dall'altra parte.
import { DAVANTI, DESTRA, SINISTRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'battuta-l-65';
export const foglio = '65-66';
export const nome = 'Battuta a L alta 65';
export const descrizione = 'Striscia da 3 alta 65 con un listello 15 × 20 al piede, lunga circa 420 (lunghezza non quotata); una linea rossa di taglio a circa 4 mm dal bordo alto.';

export const opzioni = [];

const STRISCIA = { h: 65, s: 3 };
const LISTELLO = { h: 20, s: 15 };
const LUNGHEZZA = 420; // non quotata: ricavata in proporzione dal disegno
const TAGLIO = 4; // distanza della linea rossa dal bordo alto: non quotata, letta dal disegno

export function costruisci() {
  const zListello = STRISCIA.s; // 3
  const zFronte = STRISCIA.s + LISTELLO.s; // 18

  const pezzi = [
    {
      ...tavola({ id: 'striscia', nome: 'Striscia da 3', l: LUNGHEZZA, h: STRISCIA.h, s: STRISCIA.s }),
      misure: `circa ${LUNGHEZZA} × ${STRISCIA.h} × ${STRISCIA.s} mm`,
      esploso: [0, 0, -0.6],
      dettagli: [
        `La lunghezza non è quotata: circa ${LUNGHEZZA} mm, in proporzione dal disegno.`,
        `A circa ${TAGLIO} mm dal bordo alto il disegno segna una linea rossa di taglio per tutta la lunghezza: non è modellata.`,
      ],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: LUNGHEZZA, h: LISTELLO.h, s: LISTELLO.s, a: [0, 0, zListello], materiale: 'legno' }),
      misure: `circa ${LUNGHEZZA} × ${LISTELLO.h} × ${LISTELLO.s} mm`,
      montaggio: `Contro la striscia, a filo in basso e sulle teste: sopra il listello la striscia sale di ${STRISCIA.h - LISTELLO.h} mm.`,
    },
  ];

  const quote = [
    // Altezze, sulla testa destra.
    quota('listello', [LUNGHEZZA, 0, zFronte], [LUNGHEZZA, LISTELLO.h, zFronte], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('striscia', [LUNGHEZZA, LISTELLO.h, zListello], [LUNGHEZZA, STRISCIA.h, zListello], DESTRA, 15, { alt: { dir: DAVANTI, dist: LISTELLO.s + 15 } }),
    quota('striscia', [LUNGHEZZA, 0, zListello], [LUNGHEZZA, STRISCIA.h, zListello], DESTRA, 38, { alt: { dir: DAVANTI, dist: LISTELLO.s + 38 } }),

    // Spessori, sotto la testa destra.
    quota('striscia', [LUNGHEZZA, 0, 0], [LUNGHEZZA, 0, zListello], SOTTO, 15, { staccoTesto: 9, alt: { dir: DESTRA, dist: 15, staccoTesto: 9 } }),
    quota('listello', [LUNGHEZZA, 0, zListello], [LUNGHEZZA, 0, zFronte], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),

    // Non quotate: la lunghezza e la linea rossa di taglio.
    quota('listello', [0, 0, zFronte], [LUNGHEZZA, 0, zFronte], SOTTO, 20, { testo: `≈${LUNGHEZZA}`, stimata: true, alt: { dir: DAVANTI, dist: 20 } }),
    quota('striscia', [0, STRISCIA.h - TAGLIO, zListello], [0, STRISCIA.h, zListello], SINISTRA, 15, { testo: `≈${TAGLIO}`, stimata: true, staccoTesto: 14 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `La lunghezza non è quotata: in proporzione dal disegno è circa ${LUNGHEZZA} mm (in arancione).`,
    `In alto il disegno segna una linea rossa di taglio per tutta la lunghezza, a circa ${TAGLIO} mm dal bordo (distanza non quotata, letta dal disegno: in arancione), e colora il legno solo fino a lì: è il punto dove l'utensile rifila la striscia, che resta alta circa ${STRISCIA.h - TAGLIO} mm. Qui la striscia è intera, alta ${STRISCIA.h} come da quote.`,
    'Nella vista frontale del foglio si vede lo spigolo alto del listello, in quella di testa la striscia è a sinistra: qui il listello è davanti e la striscia dietro. Il profilo a L è lo stesso comunque lo si guardi.',
    'Il disegno non indica come sono uniti striscia e listello (colla o viti) né il materiale della striscia da 3.',
  ];

  return { pezzi, quote, note };
}
