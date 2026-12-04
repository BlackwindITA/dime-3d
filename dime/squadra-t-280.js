// Foglio 24 — squadra a T: una traversa 280 × 80 × 9 e, sopra, un listello 80 × 280 × 9 messo di
// traverso, con due fori Ø30 sulla mezzeria (vista dall'alto e, sotto, frontale).
//
// La squadra è sdraiata sul banco: la traversa lungo x (y da 0 a 9), il listello sopra (y da 9 a 18)
// che va verso dietro. Il davanti (z = 280) è il bordo dove traversa e listello sono a filo.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'squadra-t-280';
export const foglio = '24';
export const nome = 'Squadra a T 280 con due fori';
export const descrizione = 'Traversa 280 × 80 × 9 con sopra un listello 80 × 280 × 9 a 90 mm da un\'estremità, con due fori Ø30 a 57 e 137 mm dal bordo.';

export const opzioni = [];

const S = 9; // spessore di traversa e listello
const TRAVERSA = { l: 280, p: 80 };
const LISTELLO = { l: 80, p: 280, x: 90 };
const FORI = { d: 30, dalBordo: 57, passo: 80 };
const TAGLIO = 20; // distanza della linea rossa dall'estremità destra: non quotata, letta dal disegno

export function costruisci() {
  const zFronte = LISTELLO.p; // 280
  const zTraversa = zFronte - TRAVERSA.p; // 200: bordo dietro della traversa
  const x0 = LISTELLO.x; // 90
  const x1 = x0 + LISTELLO.l; // 170
  const xFori = x0 + LISTELLO.l / 2; // 130
  const ySopra = 2 * S; // 18
  const zFori = [zFronte - FORI.dalBordo, zFronte - FORI.dalBordo - FORI.passo]; // 223 e 143

  const pezzi = [
    {
      ...tavola({ id: 'traversa', nome: 'Traversa', l: TRAVERSA.l, h: TRAVERSA.p, s: S, piano: 'sopra', a: [0, 0, zTraversa] }),
      misure: `${TRAVERSA.l} × ${TRAVERSA.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      fori: [{ x: xFori, y: FORI.dalBordo, d: FORI.d, testo: `Foro Ø${FORI.d} sotto quello del listello, a ${FORI.dalBordo} mm dal bordo davanti (che attraversi anche la traversa non è indicato).` }],
      dettagli: [`Sul braccio destro, a circa ${TAGLIO} mm dall'estremità, il disegno segna una linea rossa di taglio: non è modellata.`],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: LISTELLO.l, h: LISTELLO.p, s: S, piano: 'sopra', a: [x0, S, 0] }),
      misure: `${LISTELLO.l} × ${LISTELLO.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
      fori: [FORI.dalBordo, FORI.dalBordo + FORI.passo].map((y, i) => ({
        x: LISTELLO.l / 2,
        y,
        d: FORI.d,
        muto: i > 0,
        testo: `Due fori Ø${FORI.d} sulla mezzeria, a ${FORI.dalBordo} e ${FORI.dalBordo + FORI.passo} mm dal bordo davanti.`,
      })),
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

    // Dall'alto: profondità della traversa, lunghezza del listello, fori.
    quota('traversa', [TRAVERSA.l, S, zTraversa], [TRAVERSA.l, S, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('listello', [x1, ySopra, 0], [x1, ySopra, zFronte], DESTRA, TRAVERSA.l - x1 + 45, { alt: { dir: SOPRA, dist: 40 } }),
    quota('listello', [xFori, ySopra, zFronte], [xFori, ySopra, zFori[0]], SINISTRA, xFori + 20),
    quota('listello', [xFori, ySopra, zFori[0]], [xFori, ySopra, zFori[1]], SINISTRA, xFori + 20),
    quota('listello', [xFori - FORI.d / 2, ySopra, zFori[1]], [xFori + FORI.d / 2, ySopra, zFori[1]], DIETRO, zFori[1] + 18, { prefisso: 'Ø' }),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('traversa', [TRAVERSA.l - TAGLIO, S, zTraversa], [TRAVERSA.l, S, zTraversa], DIETRO, 18, { testo: `≈${TAGLIO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Sul braccio destro della traversa il disegno segna una linea rossa di taglio a circa ${TAGLIO} mm dall'estremità, cioè a circa ${TRAVERSA.l - TAGLIO - x1} mm dal bordo del listello (distanza non quotata, letta dal disegno: in arancione), e colora il legno solo fino a lì: è il punto dove l'utensile guidato dal listello rifila la traversa. Qui la traversa è intera, lunga ${TRAVERSA.l} come da quote.`,
    `Il foro Ø${FORI.d} più vicino al bordo cade sopra la traversa: il disegno non dice se la attraversa. Qui è passante in tutti e due i pezzi.`,
    'Il disegno non indica come sono uniti i due pezzi (colla o viti).',
    'Il foglio 26 mostra la stessa squadra con un solo foro e la linea di taglio inclinata a 45°.',
  ];

  return { pezzi, quote, note };
}
