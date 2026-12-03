// Piastra con asola 90 × 300 e i suoi due accessori (cursore col perno, squadretta di battuta).
//
// La piastra è vista dal lato della fresa (z = 10); la scanalatura larga 20 è sulla faccia
// opposta (z = 0). Gli accessori sono disegnati di fianco, orientati come quando sono montati:
// la lama d'alluminio nella scanalatura, le viti che salgono nell'asola, perno e battuta in giù.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { foriBaseFresa, NOTA_FORI_BASE } from './fresa.js';

export const id = 'piastra-asola';
export const foglio = '71-72';
export const nome = 'Piastra con asola 90 × 300';
export const descrizione = 'Piastra 90 × 300 × 10 con asola e foro Ø36, più cursore col perno e squadretta di battuta in alluminio da 3 mm.';

export const opzioni = [];

const PIASTRA = { l: 90, h: 300, s: 10 };
const ASOLA = 7; // il disegno dice 6–8, secondo le viti usate
const PROFONDITA_SCANALATURA = 3; // non quotata: stimata, pari allo spessore della lama
const FORO_DAL_BASSO = 45; // centro del foro Ø36: non quotato, stimato
const LAMA = 3;
const VITE = { d: 6, lunghezza: 15 }; // sporgenza non quotata: stimata
const PERNO = { d: 4, lunghezza: 10 }; // sporgenza non quotata: stimata

