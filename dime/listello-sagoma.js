// Listello forato 200 × 30 × 25 e sagoma a punta 130 × 125 × 15, disegnati sullo stesso foglio
// delle battute. Hanno la stessa foratura: due M6 a 100 mm, a 15 mm dal basso.
//
// I due pezzi sono affiancati e sfalsati in profondità, così non si coprono in nessuna vista.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'listello-sagoma';
export const foglio = '78-82_2';
export const nome = 'Listello forato e sagoma a punta';
export const descrizione = 'Listello 200 × 30 × 25 e sagoma a punta 130 × 125 × 15, con la stessa foratura: due M6 a 100 mm.';

export const opzioni = [];

const LISTELLO = { l: 200, h: 25, s: 30 };
const SAGOMA = { l: 130, h: 125, spalla: 60, s: 15, x: 270, z: 60 };

export function costruisci() {
  const foriM6 = (x1, x2) => [x1, x2].map((x) => ({ x, y: 15, d: 6, muto: true }));
  const zl = LISTELLO.s; // faccia davanti del listello
  const zs = SAGOMA.z + SAGOMA.s; // faccia davanti della sagoma
  const xs = SAGOMA.x;

  const pezzi = [
    {
      ...tavola({ id: 'listello', nome: 'Listello forato', l: LISTELLO.l, h: LISTELLO.h, s: LISTELLO.s, materiale: 'legno' }),
      fori: foriM6(50, 150),
      dettagli: ['Due fori M6 passanti a 100 mm l\'uno dall\'altro, centrati, a 15 mm dal basso.'],
    },
    {
      ...tavola({ id: 'sagoma', nome: 'Sagoma a punta', l: SAGOMA.l, h: SAGOMA.h, s: SAGOMA.s, a: [xs, 0, SAGOMA.z] }),
      contorno: [[0, 0], [SAGOMA.l, 0], [SAGOMA.l, SAGOMA.spalla], [SAGOMA.l / 2, SAGOMA.h], [0, SAGOMA.spalla]],
      fori: foriM6(15, SAGOMA.l - 15),
      dettagli: [
        'Fianchi dritti per 60 mm, poi due tagli che si incontrano in punta a 125 mm.',
        'Due fori M6 a 100 mm l\'uno dall\'altro, a 15 mm dal basso: la stessa foratura del listello.',
      ],
    },
  ];

  const quote = [
    // Listello.
    quota('listello', [0, 0, zl], [LISTELLO.l, 0, zl], SOTTO, 25, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('listello', [0, 0, zl], [0, LISTELLO.h, zl], SINISTRA, 20),
    quota('listello', [0, 0, zl], [50, 15, zl], SINISTRA, 42),
    quota('listello', [50, 15, zl], [150, 15, zl], SOPRA, 30),
    quota('listello', [LISTELLO.l, 0, 0], [LISTELLO.l, 0, zl], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOTTO, dist: 14 } }),

    // Sagoma.
    quota('sagoma', [xs, 0, zs], [xs + SAGOMA.l, 0, zs], SOTTO, 25, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('sagoma', [xs, 0, zs], [xs, SAGOMA.spalla, zs], SINISTRA, 20),
    quota('sagoma', [xs, 0, zs], [xs + SAGOMA.l / 2, SAGOMA.h, zs], SINISTRA, 42),
    quota('sagoma', [xs + 15, 15, zs], [xs + SAGOMA.l - 15, 15, zs], SOPRA, 130),
    quota('sagoma', [xs + SAGOMA.l, 0, zs], [xs + SAGOMA.l - 15, 15, zs], DESTRA, 20),
    quota('sagoma', [xs + SAGOMA.l, 0, SAGOMA.z], [xs + SAGOMA.l, 0, zs], SOTTO, 14, { staccoTesto: 8, alt: { dir: DESTRA, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'I due pezzi hanno la stessa foratura (due M6 a 100 mm, a 15 mm dal basso): con ogni probabilità la sagoma si avvita sul listello. Il disegno li mostra separati e non dice come si usano.',
    'Nel disegno sono sullo stesso foglio delle due battute: qui ogni parte ha la sua pagina.',
  ];

  return { pezzi, quote, note };
}
