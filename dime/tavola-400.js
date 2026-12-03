// Tavola 400 × 400 con due guide dietro (vista frontale, laterale e posteriore).
//
// La tavola sta davanti (z da 15 a 30), i due listelli di guida dietro (z da 0 a 15).
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';
import { foriBaseFresa, NOTA_FORI_BASE } from './fresa.js';

export const id = 'tavola-400';
export const foglio = '73-75_1';
export const nome = 'Tavola 400 × 400 con guide';
export const descrizione = 'Tavola 400 × 400 con foro Ø30 e due asole, più due listelli di guida 20 × 332 sul retro. Spessore 15 mm.';

export const opzioni = [];

const S = 15;
const LATO = 400;
const GUIDA = { l: 20, h: 332 };
const LUCE_GUIDE = 90; // spazio tra i due listelli: non quotato, stimato (ci scorre una piastra larga 90)

export function costruisci() {
  const zRetro = S;
  const zFronte = S * 2;
  const xGuida1 = (LATO - LUCE_GUIDE) / 2 - GUIDA.l; // 135
  const xGuida2 = (LATO + LUCE_GUIDE) / 2; // 245
  const centro = [LATO / 2, LATO / 2];

  const pezzi = [
    {
      ...tavola({ id: 'guida-sx', nome: 'Guida sinistra', l: GUIDA.l, h: GUIDA.h, s: S, a: [xGuida1, 0, 0] }),
      esploso: [0, 0, -1],
      montaggio: `Sul retro, a filo in basso, a circa ${xGuida1} mm dal bordo (stimato).`,
    },
    {
      ...tavola({ id: 'guida-dx', nome: 'Guida destra', l: GUIDA.l, h: GUIDA.h, s: S, a: [xGuida2, 0, 0] }),
      esploso: [0, 0, -1],
      montaggio: `Sul retro, a filo in basso, a circa ${LUCE_GUIDE} mm dall'altra guida (stimato).`,
    },
    {
      ...tavola({ id: 'tavola', nome: 'Tavola', l: LATO, h: LATO, s: S, a: [0, 0, zRetro] }),
      fori: [{ x: centro[0], y: centro[1], d: 30, testo: 'Foro Ø30 al centro della tavola.' }, ...foriBaseFresa(centro[0], centro[1] - 5)],
      // Due asole larghe 10 che scendono di 80 mm dal bordo alto, a 100 mm dai lati.
      asole: [100, 300].map((x) => ({ da: [x, LATO - 80 + 5], a: [x, LATO + 20], larghezza: 10 })),
      dettagli: ['Due asole larghe 10 mm, profonde 80 mm dal bordo alto, a 100 mm dai due lati.', NOTA_FORI_BASE],
    },
  ];

  const quote = [
    // Sopra: larghezza delle asole e diametro del foro, poi la posizione delle asole.
    quota('tavola', [95, LATO, zFronte], [105, LATO, zFronte], SOPRA, 20, { staccoTesto: 10 }),
    quota('tavola', [295, LATO, zFronte], [305, LATO, zFronte], SOPRA, 20, { staccoTesto: 10 }),
    quota('tavola', [centro[0] - 15, centro[1], zFronte], [centro[0] + 15, centro[1], zFronte], SOPRA, 20, { prefisso: 'Ø', staccoTesto: 10 }),
    quota('tavola', [0, LATO, zFronte], [100, LATO, zFronte], SOPRA, 55, { alt: { dir: DAVANTI, dist: 30 } }),
    quota('tavola', [100, LATO, zFronte], [300, LATO, zFronte], SOPRA, 55, { alt: { dir: DAVANTI, dist: 30 } }),
    quota('tavola', [300, LATO, zFronte], [LATO, LATO, zFronte], SOPRA, 55, { alt: { dir: DAVANTI, dist: 30 } }),
    // Profondità delle asole.
    quota('tavola', [0, LATO, zFronte], [100, LATO - 80, zFronte], SINISTRA, 30),

    // Sotto: mezzeria, guide, larghezza totale.
    quota('tavola', [0, 0, zFronte], [centro[0], 0, zFronte], SOTTO, 25),
    quota('tavola', [centro[0], 0, zFronte], [LATO, 0, zFronte], SOTTO, 25),
    quota('guida-sx', [xGuida1, 0, 0], [xGuida1 + GUIDA.l, 0, 0], SOTTO, 50, { staccoTesto: 10 }),
    quota('guida-dx', [xGuida2, 0, 0], [xGuida2 + GUIDA.l, 0, 0], SOTTO, 50, { staccoTesto: 10 }),
    quota('guida-sx', [xGuida1 + GUIDA.l, 0, 0], [xGuida2, 0, 0], SOTTO, 50, { testo: `≈${LUCE_GUIDE}`, stimata: true }),
    quota('tavola', [0, 0, zFronte], [LATO, 0, zFronte], SOTTO, 80, { alt: { dir: DAVANTI, dist: 60 } }),

    // A destra: altezza delle guide e della tavola.
    quota('guida-dx', [xGuida2 + GUIDA.l, 0, 0], [xGuida2 + GUIDA.l, GUIDA.h, 0], DESTRA, LATO - xGuida2 - GUIDA.l + 30, { alt: { dir: [0, 0, -1], dist: 25 } }),
    quota('tavola', [LATO, 0, zFronte], [LATO, LATO, zFronte], DESTRA, 60, { alt: { dir: DAVANTI, dist: 25 } }),

    // Spessori.
    quota('tavola', [0, 0, zRetro], [0, 0, zFronte], SOTTO, 14, { staccoTesto: 8, alt: { dir: SINISTRA, dist: 15 } }),
    quota('guida-sx', [xGuida1, 0, 0], [xGuida1, 0, zRetro], SOTTO, 14, { staccoTesto: 8, alt: { dir: SINISTRA, dist: 15 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `La posizione dei due listelli non è quotata: lo spazio di ${LUCE_GUIDE} mm tra loro è stimato dall'immagine (in arancione), ed è la larghezza della piastra con asola che ci scorre in mezzo.`,
    'Il foro Ø30 è disegnato al centro della tavola, senza quote verticali.',
    NOTA_FORI_BASE,
  ];

  return { pezzi, quote, note };
}
