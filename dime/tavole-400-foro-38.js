// Foglio 84, fascia di mezzo — due tavole 400 × 160 × 20 con un foro Ø38 a 50 mm da una testa
// (il foglio ne disegna una per verso) e, tra le due, due tavole 185 × 120 × 20 senza fori, una
// sopra l'altra. Ogni pezzo è disegnato di piatto, con lo spessore in scorcio.
//
// I pezzi sono sdraiati sul banco, disposti come sul foglio: «Sopra» è la vista del foglio.
// x da sinistra a destra, z in profondità (il bordo dietro delle tavole grandi a z = 0).
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, quota, tavola } from './aiuti.js';

export const id = 'tavole-400-foro-38';
export const foglio = '84';
export const nome = 'Tavole 400 × 160 con foro Ø38 e tavole 185 × 120';
export const descrizione = 'Due tavole 400 × 160 × 20 con un foro Ø38 a 50 mm da una testa, a metà larghezza, e due tavole 185 × 120 × 20 senza fori.';

export const opzioni = [];

const S = 20;
const GRANDE = { l: 400, p: 160 };
const PICCOLA = { l: 185, p: 120 };
const FORO = { d: 38, dallaTesta: 50 };
// Disposizione sul banco, come sul foglio: non sono misure.
const STACCO = 100; // tra una colonna e l'altra
const Z_PICCOLE = [-120, 160]; // bordo dietro delle due tavole piccole: una dietro e una davanti alle grandi

export function costruisci() {
  const xPiccole = GRANDE.l + STACCO; // 500
  const xDestra = xPiccole + PICCOLA.l + STACCO; // 785
  const xFine = xDestra + GRANDE.l; // 1185
  const zFronte = GRANDE.p; // bordo davanti delle tavole grandi
  const zForo = GRANDE.p / 2; // 80
  const xForo = xFine - FORO.dallaTesta;
  const r = FORO.d / 2;

  // Il profilo di una tavola sdraiata si disegna visto dall'alto: x da sinistra, y dal bordo davanti.
  const grande = (idPezzo, x, xDelForo, extra) => ({
    ...tavola({ id: idPezzo, nome: 'Tavole con foro Ø38 (2)', l: GRANDE.l, h: GRANDE.p, s: S, piano: 'sopra', a: [x, 0, 0] }),
    fori: [{ x: xDelForo, y: GRANDE.p / 2, d: FORO.d, testo: `Foro passante Ø${FORO.d} a ${FORO.dallaTesta} mm da una testa, a metà larghezza (${GRANDE.p / 2} mm dai bordi).` }],
    ...extra,
  });
  const piccola = (idPezzo, z, extra) => ({
    ...tavola({ id: idPezzo, nome: 'Tavole senza fori (2)', l: PICCOLA.l, h: PICCOLA.p, s: S, piano: 'sopra', a: [xPiccole, 0, z] }),
    ...extra,
  });

  const pezzi = [
    grande('tavola-sx', 0, FORO.dallaTesta, { nome: '', nascosto: true }),
    piccola('tavola-piccola-1', Z_PICCOLE[0], {}),
    piccola('tavola-piccola-2', Z_PICCOLE[1], { nome: '', nascosto: true }),
    grande('tavola-dx', xDestra, GRANDE.l - FORO.dallaTesta, {
      dettagli: ['Il foglio ne disegna due, una col foro a sinistra e una col foro a destra: è la stessa tavola girata.'],
    }),
  ];

  const zPiccola = Z_PICCOLE[0] + PICCOLA.p; // bordo davanti della tavola piccola quotata
  const xPiccoleFine = xPiccole + PICCOLA.l;
  const quote = [
    // Tavola piccola (quella dietro): profondità a destra, lunghezza davanti, spessore.
    quota('tavola-piccola-1', [xPiccoleFine, S, zPiccola], [xPiccoleFine, S, Z_PICCOLE[0]], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('tavola-piccola-1', [xPiccole, S, zPiccola], [xPiccoleFine, S, zPiccola], DAVANTI, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('tavola-piccola-1', [xPiccole, 0, zPiccola], [xPiccole, S, zPiccola], SINISTRA, 20, { staccoTesto: 14 }),

    // Tavola grande di destra. Dietro: dal centro del foro alla testa.
    quota('tavola-dx', [xForo, S, zForo], [xFine, S, 0], DIETRO, 25),
    // A destra: il foro a metà larghezza.
    quota('tavola-dx', [xFine, S, 0], [xForo, S, zForo], DESTRA, 25),
    quota('tavola-dx', [xForo, S, zForo], [xFine, S, zFronte], DESTRA, 25),
    quota('tavola-dx', [xFine, S, 0], [xFine, S, zFronte], DESTRA, 70, { alt: { dir: SOPRA, dist: 20 } }),
    // Davanti: il diametro del foro e la lunghezza.
    quota('tavola-dx', [xForo - r, S, zForo], [xForo + r, S, zForo], DAVANTI, zFronte - zForo + 25, { prefisso: 'Ø' }),
    quota('tavola-dx', [xDestra, S, zFronte], [xFine, S, zFronte], DAVANTI, 70, { alt: { dir: SOPRA, dist: 20 } }),
    // Lo spessore.
    quota('tavola-dx', [xDestra, 0, zFronte], [xDestra, S, zFronte], SINISTRA, 20, { staccoTesto: 14 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio 84 è diviso da linee tratteggiate in tre fasce, senza dire se i pezzi vanno insieme: questa è la fascia di mezzo; le altre due hanno una pagina ciascuna, con la stessa sigla.',
    'I pezzi sono disegnati staccati: qui sono sdraiati sul banco, disposti come sul foglio, e le distanze tra loro non sono misure. Come si montano non è indicato.',
    'Il foglio quota una sola delle due tavole grandi (quella col foro a destra) e una sola delle due piccole: le altre sono disegnate uguali.',
  ];

  return { pezzi, quote, note };
}
