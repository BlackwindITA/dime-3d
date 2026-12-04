// Foglio 84, fascia in alto — due tavolette 220 × 100 × 20 con un foro Ø38 a 50 mm da una testa
// (il foglio ne disegna una per verso) e, in mezzo, un blocco 105 × 81 × 40 con un foro Ø65,
// appoggiato su una base 105 × 20 × 40. Ogni pezzo è disegnato di fronte, con lo spessore in scorcio.
//
// I pezzi sono in piedi sul banco, in fila come sul foglio: «Fronte» è la vista del foglio. Lo
// spessore va verso dietro: la faccia davanti è quella a z maggiore.
import { DESTRA, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'tavolette-220-blocco-foro-65';
export const foglio = '84';
export const nome = 'Tavolette 220 × 100 con foro Ø38 e blocco con foro Ø65';
export const descrizione = 'Due tavolette 220 × 100 × 20 con un foro Ø38 a 50 mm da una testa e un blocco 105 × 81 × 40 con un foro Ø65 su una base 105 × 20 × 40.';

export const opzioni = [];

const TAVOLETTA = { l: 220, h: 100, s: 20 };
const FORO = { d: 38, dallaTesta: 50 };
const BLOCCO = { l: 105, h: 81, p: 40 };
const BASE = { h: 20 };
const FORO_BLOCCO = { d: 65, dallAlto: 49 };
const STACCO = 110; // tra un pezzo e l'altro, in fila: non è una misura

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const xBlocco = TAVOLETTA.l + STACCO; // 330
  const xDestra = xBlocco + BLOCCO.l + STACCO; // 545

  // --- Tavolette: quella di destra è descritta con l'angolo in (0, 0, 0), il foro verso destra. ---
  const zTavoletta = TAVOLETTA.s; // faccia davanti
  const xForo = TAVOLETTA.l - FORO.dallaTesta; // 170
  const yForo = TAVOLETTA.h / 2; // 50
  const tavoletta = (idPezzo, x, xDelForo, extra) => ({
    ...tavola({ id: idPezzo, nome: 'Tavolette con foro Ø38 (2)', l: TAVOLETTA.l, h: TAVOLETTA.h, s: TAVOLETTA.s, a: [x, 0, 0] }),
    fori: [{ x: xDelForo, y: yForo, d: FORO.d, testo: `Foro passante Ø${FORO.d} a ${FORO.dallaTesta} mm da una testa, a metà altezza (${yForo} mm dai bordi).` }],
    ...extra,
  });

  const quoteTavoletta = [
    // Sopra: dal centro del foro alla testa.
    quota('tavoletta-dx', [xForo, yForo, zTavoletta], [TAVOLETTA.l, TAVOLETTA.h, zTavoletta], SOPRA, 15),
    // A destra: il foro a metà altezza.
    quota('tavoletta-dx', [TAVOLETTA.l, TAVOLETTA.h, zTavoletta], [xForo, yForo, zTavoletta], DESTRA, 15),
    quota('tavoletta-dx', [xForo, yForo, zTavoletta], [TAVOLETTA.l, 0, zTavoletta], DESTRA, 15),
    quota('tavoletta-dx', [TAVOLETTA.l, 0, zTavoletta], [TAVOLETTA.l, TAVOLETTA.h, zTavoletta], DESTRA, 40),
    // Sotto: il diametro del foro e la lunghezza.
    quota('tavoletta-dx', [xForo - FORO.d / 2, yForo, zTavoletta], [xForo + FORO.d / 2, yForo, zTavoletta], SOTTO, yForo + 15, { prefisso: 'Ø' }),
    quota('tavoletta-dx', [0, 0, zTavoletta], [TAVOLETTA.l, 0, zTavoletta], SOTTO, 40),
    // Lo spessore.
    quota('tavoletta-dx', [0, TAVOLETTA.h, 0], [0, TAVOLETTA.h, zTavoletta], SINISTRA, 15, { staccoTesto: 10, alt: { dir: SOPRA, dist: 15, staccoTesto: 10 } }),
  ];

  // --- Blocco sulla sua base, con l'angolo in (0, 0, 0). ---
  const zBlocco = BLOCCO.p; // faccia davanti
  const ySopra = BASE.h + BLOCCO.h; // 101
  const xCentro = BLOCCO.l / 2; // 52,5
  const yCentro = ySopra - FORO_BLOCCO.dallAlto; // 52
  const r = FORO_BLOCCO.d / 2;
  const fianco = (BLOCCO.l - FORO_BLOCCO.d) / 2; // 20
  const oltre = FORO_BLOCCO.dallAlto + r - BLOCCO.h; // 0,5: di quanto il foro esce sotto il blocco

  const pezziBlocco = [
    {
      ...tavola({ id: 'blocco', nome: 'Blocco con foro Ø65', l: BLOCCO.l, h: BLOCCO.h, s: BLOCCO.p, a: [0, BASE.h, 0], materiale: 'legno' }),
      fori: [{
        x: xCentro,
        y: yCentro - BASE.h,
        d: FORO_BLOCCO.d,
        testo: `Foro passante Ø${FORO_BLOCCO.d} in mezzeria (${fianco} mm di legno per parte), col centro a ${FORO_BLOCCO.dallAlto} mm dall'alto: in basso arriva al filo del blocco (lo passa di ${virgola(oltre)} mm) e si apre sulla base.`,
      }],
      esploso: [0, 0.5, 0],
    },
    {
      ...tavola({ id: 'base', nome: 'Base del blocco', l: BLOCCO.l, h: BLOCCO.p, s: BASE.h, piano: 'sopra', materiale: 'legno' }),
      misure: `${BLOCCO.l} × ${BLOCCO.p} × ${BASE.h} mm`,
      montaggio: 'Sotto il blocco, a filo su tutti i lati: dal foro se ne vede la faccia superiore.',
    },
  ];

  const quoteBlocco = [
    // Sopra: i due fianchi e il foro.
    quota('blocco', [0, ySopra, zBlocco], [fianco, ySopra, zBlocco], SOPRA, 15),
    quota('blocco', [xCentro - r, yCentro, zBlocco], [xCentro + r, yCentro, zBlocco], SOPRA, FORO_BLOCCO.dallAlto + 15),
    quota('blocco', [BLOCCO.l - fianco, ySopra, zBlocco], [BLOCCO.l, ySopra, zBlocco], SOPRA, 15),
    // A destra: il centro del foro dall'alto, il blocco e la base.
    quota('blocco', [BLOCCO.l, ySopra, zBlocco], [xCentro, yCentro, zBlocco], DESTRA, 15),
    quota('blocco', [BLOCCO.l, BASE.h, zBlocco], [BLOCCO.l, ySopra, zBlocco], DESTRA, 40),
    quota('base', [BLOCCO.l, 0, zBlocco], [BLOCCO.l, BASE.h, zBlocco], DESTRA, 40),
    // Sotto: larghezza e profondità.
    quota('base', [0, 0, zBlocco], [BLOCCO.l, 0, zBlocco], SOTTO, 15),
    quota('base', [0, 0, 0], [0, 0, zBlocco], SINISTRA, 15, { alt: { dir: SOTTO, dist: 15 } }),
  ];

  const pezzi = [
    tavoletta('tavoletta-sx', 0, FORO.dallaTesta, { nome: '', nascosto: true }),
    ...pezziBlocco.map((p) => sposta(p, [xBlocco, 0, 0])),
    tavoletta('tavoletta-dx', xDestra, xForo, {
      dettagli: ['Il foglio ne disegna due, una col foro a sinistra e una col foro a destra: è la stessa tavoletta girata.'],
    }),
  ];

  const quote = [
    ...quoteBlocco.map((q) => sposta(q, [xBlocco, 0, 0])),
    ...quoteTavoletta.map((q) => sposta(q, [xDestra, 0, 0])),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio 84 è diviso da linee tratteggiate in tre fasce, senza dire se i pezzi vanno insieme: questa è la fascia in alto; le altre due hanno una pagina ciascuna, con la stessa sigla.',
    'I pezzi sono disegnati staccati: qui sono in piedi, in fila come sul foglio, e la distanza tra loro non è una misura. Come si montano non è indicato.',
    'Il foglio quota una sola delle due tavolette (quella col foro a destra): l\'altra è disegnata uguale, girata.',
    `Il foro Ø${FORO_BLOCCO.d} del blocco ha il centro a ${FORO_BLOCCO.dallAlto} mm dall'alto: con ${virgola(r)} mm di raggio arriva a ${virgola(FORO_BLOCCO.dallAlto + r)} mm, cioè ${virgola(oltre)} mm oltre gli ${BLOCCO.h} del blocco. Nel disegno il foro si ferma sulla base, di cui si vede la faccia superiore: qui il foro è solo nel blocco.`,
    `La profondità di ${BLOCCO.p} mm è quotata sulla base; il blocco è disegnato profondo uguale.`,
  ];

  return { pezzi, quote, note };
}
