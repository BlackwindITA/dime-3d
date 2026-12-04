// Foglio 95-100_1 — un piatto di metallo grigio 80 × 500 × 6, di fronte e di fianco. In cima un
// foro Ø44 col centro a 27 mm dalla testa, circondato da quattro fori Ø5; sotto, sull'asse, due
// fori M8 a 40 e 80 mm dal centro del foro grande. Sul bordo della testa, due piccole tacche.
//
// Il piatto è in piedi come nel foglio, largo lungo x e spesso lungo z, con i fori in alto:
// «Fronte» è la vista grande del foglio, «Lato» quella dello spessore.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'piatto-500-foro-44';
export const foglio = '95-100_1';
export const nome = 'Piatto 80 × 500 × 6 con foro Ø44';
export const descrizione = 'Piatto di metallo 80 × 500 × 6: in cima un foro Ø44 a 27 mm dalla testa con quattro fori Ø5 attorno, e sull\'asse due fori M8 a 40 mm l\'uno dall\'altro.';

export const opzioni = [];

const PIATTO = { l: 80, h: 500, s: 6 };
const FORO = { d: 44, dallAlto: 27 }; // centro; il bordo del foro resta a 5 mm dalla testa
const FORI_5 = { d: 5, x: 17, y: 20 }; // quanto distano dal centro del foro grande: non quotato, letto dal disegno
const M8 = { d: 8, passo: 40 };
const TACCA = { dalFianco: 10, larga: 9, fonda: 3 }; // non quotate: lette dal disegno

