// Foglio 40 — base 400 × 300 × 9 con sopra due sponde 400 × 60 × 30 lungo i bordi lunghi e
// sotto due listelli 20 × 12 lungo le teste; una linea rossa attraversa la base da una sponda
// all'altra (vista dall'alto, frontale e di fianco).
//
// La base è sdraiata: lunga 400 lungo x, profonda 300 (z da 0 a 300, il davanti a 300), sopra i
// due listelli (y da 0 a 12), quindi da y 12 a 21; le sponde le stanno sopra (y da 21 a 81),
// una dietro (z da 0 a 30) e una davanti (z da 270 a 300). La vista «Sopra» è quella grande del
// foglio, «Fronte» quella sotto di essa.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'slitta-sponde-400';
export const foglio = '40';
export const nome = 'Slitta 400 × 300 con due sponde e due listelli sotto';
export const descrizione = 'Base 400 × 300 × 9 con due sponde 400 × 60 × 30 sopra i bordi lunghi e due listelli 20 × 12 sotto le teste, a 360 mm l\'uno dall\'altro.';

export const opzioni = [];

const BASE = { l: 400, p: 300, s: 9 };
const SPONDA = { h: 60, s: 30 };
const LISTELLO = { l: 20, h: 12 };
// Linea rossa: non quotata, letta dal disegno. È larga circa 3 mm e sale nelle sponde.
const TAGLIO = { daSinistra: 210, nellaSponda: 34 };

export function costruisci() {
  const zFronte = BASE.p; // 300
  const yBase = LISTELLO.h; // 12
  const ySponde = yBase + BASE.s; // 21
  const ySopra = ySponde + SPONDA.h; // 81
  const zSponde = [0, BASE.p - SPONDA.s]; // 0 e 270
  const xListelli = [0, BASE.l - LISTELLO.l]; // 0 e 380
  const luce = BASE.l - 2 * LISTELLO.l; // 360: tra i due listelli
  const tra = BASE.p - 2 * SPONDA.s; // 240: tra le due sponde

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.p, s: BASE.s, piano: 'sopra', a: [0, yBase, 0] }),
      misure: `${BASE.l} × ${BASE.p} × ${BASE.s} mm`,
      dettagli: [`A circa ${TAGLIO.daSinistra} mm dalla testa sinistra il disegno segna una linea rossa di taglio da una sponda all'altra: non è modellata.`],
    },
    ...zSponde.map((z, i) => ({
      ...tavola({ id: `sponda-${i + 1}`, nome: 'Sponde (2)', l: BASE.l, h: SPONDA.h, s: SPONDA.s, a: [0, ySponde, z], materiale: 'legno' }),
      misure: `${BASE.l} × ${SPONDA.h} × ${SPONDA.s} mm`,
      esploso: [0, 0.6, 0],
      montaggio: `In piedi sopra la base, a filo dei due bordi lunghi: tra l'una e l'altra restano ${tra} mm.`,
      dettagli: [`Nella vista frontale la linea rossa sale nella sponda per circa ${TAGLIO.nellaSponda} mm.`],
      nascosto: i > 0,
    })),
    ...xListelli.map((x, i) => ({
      ...tavola({ id: `listello-${i + 1}`, nome: 'Listelli sotto la base (2)', l: LISTELLO.l, h: BASE.p, s: LISTELLO.h, piano: 'sopra', a: [x, 0, 0], materiale: 'legno' }),
      misure: `${LISTELLO.l} × ${LISTELLO.h} × ${BASE.p} mm`,
      esploso: [0, -0.6, 0],
      montaggio: `Sotto la base, a filo delle due teste e lunghi quanto la sua profondità: tra l'uno e l'altro restano ${luce} mm.`,
      nascosto: i > 0,
    })),
  ];

  // Le etichette di 9 e 12 sono vicine: si portano oltre la linea di misura e si scalano.
  const spessore = (sposta) => ({ staccoTesto: 12, spostaTesto: sposta, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: sposta } });
  const xD = BASE.l;
  const quote = [
    // Di fronte: lunghezza, listelli, altezze.
    quota('base', [0, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('listello-1', [0, 0, zFronte], [LISTELLO.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('listello-2', [xListelli[1], 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('sponda-2', [xD, ySponde, zFronte], [xD, ySopra, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('base', [xD, yBase, zFronte], [xD, ySponde, zFronte], DESTRA, 20, spessore(4)),
    quota('listello-2', [xD, 0, zFronte], [xD, yBase, zFronte], DESTRA, 20, spessore(-4)),

    // Dall'alto e di fianco: le due sponde e la profondità.
    quota('sponda-1', [xD, ySopra, 0], [xD, ySopra, SPONDA.s], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('base', [xD, ySopra, SPONDA.s], [xD, ySopra, zSponde[1]], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('sponda-2', [xD, ySopra, zSponde[1]], [xD, ySopra, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('base', [xD, ySopra, 0], [xD, ySopra, zFronte], DESTRA, 62, { alt: { dir: SOPRA, dist: 45 } }),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('base', [0, ySopra, 0], [TAGLIO.daSinistra, ySopra, 0], DIETRO, 20, { testo: `≈${TAGLIO.daSinistra}`, stimata: true, alt: { dir: SOPRA, dist: 20 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `A circa ${TAGLIO.daSinistra} mm dalla testa sinistra (distanza non quotata, letta dal disegno: in arancione) il disegno segna una linea rossa larga circa 3 mm, che in pianta va da una sponda all'altra e nella vista frontale attraversa la base e sale nella sponda per circa ${TAGLIO.nellaSponda} mm: è il taglio di una lama che esce da sotto. Come le altre linee rosse non è modellata.`,
    `Lettura del foglio: è una slitta per tagli a squadra, che scorre a cavallo di un piano largo ${luce} mm, guidata dai due listelli. Il piano per sega circolare del foglio 37 è largo proprio ${luce} mm e ha la lama a circa 190 mm da un fianco: qui la linea rossa è a circa ${TAGLIO.daSinistra - LISTELLO.l} mm dal listello di sinistra. Il foglio non ha testo: è una lettura.`,
    'La vista di fianco mostra i listelli come uno strato da 12 lungo tutta la profondità; quella frontale chiarisce che sono due, larghi 20, alle due teste.',
    'Il disegno non indica come sono uniti i pezzi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
