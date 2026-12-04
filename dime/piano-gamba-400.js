// Foglio 15-23_3, oggetto di destra — piano 400 × 170 × 15 su una gamba centrale: sotto il piano un
// traverso 70 × 170 × 20, sotto il traverso una tavola verticale alta 150 con una nervatura
// triangolare 150 × 150 (vista dall'alto, da sinistra e frontale).
//
// Il piano è in alto, lungo x; il davanti è a z = 170. La tavola verticale è dietro (z da 0 a 20),
// la nervatura le sta davanti, sul fianco sinistro, e sale fino al bordo davanti del traverso.
import { DAVANTI, DESTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'piano-gamba-400';
export const foglio = '15-23_3';
export const nome = 'Piano 400 × 170 su gamba con nervatura';
export const descrizione = 'Piano 400 × 170 × 15 su un traverso 70 × 170 × 20 e una gamba centrale alta 150, spessa 20, con nervatura triangolare 150 × 150: 185 mm in tutto.';

export const opzioni = [];

const PIANO = { l: 400, p: 170, s: 15 };
const TRAVERSO = { l: 70, s: 20 };
const GAMBA = { h: 150, s: 20 };
const NERVATURA = { lato: 150, s: 20 };

export function costruisci() {
  const zFronte = PIANO.p; // 170
  const xGamba = (PIANO.l - TRAVERSO.l) / 2; // 165
  const xNervatura = xGamba + NERVATURA.s; // 185
  const xFineGamba = xGamba + TRAVERSO.l; // 235
  const yTraverso = GAMBA.h; // 150
  const yPiano = GAMBA.h + TRAVERSO.s; // 170
  const ySopra = yPiano + PIANO.s; // 185

  const pezzi = [
    {
      ...tavola({ id: 'piano', nome: 'Piano', l: PIANO.l, h: PIANO.p, s: PIANO.s, piano: 'sopra', a: [0, yPiano, 0] }),
      misure: `${PIANO.l} × ${PIANO.p} × ${PIANO.s} mm`,
      esploso: [0, 0.8, 0],
    },
    {
      ...tavola({ id: 'traverso', nome: 'Traverso', l: TRAVERSO.l, h: PIANO.p, s: TRAVERSO.s, piano: 'sopra', a: [xGamba, yTraverso, 0], materiale: 'legno' }),
      misure: `${TRAVERSO.l} × ${PIANO.p} × ${TRAVERSO.s} mm`,
      esploso: [0, 0.4, 0],
      montaggio: `Sotto il piano, al centro (${xGamba} mm per parte), per tutta la profondità.`,
    },
    {
      ...tavola({ id: 'gamba', nome: 'Gamba', l: TRAVERSO.l, h: GAMBA.h, s: GAMBA.s, a: [xGamba, 0, 0], materiale: 'legno' }),
      montaggio: 'In piedi sotto il traverso, a filo dietro.',
    },
    {
      // Vista da destra: u dal davanti. Il cateto alto corre sotto il traverso, quello verticale contro la gamba.
      ...tavola({ id: 'nervatura', nome: 'Nervatura', l: PIANO.p, h: GAMBA.h, s: NERVATURA.s, piano: 'lato', a: [xGamba, 0, 0], materiale: 'legno' }),
      contorno: [[NERVATURA.lato, 0], [NERVATURA.lato, GAMBA.h], [0, GAMBA.h]],
      misure: `triangolo ${NERVATURA.lato} × ${GAMBA.h}, spessore ${NERVATURA.s} mm`,
      esploso: [0, 0, 0.6],
      montaggio: `Davanti alla gamba, a filo col suo fianco sinistro: di fronte ne restano scoperti ${TRAVERSO.l - NERVATURA.s} mm.`,
    },
  ];

  const quote = [
    // Di fronte: larghezze, sotto.
    quota('piano', [0, yPiano, GAMBA.s], [xGamba, 0, GAMBA.s], SOTTO, 20),
    quota('nervatura', [xGamba, 0, GAMBA.s], [xNervatura, 0, GAMBA.s], SOTTO, 20),
    quota('gamba', [xNervatura, 0, GAMBA.s], [xFineGamba, 0, GAMBA.s], SOTTO, 20),
    quota('piano', [xFineGamba, 0, GAMBA.s], [PIANO.l, yPiano, GAMBA.s], SOTTO, 20),
    quota('piano', [0, yPiano, zFronte], [PIANO.l, yPiano, zFronte], SOTTO, yPiano + 45, { alt: { dir: DAVANTI, dist: 20 } }),

    // Di fronte: altezze, a destra.
    quota('piano', [PIANO.l, yPiano, zFronte], [PIANO.l, ySopra, zFronte], DESTRA, 20),
    quota('traverso', [xFineGamba, yTraverso, zFronte], [PIANO.l, yPiano, zFronte], DESTRA, 20),
    quota('gamba', [xFineGamba, 0, zFronte], [xFineGamba, yTraverso, zFronte], DESTRA, PIANO.l - xFineGamba + 20),
    quota('piano', [xFineGamba, 0, zFronte], [PIANO.l, ySopra, zFronte], DESTRA, 45),

    // Profondità.
    quota('piano', [PIANO.l, ySopra, 0], [PIANO.l, ySopra, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('gamba', [xGamba, 0, 0], [xGamba, 0, GAMBA.s], SOTTO, 20),
    quota('nervatura', [xGamba, 0, GAMBA.s], [xGamba, yTraverso, zFronte], SOTTO, 20),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Di fronte il disegno mostra, sotto il traverso, due fasce affiancate da ${NERVATURA.s} e da ${TRAVERSO.l - NERVATURA.s} mm: sono intese come la nervatura (spessa ${NERVATURA.s}) davanti a una gamba larga ${TRAVERSO.l}, quanto il traverso.`,
    'Il foglio non indica viti né fori, né a che cosa si fissa la gamba.',
    'Sullo stesso foglio ci sono anche la cassetta e il rullo Ø57, che hanno una pagina a parte.',
  ];

  return { pezzi, quote, note };
}