export function costruisci() {
  const zFronte = PIATTO.s;
  const xAsse = PIATTO.l / 2; // 40
  const yForo = PIATTO.h - FORO.dallAlto; // 473
  const yM8 = [yForo - M8.passo, yForo - 2 * M8.passo]; // 433 e 393
  const yFondo = PIATTO.h - TACCA.fonda; // 497
  const xTacche = [TACCA.dalFianco, TACCA.dalFianco + TACCA.larga, PIATTO.l - TACCA.dalFianco - TACCA.larga, PIATTO.l - TACCA.dalFianco]; // 10, 19, 61, 70
  const piccoli = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => [xAsse + sx * FORI_5.x, yForo + sy * FORI_5.y]);

  const pezzi = [
    {
      ...tavola({ id: 'piatto', nome: 'Piatto con foro Ø44', l: PIATTO.l, h: PIATTO.h, s: PIATTO.s, materiale: 'alluminio' }),
      contorno: [
        [0, 0], [PIATTO.l, 0], [PIATTO.l, PIATTO.h],
        [xTacche[3], PIATTO.h], [xTacche[3], yFondo], [xTacche[2], yFondo], [xTacche[2], PIATTO.h],
        [xTacche[1], PIATTO.h], [xTacche[1], yFondo], [xTacche[0], yFondo], [xTacche[0], PIATTO.h],
        [0, PIATTO.h],
      ],
      fori: [
        { x: xAsse, y: yForo, d: FORO.d, testo: `Foro Ø${FORO.d} sull'asse, col centro a ${FORO.dallAlto} mm dalla testa: il bordo del foro resta a ${FORO.dallAlto - FORO.d / 2} mm dalla testa.` },
        ...piccoli.map(([x, y], i) => ({
          x,
          y,
          d: FORI_5.d,
          ...(i ? { muto: true } : { testo: `Quattro fori Ø${FORI_5.d} attorno al foro grande, a circa ${FORI_5.x} mm dall'asse e ${FORI_5.y} mm sopra e sotto il centro (posizione non quotata).` }),
        })),
        { x: xAsse, y: yM8[0], d: M8.d, testo: `Due fori M8 sull'asse, a ${M8.passo} e ${2 * M8.passo} mm sotto il centro del foro grande.` },
        { x: xAsse, y: yM8[1], d: M8.d, muto: true },
      ],
      dettagli: [`Sul bordo della testa due tacche larghe circa ${TACCA.larga} mm e fonde circa ${TACCA.fonda}, a circa ${TACCA.dalFianco} mm dai fianchi (non quotate).`],
    },
  ];

  const quote = [
    // A sinistra: il foro grande dalla testa e il suo diametro.
    quota('piatto', [0, PIATTO.h, zFronte], [xAsse, yForo + FORO.d / 2, zFronte], SINISTRA, 15, { staccoTesto: 9 }),
    quota('piatto', [xAsse, yForo + FORO.d / 2, zFronte], [xAsse, yForo - FORO.d / 2, zFronte], SINISTRA, xAsse + 15, { prefisso: 'Ø' }),
    // In alto: il diametro dei quattro fori piccoli (sul foglio è la scritta «Φ5»).
    quota('piatto', [piccoli[0][0] - FORI_5.d / 2, piccoli[0][1], zFronte], [piccoli[0][0] + FORI_5.d / 2, piccoli[0][1], zFronte], SOPRA, PIATTO.h - piccoli[0][1] + 15, { prefisso: 'Ø' }),
    // A destra: il centro del foro grande dalla testa, i due M8, la lunghezza.
    quota('piatto', [PIATTO.l, PIATTO.h, zFronte], [xAsse, yForo, zFronte], DESTRA, 15),
    quota('piatto', [xAsse, yForo, zFronte], [xAsse, yM8[0], zFronte], DESTRA, xAsse + 15),
    quota('piatto', [xAsse, yM8[0], zFronte], [xAsse, yM8[1], zFronte], DESTRA, xAsse + 15),
    quota('piatto', [PIATTO.l, 0, zFronte], [PIATTO.l, PIATTO.h, zFronte], DESTRA, 42, { alt: { dir: DAVANTI, dist: 20 } }),
    // Sotto: l'asse dei fori e la larghezza.
    quota('piatto', [0, 0, zFronte], [xAsse, 0, zFronte], SOTTO, 15),
    quota('piatto', [xAsse, 0, zFronte], [PIATTO.l, 0, zFronte], SOTTO, 15),
    quota('piatto', [0, 0, zFronte], [PIATTO.l, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    // Di fianco: lo spessore.
    quota('piatto', [PIATTO.l, 0, 0], [PIATTO.l, 0, zFronte], SOTTO, 15, { staccoTesto: 9, alt: { dir: DESTRA, dist: 15, staccoTesto: 9 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 95-100 è in quattro fogli (questo è il primo): i pezzi sono disegnati staccati, senza dire come si montano né che attrezzo formano. Il grigio del disegno indica metallo: qui è reso come alluminio.',
    `Le quote 5, ${FORO.d} e ${FORO.dallAlto} descrivono lo stesso foro: ${FORO.d} è il diametro, ${FORO.dallAlto} la distanza del centro dalla testa, 5 quella del bordo.`,
    `«Φ5» è scritto con un richiamo curvo accanto a uno dei quattro fori piccoli: è il loro diametro, riportato come quota una volta sola. La loro posizione non è quotata: sono disegnati a circa ${FORI_5.x} mm dall'asse e ${FORI_5.y} mm sopra e sotto il centro del foro grande (misure stimate dal disegno).`,
    '«M8» indica una filettatura o un foro per vite M8: non è una quota. I due fori sono resi come fori passanti Ø8.',
    `Le due tacche sul bordo della testa non sono quotate né spiegate: larghezza (circa ${TACCA.larga} mm), profondità (circa ${TACCA.fonda} mm) e distanza dai fianchi (circa ${TACCA.dalFianco} mm) sono stimate dal disegno.`,
    `Lettura, non scritta sul foglio: la larghezza ${PIATTO.l} torna nell'incavo della base e tra i due listelli del piano del foglio 95-100_4, e nella mensola del piano del foglio 95-100_3; il passo ${M8.passo} dei due M8 è quello dei fori e delle asole dei pezzi del foglio 95-100_2.`,
  ];

  return { pezzi, quote, note };
}
