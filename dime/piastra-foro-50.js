// Foglio 15-23_4, oggetto di destra — piastra 200 × 300 × 15 con un foro Ø50 a metà lunghezza,
// a 130 mm da un bordo lungo e a 70 dall'altro (vista di fianco e frontale).
//
// La piastra è sdraiata sul banco: la vista «Sopra» corrisponde a quella frontale del foglio,
// coi 200 mm lungo x e i 300 in profondità (il davanti a z = 300).
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'piastra-foro-50';
export const foglio = '15-23_4';
export const nome = 'Piastra 200 × 300 con foro Ø50';
export const descrizione = 'Piastra 200 × 300 × 15 con un foro Ø50 a metà dei 300 mm, a 130 mm da un bordo lungo e a 70 dall\'altro.';

export const opzioni = [];

const PIASTRA = { l: 200, p: 300, s: 15 };
const FORO = { d: 50, x: 130 };

export function costruisci() {
  const zFronte = PIASTRA.p;
  const zForo = PIASTRA.p / 2; // 150
  const ySopra = PIASTRA.s;

  const pezzi = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra', l: PIASTRA.l, h: PIASTRA.p, s: PIASTRA.s, piano: 'sopra' }),
      misure: `${PIASTRA.l} × ${PIASTRA.p} × ${PIASTRA.s} mm`,
      fori: [{ x: FORO.x, y: zForo, d: FORO.d, testo: `Foro passante Ø${FORO.d} a metà lunghezza, a ${FORO.x} mm dal bordo sinistro e ${PIASTRA.l - FORO.x} dal destro.` }],
    },
  ];

  const quote = [
    quota('piastra', [0, ySopra, zFronte], [FORO.x, ySopra, zForo], DAVANTI, 20),
    quota('piastra', [FORO.x, ySopra, zForo], [PIASTRA.l, ySopra, zFronte], DAVANTI, 20),
    quota('piastra', [0, ySopra, zFronte], [PIASTRA.l, ySopra, zFronte], DAVANTI, 45, { alt: { a: [0, 0, zFronte], b: [PIASTRA.l, 0, zFronte], dir: SOTTO, dist: 20 } }),
    quota('piastra', [PIASTRA.l, ySopra, 0], [FORO.x, ySopra, zForo], DESTRA, 20),
    quota('piastra', [FORO.x, ySopra, zForo], [PIASTRA.l, ySopra, zFronte], DESTRA, 20),
    quota('piastra', [PIASTRA.l, ySopra, 0], [PIASTRA.l, ySopra, zFronte], DESTRA, 45, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [FORO.x - FORO.d / 2, ySopra, zForo], [FORO.x + FORO.d / 2, ySopra, zForo], DIETRO, FORO.d / 2 + 15, { prefisso: 'Ø' }),
    quota('piastra', [0, 0, zFronte], [0, ySopra, zFronte], SINISTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna la piastra in piedi (200 di larghezza, 300 di altezza): qui è sdraiata, coi 300 mm in profondità.',
    'Sullo stesso foglio ci sono due rulli Ø47 e un disco portacuscinetto, che hanno una pagina a parte: il foro Ø50 lascia passare un rullo Ø47, ma il foglio non mostra come i pezzi si montano.',
  ];

  return { pezzi, quote, note };
}
