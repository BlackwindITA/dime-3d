// Foglio 15-23_5, oggetto in basso a destra — squadretta: montante 70 × 140 × 20 con un foro Ø10
// sotto una rondella Ø35, base 70 × 60 × 20 con un altro foro Ø10 e due nervature triangolari
// 30 × 30 spesse 10 (vista dall'alto, frontale e da destra).
//
// Il montante è davanti (z da 60 a 80), in piedi; la base va verso dietro (z da 0 a 60).
import { DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'squadretta-rondella-140';
export const foglio = '15-23_5';
export const nome = 'Squadretta 70 × 140 con rondella Ø35';
export const descrizione = 'Montante 70 × 140 × 20 con foro Ø10 e rondella Ø35 a 40 mm dall\'alto, base 70 × 60 × 20 con foro Ø10 e due nervature 30 × 30 da 10: profonda 80 mm.';

export const opzioni = [];

const S = 20; // spessore di montante e base
const L = 70;
const MONTANTE = { h: 140, foroDallAlto: 40 };
const BASE = { p: 60, foroDalFondo: 35 };
const FORO = 10;
const RONDELLA = { d: 35, s: 3 }; // lo spessore non è quotato
const NERVATURA = { lato: 30, s: 10 };

export function costruisci() {
  const zMontante = BASE.p; // 60: faccia dietro del montante
  const zFronte = BASE.p + S; // 80
  const xMezzo = L / 2; // 35
  const yForo = MONTANTE.h - MONTANTE.foroDallAlto; // 100
  const zForo = BASE.foroDalFondo; // 35
  const zNervatura = zMontante - NERVATURA.lato; // 30
  const yNervatura = S + NERVATURA.lato; // 50
  const zRondella = zFronte + RONDELLA.s;

  const nervatura = (idPezzo, x, extra = {}) => ({
    // Vista da destra: u dal davanti. Un cateto contro il montante, l'altro sulla base.
    ...tavola({ id: idPezzo, nome: 'Nervature (2)', l: NERVATURA.lato, h: NERVATURA.lato, s: NERVATURA.s, piano: 'lato', a: [x, S, zNervatura], materiale: 'legno' }),
    contorno: [[0, 0], [NERVATURA.lato, 0], [0, NERVATURA.lato]],
    misure: `triangolo ${NERVATURA.lato} × ${NERVATURA.lato}, spessore ${NERVATURA.s} mm`,
    esploso: [0, 0.5, 0],
    montaggio: 'Nell\'angolo tra il montante e la base, a filo coi due fianchi.',
    ...extra,
  });

  const pezzi = [
    {
      ...tavola({ id: 'montante', nome: 'Montante', l: L, h: MONTANTE.h, s: S, a: [0, 0, zMontante] }),
      esploso: [0, 0, 0.5],
      fori: [{ x: xMezzo, y: yForo, d: FORO, testo: `Foro passante Ø${FORO} in mezzeria, a ${MONTANTE.foroDallAlto} mm dall'alto, sotto la rondella.` }],
    },
    {
      ...tavola({ id: 'base', nome: 'Base', l: L, h: BASE.p, s: S, piano: 'sopra' }),
      misure: `${L} × ${BASE.p} × ${S} mm`,
      fori: [{ x: xMezzo, y: BASE.p - zForo, d: FORO, testo: `Foro passante Ø${FORO} in mezzeria, a ${BASE.foroDalFondo} mm dal bordo dietro.` }],
      montaggio: 'Contro la faccia dietro del montante, a filo in basso.',
    },
    nervatura('nervatura-sx', 0),
    nervatura('nervatura-dx', L - NERVATURA.s, { nascosto: true }),
    {
      ...tondo({ id: 'rondella', nome: 'Rondella Ø35', d: RONDELLA.d, lunghezza: RONDELLA.s, centro: [xMezzo, yForo, zFronte], materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: FORO, muto: true }],
      ferramenta: true,
      misure: `Ø${RONDELLA.d}, foro Ø${FORO}`,
      esploso: [0, 0, 1],
      dettagli: [`Disco grigio con foro al centro, sulla faccia davanti del montante. Lo spessore (${RONDELLA.s} mm) non è quotato.`],
    },
  ];

  const quote = [
    // Di fronte.
    quota('montante', [0, 0, zFronte], [L, 0, zFronte], SOTTO, 20),
    quota('montante', [0, MONTANTE.h, zFronte], [xMezzo, yForo, zFronte], SINISTRA, 20),
    quota('montante', [xMezzo, yForo, zFronte], [0, 0, zFronte], SINISTRA, 20),
    quota('rondella', [xMezzo, yForo - RONDELLA.d / 2, zRondella], [xMezzo, yForo + RONDELLA.d / 2, zRondella], DESTRA, xMezzo + 20, { prefisso: 'Ø' }),
    quota('montante', [L, 0, zFronte], [L, MONTANTE.h, zFronte], DESTRA, 45),

    // Di fianco: spessore del montante, base, nervatura.
    quota('montante', [L, 0, zFronte], [L, 0, zMontante], SOTTO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('base', [L, 0, zMontante], [L, 0, 0], SOTTO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('base', [L, 0, zFronte], [L, 0, 0], SOTTO, 45, { alt: { dir: DESTRA, dist: 45 } }),
    quota('base', [L, 0, 0], [L, S, 0], DIETRO, 20),
    quota('nervatura-dx', [L, yNervatura, zMontante], [L, S, zNervatura], DIETRO, 12),
    quota('nervatura-dx', [L, yNervatura, zMontante], [L, S, zNervatura], SOPRA, 14),

    // Dall'alto: nervature e foro della base.
    quota('nervatura-sx', [0, S, zNervatura], [NERVATURA.s, S, zNervatura], DIETRO, zNervatura + 20),
    quota('nervatura-dx', [L - NERVATURA.s, S, zNervatura], [L, S, zNervatura], DIETRO, zNervatura + 20),
    quota('base', [xMezzo - FORO / 2, S, zForo], [xMezzo + FORO / 2, S, zForo], DIETRO, zForo + 20, { prefisso: 'Ø' }),
    quota('base', [0, S, 0], [xMezzo, S, zForo], SINISTRA, 20),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il disegno scrive una sola quota 10 per i due fori, con i richiami che dalla vista dall'alto scendono a quella frontale: vale per il foro della base e per quello del montante (qui è segnata sulla base).`,
    `Il disco grigio Ø${RONDELLA.d} attorno al foro del montante è inteso come una rondella appoggiata sulla faccia davanti: spessore e fissaggio non sono indicati.`,
    'I fori sono disegnati in mezzeria: la loro posizione in larghezza non è quotata.',
    'Sullo stesso foglio ci sono una piastrina con due fori, una mensola con asola e una squadretta a T, che hanno ciascuna una pagina a parte.',
  ];

  return { pezzi, quote, note };
}
