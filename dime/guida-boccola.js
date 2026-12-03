// Foglio 1 — piastrina 50 × 80 × 10 con finestra Ø22 e, dietro in alto, un blocco 50 × 20 × 30
// attraversato da una boccola Ø12/Ø10 (vista frontale, laterale e dall'alto).
//
// La piastrina è davanti (z da 30 a 40), il blocco le sta dietro (z da 0 a 30), a filo in alto:
// dalla finestra si vede lo spigolo basso del blocco, dove il disegno mette una tacca rossa.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'guida-boccola';
export const foglio = '1';
export const nome = 'Guida con boccola Ø10';
export const descrizione = 'Piastrina 50 × 80 × 10 con finestra Ø22 e blocco 50 × 20 × 30 attraversato da una boccola Ø12 con foro da 10.';

export const opzioni = [];

const PIASTRINA = { l: 50, h: 80, s: 10 };
const BLOCCO = { l: 50, h: 20, s: 30 };
const FINESTRA = 22;
const BOCCOLA = { esterno: 12, interno: 10 };

export function costruisci() {
  const zFronte = BLOCCO.s + PIASTRINA.s; // 40
  const yBlocco = PIASTRINA.h - BLOCCO.h; // 60: lo spigolo basso del blocco passa per il centro della finestra
  const xCentro = PIASTRINA.l / 2;
  const zBoccola = BLOCCO.s / 2;

  const pezzi = [
    {
      ...tavola({ id: 'piastrina', nome: 'Piastrina con finestra', l: PIASTRINA.l, h: PIASTRINA.h, s: PIASTRINA.s, a: [0, 0, BLOCCO.s] }),
      esploso: [0, 0, 0.6],
      fori: [{ x: xCentro, y: yBlocco, d: FINESTRA, testo: `Finestra Ø${FINESTRA} al centro, a ${BLOCCO.h} mm dall'alto.` }],
      montaggio: 'Davanti al blocco, a filo in alto e sui fianchi.',
    },
    {
      ...tavola({ id: 'blocco', nome: 'Blocco', l: BLOCCO.l, h: BLOCCO.s, s: BLOCCO.h, piano: 'sopra', a: [0, yBlocco, 0], materiale: 'legno' }),
      misure: `${BLOCCO.l} × ${BLOCCO.h} × ${BLOCCO.s} mm`,
      fori: [{ x: xCentro, y: BLOCCO.s / 2, d: BOCCOLA.esterno, testo: `Foro verticale Ø${BOCCOLA.esterno} al centro, per la boccola.` }],
      dettagli: ['Sullo spigolo basso davanti, in mezzeria, il disegno segna una tacca rossa: si vede dalla finestra.'],
    },
    {
      ...tondo({ id: 'boccola', nome: 'Boccola', d: BOCCOLA.esterno, lunghezza: BLOCCO.h, centro: [xCentro, yBlocco, zBoccola], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: BOCCOLA.interno, muto: true }],
      ferramenta: true,
      misure: `Ø${BOCCOLA.esterno} esterno, Ø${BOCCOLA.interno} interno`,
      esploso: [0, 0.8, 0],
      dettagli: ['La lunghezza non è quotata: qui è alta quanto il blocco (20 mm).'],
    },
  ];

  const quote = [
    quota('piastrina', [0, 0, zFronte], [PIASTRINA.l, 0, zFronte], SOTTO, 40, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('piastrina', [xCentro - FINESTRA / 2, yBlocco, zFronte], [xCentro + FINESTRA / 2, yBlocco, zFronte], SOTTO, yBlocco + 20, { prefisso: 'Ø' }),
    quota('piastrina', [PIASTRINA.l, 0, zFronte], [PIASTRINA.l, PIASTRINA.h, zFronte], DESTRA, 40, { alt: { dir: DAVANTI, dist: 40 } }),
    quota('blocco', [PIASTRINA.l, PIASTRINA.h, zFronte], [PIASTRINA.l, yBlocco, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastrina', [0, PIASTRINA.h, BLOCCO.s], [0, PIASTRINA.h, zFronte], SINISTRA, 15, { staccoTesto: 9, alt: { dir: SOPRA, dist: 15 } }),
    quota('blocco', [0, PIASTRINA.h, 0], [0, PIASTRINA.h, BLOCCO.s], SINISTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('boccola', [xCentro - BOCCOLA.interno / 2, PIASTRINA.h, zBoccola], [xCentro + BOCCOLA.interno / 2, PIASTRINA.h, zBoccola], SOPRA, 15, { prefisso: 'Ø', alt: { dir: DIETRO, dist: 28 } }),
    quota('boccola', [xCentro - BOCCOLA.esterno / 2, PIASTRINA.h, zBoccola], [xCentro + BOCCOLA.esterno / 2, PIASTRINA.h, zBoccola], SOPRA, 32, { prefisso: 'Ø', alt: { dir: DIETRO, dist: 45 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'La boccola è disegnata come un anello grigio Ø12 con foro da 10: con ogni probabilità guida una punta da 10 mm. La sua lunghezza non è quotata.',
    'La tacca rossa che il disegno segna sul blocco, al centro della finestra, non è modellata.',
    'La vista dall\'alto del disegno mostra solo il blocco (50 × 30), senza la piastrina.',
  ];

  return { pezzi, quote, note };
}
