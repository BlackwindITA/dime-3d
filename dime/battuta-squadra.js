// Battuta a squadra — piastra orizzontale 260 × 60 con due asole, piastra verticale 200 × 50
// e tre nervature triangolari (vista dall'alto, frontale e laterale).
//
// La piastra verticale è dietro (z da 0 a 10), le nervature vengono in avanti. y dal piano d'appoggio.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'battuta-squadra';
export const foglio = '78-82_2';
export const nome = 'Battuta a squadra';
export const descrizione = 'Piastra 260 × 60 × 10 con due asole da 9, su una piastra verticale 200 × 50 × 10 con tre nervature da 15.';

export const opzioni = [];

const ASOLA = 9;
const NERVATURA = 15;
const C = { l: 260, p: 60, s: 10, h: 50 };

export function costruisci() {
  const xNervature = [30, C.l / 2 - NERVATURA / 2, C.l - 30 - NERVATURA];
  const yPiano = C.h + C.s; // faccia superiore della piastra
  const zc = C.p; // bordo davanti

  const pezzi = [
    {
      ...tavola({ id: 'verticale', nome: 'Piastra verticale', l: 200, h: C.h, s: C.s, a: [30, 0, 0] }),
      esploso: [0, 0, -0.6],
      montaggio: 'Sotto il bordo dietro della piastra orizzontale, a 30 mm dalle estremità.',
    },
    ...xNervature.map((x, i) => ({
      ...tavola({ id: `nervatura-${i + 1}`, nome: 'Nervature (3)', l: C.h, h: C.h, s: NERVATURA, piano: 'lato', a: [x, 0, C.s] }),
      contorno: [[0, C.h], [C.h, C.h], [C.h, 0]],
      misure: `triangolo ${C.h} × ${C.h}, spessore ${NERVATURA} mm`,
      montaggio: 'Contro la piastra verticale e sotto quella orizzontale: due a filo con le estremità della verticale, una al centro.',
      nascosto: i > 0,
    })),
    {
      ...tavola({ id: 'piastra', nome: 'Piastra orizzontale', l: C.l, h: C.p, s: C.s, piano: 'sopra', a: [0, C.h, 0] }),
      esploso: [0, 0.6, 0],
      asole: [15, C.l - 15].map((x) => ({ da: [x, 15], a: [x, C.p - 15], larghezza: ASOLA })),
      dettagli: ['Due asole larghe 9 mm, a 15 mm dalle estremità, lunghe 30 mm tra i centri (da 15 a 45 mm).'],
    },
  ];

  const quote = [
    // Vista da davanti.
    quota('piastra', [0, C.h, zc], [C.l, C.h, zc], SOTTO, C.h + 60, { alt: { dir: DAVANTI, dist: 75 } }),
    quota('piastra', [0, C.h, zc], [30, 0, zc], SOTTO, 35),
    quota('verticale', [30, 0, zc], [C.l - 30, 0, zc], SOTTO, 35),
    quota('piastra', [C.l - 30, 0, zc], [C.l, C.h, zc], SOTTO, 35),
    ...xNervature.map((x, i) => quota(`nervatura-${i + 1}`, [x, 0, zc], [x + NERVATURA, 0, zc], SOTTO, 10, { staccoTesto: 9 })),
    quota('piastra', [C.l, yPiano, zc], [C.l, C.h, zc], DESTRA, 20, { spostaTesto: -9 }),
    quota('verticale', [C.l, C.h, zc], [C.l - 30, 0, zc], DESTRA, 20),

    // In pianta: posizione e larghezza delle asole.
    quota('piastra', [0, yPiano, 0], [15, yPiano, 15], DIETRO, 20, { staccoTesto: 9 }),
    quota('piastra', [C.l - 15, yPiano, 15], [C.l, yPiano, 0], DIETRO, 20, { staccoTesto: 9 }),
    quota('piastra', [15 - ASOLA / 2, yPiano, C.p / 2], [15 + ASOLA / 2, yPiano, C.p / 2], DAVANTI, 50, { staccoTesto: 9 }),
    quota('piastra', [C.l - 15 - ASOLA / 2, yPiano, C.p / 2], [C.l - 15 + ASOLA / 2, yPiano, C.p / 2], DAVANTI, 50, { staccoTesto: 9 }),
    quota('piastra', [C.l, yPiano, 0], [C.l - 15, yPiano, 15], DESTRA, 35, { staccoTesto: 9 }),
    quota('piastra', [C.l - 15, yPiano, C.p - 15], [C.l, yPiano, C.p], DESTRA, 35, { staccoTesto: 9 }),

    // Di lato: profondità della piastra e spessore della verticale.
    quota('piastra', [0, yPiano, 0], [0, yPiano, C.p], SINISTRA, 20),
    quota('verticale', [30, 0, 0], [30, 0, C.s], SINISTRA, 15, { staccoTesto: 9, alt: { dir: SOTTO, dist: 12 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Nel disegno è sullo stesso foglio della battuta a 45°, del listello forato e della sagoma a punta: qui ognuno ha la sua pagina.',
  ];

  return { pezzi, quote, note };
}