export function costruisci() {
  const mezzo = PIASTRA.l / 2;
  const zFaccia = PIASTRA.s;
  const xCursore = 200; // bordo sinistro del cursore
  const xLegno = 290; // bordo sinistro della squadretta
  const xLama = xLegno + 80;
  const alto = PIASTRA.h;

  const vite = (nome, idVite, x, y, extra = {}) => ({
    ...tondo({ id: idVite, nome, d: VITE.d, lunghezza: VITE.lunghezza, centro: [x, y, LAMA], materiale: 'acciaio' }),
    ferramenta: true,
    esploso: [0, 0, 0.6],
    ...extra,
  });

  const pezzi = [
    {
      ...tavola({
        id: 'piastra',
        nome: 'Piastra',
        l: PIASTRA.l,
        h: PIASTRA.h,
        strati: [
          { s: PROFONDITA_SCANALATURA, tagli: [[[mezzo - 10, FORO_DAL_BASSO], [mezzo + 10, FORO_DAL_BASSO], [mezzo + 10, alto + 1], [mezzo - 10, alto + 1]]] },
          { s: PIASTRA.s - PROFONDITA_SCANALATURA },
        ],
      }),
      fori: [
        { x: mezzo, y: FORO_DAL_BASSO, d: 36, testo: `Foro Ø36 in mezzeria, a circa ${FORO_DAL_BASSO} mm dal basso (altezza stimata).` },
        ...foriBaseFresa(mezzo, FORO_DAL_BASSO + 5),
      ],
      asole: [{ da: [mezzo, 80], a: [mezzo, alto - 30], larghezza: ASOLA }],
      dettagli: [
        'Asola in mezzeria larga 6–8 mm (secondo le viti), lunga 190 mm tra i centri: da 80 mm dal basso a 30 mm dall\'alto.',
        `Sulla faccia opposta, scanalatura larga 20 mm dal bordo alto fino al foro, profonda circa ${PROFONDITA_SCANALATURA} mm (stimata): ci scorre la lama d'alluminio.`,
        NOTA_FORI_BASE,
      ],
    },

    // Cursore col perno, per fresare cerchi.
    {
      ...tavola({ id: 'cursore', nome: 'Cursore col perno', l: 20, h: 70, s: LAMA, a: [xCursore, alto - 70, 0], materiale: 'alluminio' }),
      ferramenta: true,
      dettagli: [
        'Lama d\'alluminio 20 × 3. Due viti M5–M6 a 10 e 40 mm dall\'alto, perno Ø4 a 5 mm dal basso, dal lato opposto alle viti.',
      ],
    },
    vite('Viti M5–M6 del cursore (2)', 'cursore-vite-1', xCursore + 10, alto - 10),
    vite('', 'cursore-vite-2', xCursore + 10, alto - 40, { nascosto: true }),
    {
      ...tondo({ id: 'perno', nome: 'Perno Ø4', d: PERNO.d, lunghezza: PERNO.lunghezza, centro: [xCursore + 10, alto - 65, -PERNO.lunghezza], materiale: 'acciaio' }),
      ferramenta: true,
      esploso: [0, 0, -0.6],
    },

    // Squadretta di battuta, per fresare paralleli a un bordo.
    {
      ...tavola({ id: 'battuta', nome: 'Battuta della squadretta', l: 180, h: 40, s: 10, a: [xLegno, alto - 100, -10] }),
      esploso: [0, 0, -0.6],
      montaggio: 'Si avvita sotto la lama con due viti, centrata: 80 mm di legno per parte.',
    },
    {
      ...tavola({ id: 'lama', nome: 'Lama della squadretta', l: 20, h: 100, s: LAMA, a: [xLama, alto - 100, 0], materiale: 'alluminio' }),
      ferramenta: true,
      dettagli: ['Lama d\'alluminio 20 × 3. Due viti M6 a 10 e 40 mm dall\'alto; i 40 mm in basso sono avvitati alla battuta.'],
    },
    vite('Viti M6 della squadretta (2)', 'lama-vite-1', xLama + 10, alto - 10),
    vite('', 'lama-vite-2', xLama + 10, alto - 40, { nascosto: true }),
  ];

  const xc = xCursore + 20; // bordo destro del cursore
  const xl = xLama + 20; // bordo destro della lama
  const xFine = xLegno + 180;

  const quote = [
    // Piastra.
    quota('piastra', [0, 0, zFaccia], [PIASTRA.l, 0, zFaccia], SOTTO, 45, { alt: { dir: DAVANTI, dist: 30 } }),
    quota('piastra', [mezzo - 18, FORO_DAL_BASSO, zFaccia], [mezzo + 18, FORO_DAL_BASSO, zFaccia], SOTTO, FORO_DAL_BASSO + 20, { prefisso: 'Ø' }),
    quota('piastra', [mezzo - ASOLA / 2, alto, zFaccia], [mezzo + ASOLA / 2, alto, zFaccia], SOPRA, 20, { testo: '6–8', staccoTesto: 10 }),
    quota('piastra', [mezzo - 10, alto, 0], [mezzo + 10, alto, 0], SOPRA, 48),
    quota('piastra', [PIASTRA.l, alto, zFaccia], [mezzo, alto - 30, zFaccia], DESTRA, 25),
    quota('piastra', [mezzo, alto - 30, zFaccia], [mezzo, 80, zFaccia], DESTRA, 70),
    quota('piastra', [mezzo, 80, zFaccia], [PIASTRA.l, 0, zFaccia], DESTRA, 25),
    quota('piastra', [PIASTRA.l, alto, zFaccia], [PIASTRA.l, 0, zFaccia], DESTRA, 55),
    quota('piastra', [0, 0, 0], [0, 0, zFaccia], SINISTRA, 15, { staccoTesto: 8, alt: { dir: SOTTO, dist: 14 } }),
    quota('piastra', [0, 0, zFaccia], [mezzo, FORO_DAL_BASSO, zFaccia], SINISTRA, 25, { testo: `≈${FORO_DAL_BASSO}`, stimata: true }),

    // Cursore col perno.
    quota('cursore', [xCursore, alto - 70, LAMA], [xc, alto - 70, LAMA], SOTTO, 25),
    quota('cursore', [xc, alto, LAMA], [xc - 10, alto - 10, LAMA], DESTRA, 25, { staccoTesto: 10 }),
    quota('cursore', [xc - 10, alto - 10, LAMA], [xc - 10, alto - 40, LAMA], DESTRA, 35),
    quota('cursore', [xc - 10, alto - 40, LAMA], [xc - 10, alto - 65, LAMA], DESTRA, 35),
    quota('cursore', [xc - 10, alto - 65, LAMA], [xc, alto - 70, LAMA], DESTRA, 25, { staccoTesto: 10 }),
    quota('cursore', [xc, alto, LAMA], [xc, alto - 70, LAMA], DESTRA, 55),
    quota('cursore', [xCursore + 10, alto - 67, LAMA], [xCursore + 10, alto - 63, LAMA], SINISTRA, 25, { prefisso: 'Ø', staccoTesto: 10 }),
    quota('cursore', [xCursore, alto, 0], [xCursore, alto, LAMA], SINISTRA, 15, { staccoTesto: 8, alt: { a: [xCursore, alto - 70, 0], b: [xCursore, alto - 70, LAMA], dir: SOTTO, dist: 14 } }),

    // Squadretta di battuta.
    quota('battuta', [xLegno, alto - 100, 0], [xLama, alto - 100, 0], SOTTO, 25),
    quota('lama', [xLama, alto - 100, LAMA], [xl, alto - 100, LAMA], SOTTO, 25),
    quota('battuta', [xl, alto - 100, 0], [xFine, alto - 100, 0], SOTTO, 25),
    quota('battuta', [xLegno, alto - 100, 0], [xFine, alto - 100, 0], SOTTO, 50, { alt: { dir: DAVANTI, dist: 30 } }),
    quota('lama', [xl, alto, LAMA], [xl - 10, alto - 10, LAMA], DESTRA, 105, { staccoTesto: 10 }),
    quota('lama', [xl - 10, alto - 10, LAMA], [xl - 10, alto - 40, LAMA], DESTRA, 115),
    quota('lama', [xl - 10, alto - 40, LAMA], [xl, alto - 60, LAMA], DESTRA, 105),
    quota('battuta', [xFine, alto - 60, 0], [xFine, alto - 100, 0], DESTRA, 25),
    quota('lama', [xl, alto, LAMA], [xl, alto - 100, LAMA], DESTRA, 135),
    quota('battuta', [xLegno, alto - 100, -10], [xLegno, alto - 100, 0], SINISTRA, 15, { staccoTesto: 8, alt: { dir: SOTTO, dist: 14 } }),
    quota('lama', [xLama, alto, 0], [xLama, alto, LAMA], SINISTRA, 15, { staccoTesto: 8, alt: { a: [xLama, alto - 100, 0], b: [xLama, alto - 100, LAMA], dir: SOTTO, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il cursore e la squadretta sono disegnati di fianco alla piastra e più indietro, orientati come quando sono montati: la lama nella scanalatura, le viti che salgono nell\'asola e si stringono dal lato della fresa.',
    `Non sono quotate, e sono quindi stimate: l'altezza del foro Ø36 (${FORO_DAL_BASSO} mm dal basso, in arancione), la profondità della scanalatura (${PROFONDITA_SCANALATURA} mm) e la sporgenza di viti e perno.`,
    NOTA_FORI_BASE,
    'Nel disegno i fori per la base della fresa sono svasati dal lato della scanalatura: qui sono fori semplici.',
  ];

  // Gli accessori stanno di fianco alla piastra e più indietro, così non si coprono in nessuna vista.
  const diCursore = new Set(['cursore', 'cursore-vite-1', 'cursore-vite-2', 'perno']);
  const diSquadretta = new Set(['battuta', 'lama', 'lama-vite-1', 'lama-vite-2']);
  const scarto = (idPezzo) => (diCursore.has(idPezzo) ? [0, 0, -70] : diSquadretta.has(idPezzo) ? [0, 0, -150] : null);

  return {
    pezzi: pezzi.map((p) => sposta(p, scarto(p.id))),
    quote: quote.map((q) => sposta(q, scarto(q.pezzo))),
    note,
  };
}
