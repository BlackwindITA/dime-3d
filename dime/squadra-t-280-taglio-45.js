// Foglio 26 — squadra a T come quella del foglio 24, ma con un solo foro Ø30 e la linea rossa di
// taglio inclinata a 45° nello spessore: una traversa 280 × 80 × 9 e, sopra, un listello 80 × 280 × 9
// messo di traverso (vista dall'alto e, sotto, frontale).
//
// La squadra è sdraiata sul banco: la traversa lungo x (y da 0 a 9), il listello sopra (y da 9 a 18)
// che va verso dietro. Il davanti (z = 280) è il bordo dove traversa e listello sono a filo.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'squadra-t-280-taglio-45';
export const foglio = '26';
export const nome = 'Squadra a T 280 con taglio a 45°';
export const descrizione = 'Traversa 280 × 80 × 9 con sopra un listello 80 × 280 × 9 a 90 mm da un\'estremità e un foro Ø30 a 57 mm dal bordo; la linea di taglio sulla traversa è inclinata a 45° nello spessore.';

export const opzioni = [];

const S = 9; // spessore di traversa e listello
const TRAVERSA = { l: 280, p: 80 };
const LISTELLO = { l: 80, p: 280, x: 90 };
const FORO = { d: 30, dalBordo: 57 };
const TAGLIO = { sopra: 29, sotto: 38 }; // distanze della linea rossa dall'estremità destra: non quotate, lette dal disegno

export function costruisci() {
  const zFronte = LISTELLO.p; // 280
  const zTraversa = zFronte - TRAVERSA.p; // 200: bordo dietro della traversa
  const x0 = LISTELLO.x; // 90
  const x1 = x0 + LISTELLO.l; // 170
  const xForo = x0 + LISTELLO.l / 2; // 130
  const ySopra = 2 * S; // 18
  const zForo = zFronte - FORO.dalBordo; // 223

  const pezzi = [
    {
      ...tavola({ id: 'traversa', nome: 'Traversa', l: TRAVERSA.l, h: TRAVERSA.p, s: S, piano: 'sopra', a: [0, 0, zTraversa] }),
      misure: `${TRAVERSA.l} × ${TRAVERSA.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      fori: [{ x: xForo, y: FORO.dalBordo, d: FORO.d, testo: `Foro Ø${FORO.d} sotto quello del listello, a ${FORO.dalBordo} mm dal bordo davanti (che attraversi anche la traversa non è indicato).` }],
      dettagli: [`Sul braccio destro il disegno segna una linea rossa di taglio inclinata a 45° nello spessore: in alto a circa ${TAGLIO.sopra} mm dall'estremità, in basso a circa ${TAGLIO.sotto}. Non è modellata.`],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: LISTELLO.l, h: LISTELLO.p, s: S, piano: 'sopra', a: [x0, S, 0] }),
      misure: `${LISTELLO.l} × ${LISTELLO.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
      fori: [{ x: LISTELLO.l / 2, y: FORO.dalBordo, d: FORO.d, testo: `Foro Ø${FORO.d} sulla mezzeria, a ${FORO.dalBordo} mm dal bordo davanti.` }],
      montaggio: `Sopra la traversa, a squadra, a filo col bordo davanti: lascia ${LISTELLO.x} mm a sinistra e ${TRAVERSA.l - x1} mm a destra.`,
    },
  ];

  const quote = [
    // Di fronte (sul foglio, la vista in basso): larghezze e spessori.
    quota('traversa', [0, 0, zFronte], [x0, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('listello', [x0, 0, zFronte], [x1, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('traversa', [x1, 0, zFronte], [TRAVERSA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('traversa', [0, 0, zFronte], [TRAVERSA.l, 0, zFronte], SOTTO, 42, { alt: { dir: DAVANTI, dist: 42 } }),
    quota('traversa', [TRAVERSA.l, 0, zFronte], [TRAVERSA.l, S, zFronte], DESTRA, 20, { staccoTesto: 9, spostaTesto: -3 }),
    quota('listello', [x1, S, zFronte], [x1, ySopra, zFronte], DESTRA, TRAVERSA.l - x1 + 20, { staccoTesto: 9, spostaTesto: 3 }),

    // Dall'alto: profondità della traversa, lunghezza del listello, foro.
    quota('traversa', [TRAVERSA.l, S, zTraversa], [TRAVERSA.l, S, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('listello', [x1, ySopra, 0], [x1, ySopra, zFronte], DESTRA, TRAVERSA.l - x1 + 45, { alt: { dir: SOPRA, dist: 40 } }),
    quota('listello', [xForo, ySopra, zFronte], [xForo, ySopra, zForo], SINISTRA, xForo + 20),
    quota('listello', [xForo - FORO.d / 2, ySopra, zForo], [xForo + FORO.d / 2, ySopra, zForo], DIETRO, zForo + 18, { prefisso: 'Ø' }),

    // Non quotata: la linea rossa di taglio sulla faccia superiore, letta dal disegno.
    quota('traversa', [TRAVERSA.l - TAGLIO.sopra, S, zTraversa], [TRAVERSA.l, S, zTraversa], DIETRO, 18, { testo: `≈${TAGLIO.sopra}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Sul braccio destro della traversa il disegno segna una linea rossa di taglio inclinata a 45° nello spessore, e colora il legno solo fino a lì: sulla faccia superiore è a circa ${TAGLIO.sopra} mm dall'estremità (in arancione), cioè a circa ${TRAVERSA.l - TAGLIO.sopra - x1} mm dal bordo del listello, su quella inferiore a circa ${TAGLIO.sotto} (distanze non quotate, lette dal disegno). È il punto dove l'utensile inclinato, guidato dal listello, rifila la traversa. Qui la traversa è intera, lunga ${TRAVERSA.l} come da quote.`,
    `Il foro Ø${FORO.d} cade sopra la traversa: il disegno non dice se la attraversa. Qui è passante in tutti e due i pezzi.`,
    'Il disegno non indica come sono uniti i due pezzi (colla o viti).',
    'È la stessa squadra del foglio 24, che ha due fori e la linea di taglio diritta.',
  ];

  return { pezzi, quote, note };
}
