// Foglio 32 — guida dritta lunga: una base 1200 × 150 × 15 e, sopra, lungo un bordo, un listello
// di battuta 1200 × 40 × 15 (vista dall'alto e, a destra, di testa).
//
// La guida è sdraiata sul banco: la base lungo x (y da 0 a 15, z da 0 a 150, il davanti a 150),
// il listello sopra (y da 15 a 30) a filo col bordo davanti (z da 110 a 150). Sul foglio la vista
// di testa è ribaltata di fianco a quella dall'alto, come nel foglio 27: lì il sopra è a sinistra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'guida-1200';
export const foglio = '32';
export const nome = 'Guida dritta 1200 con battuta';
export const descrizione = 'Base 1200 × 150 × 15 con sopra, a filo di un bordo, un listello di battuta 1200 × 40 × 15: restano 110 mm di base scoperta.';

export const opzioni = [];

const L = 1200; // lunghezza di base e listello
const S = 15; // spessore di base e listello
const BASE = { p: 150 };
const BATTUTA = { p: 40 };
const TAGLIO = 20; // distanza della linea rossa dal bordo dietro della base: non quotata, letta dal disegno

export function costruisci() {
  const zFronte = BASE.p; // 150
  const zBattuta = BASE.p - BATTUTA.p; // 110: bordo dietro del listello
  const ySopra = 2 * S; // 30

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: L, h: BASE.p, s: S, piano: 'sopra' }),
      misure: `${L} × ${BASE.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      dettagli: [`Lungo il bordo dietro, a circa ${TAGLIO} mm, il disegno segna una linea rossa di taglio per tutta la lunghezza: non è modellata.`],
    },
    {
      ...tavola({ id: 'battuta', nome: 'Listello di battuta', l: L, h: BATTUTA.p, s: S, piano: 'sopra', a: [0, S, zBattuta] }),
      misure: `${L} × ${BATTUTA.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
      montaggio: `Sopra la base, a filo col bordo davanti e con le teste: lascia scoperti ${zBattuta} mm di base.`,
    },
  ];

  const quote = [
    // Dall'alto: lunghezza, larghezza della base e i suoi due tratti (scoperto e sotto il listello).
    quota('base', [0, 0, zFronte], [L, 0, zFronte], SOTTO, 40, { alt: { dir: DAVANTI, dist: 40 } }),
    quota('base', [L, S, 0], [L, S, zBattuta], DESTRA, 30, { alt: { dir: SOPRA, dist: S + 22 } }),
    quota('battuta', [L, ySopra, zBattuta], [L, ySopra, zFronte], DESTRA, 30, { alt: { dir: SOPRA, dist: 22 } }),
    quota('base', [L, 0, 0], [L, 0, zFronte], DESTRA, 85, { alt: { dir: SOTTO, dist: 25 } }),

    // Di testa: i due spessori.
    quota('base', [L, 0, 0], [L, S, 0], DESTRA, 30, { staccoTesto: 16, spostaTesto: -14, alt: { dir: DIETRO, dist: 20, staccoTesto: 12, spostaTesto: 0 } }),
    quota('battuta', [L, S, zFronte], [L, ySopra, zFronte], DESTRA, 30, { staccoTesto: 16, spostaTesto: 14, alt: { dir: DAVANTI, dist: 20, staccoTesto: 12, spostaTesto: 0 } }),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('base', [0, S, 0], [0, S, TAGLIO], SINISTRA, 30, { staccoTesto: 28, testo: `≈${TAGLIO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Lungo il bordo libero della base il disegno segna una linea rossa di taglio a circa ${TAGLIO} mm dal bordo, cioè a circa ${zBattuta - TAGLIO} mm dal listello (distanza non quotata, letta dal disegno: in arancione), e colora il legno solo fino a lì: è il punto dove l'utensile guidato dal listello rifila la base. Qui la base è intera, larga ${BASE.p} come da quote (${zBattuta} + ${BATTUTA.p}).`,
    'Il foglio ha due sole viste: quella grande è letta come vista dall\'alto della guida sdraiata, quella piccola a destra come vista di testa ribaltata di fianco (col sopra a sinistra, come nel foglio 27). Lette invece come fronte e fianco, mostrano lo stesso oggetto in piedi sul bordo lungo, col listello davanti in basso: il solido è lo stesso.',
    'Il disegno non indica come sono uniti i due pezzi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
