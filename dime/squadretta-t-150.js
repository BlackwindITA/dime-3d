// Foglio 15-23_5, oggetto in alto a destra — squadretta a T: un traverso 150 × 20 × 20 sopra un
// montante 60 × 73 × 20, con una base 60 × 100 × 20 che parte dal piede del montante e porta
// un'asola da 8, e due nervature triangolari 30 × 30 spesse 10 (vista dall'alto, frontale e da destra).
//
// Traverso e montante sono davanti (z da 100 a 120), la base va verso dietro (z da 0 a 100).
import { DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'squadretta-t-150';
export const foglio = '15-23_5';
export const nome = 'Squadretta a T 150 con asola';
export const descrizione = 'Traverso 150 × 20 × 20 su un montante 60 × 73, con base 60 × 100 × 20 con asola da 8 lunga 50 e due nervature 30 × 30 da 10: alta 93 mm.';

export const opzioni = [];

const S = 20; // spessore di traverso, montante e base
const TRAVERSO = { l: 150 };
const MONTANTE = { l: 60, h: 73 };
const BASE = { p: 100 };
const ASOLA = { larghezza: 8, dalFondo: 30, lunghezza: 50 }; // tra i centri delle estremità tonde
const NERVATURA = { lato: 30, s: 10 };

export function costruisci() {
  const zMontante = BASE.p; // 100: faccia dietro del montante
  const zFronte = BASE.p + S; // 120
  const x0 = (TRAVERSO.l - MONTANTE.l) / 2; // 45
  const x1 = x0 + MONTANTE.l; // 105
  const xMezzo = TRAVERSO.l / 2; // 75
  const yTraverso = MONTANTE.h; // 73
  const ySopra = MONTANTE.h + S; // 93
  const zAsola = [ASOLA.dalFondo, ASOLA.dalFondo + ASOLA.lunghezza]; // 30 e 80
  const zNervatura = zMontante - NERVATURA.lato; // 70
  const yNervatura = S + NERVATURA.lato; // 50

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
      ...tavola({ id: 'traverso', nome: 'Traverso', l: TRAVERSO.l, h: S, s: S, a: [0, yTraverso, zMontante], materiale: 'legno' }),
      esploso: [0, 0.6, 0],
      montaggio: `Sopra il montante, centrato: sporge ${x0} mm per parte.`,
    },
    {
      ...tavola({ id: 'montante', nome: 'Montante', l: MONTANTE.l, h: MONTANTE.h, s: S, a: [x0, 0, zMontante] }),
      esploso: [0, 0, 0.6],
    },
    {
      ...tavola({ id: 'base', nome: 'Base con asola', l: MONTANTE.l, h: BASE.p, s: S, piano: 'sopra', a: [x0, 0, 0] }),
      misure: `${MONTANTE.l} × ${BASE.p} × ${S} mm`,
      asole: [{ da: [MONTANTE.l / 2, BASE.p - zAsola[1]], a: [MONTANTE.l / 2, BASE.p - zAsola[0]], larghezza: ASOLA.larghezza }],
      dettagli: [`Asola passante larga ${ASOLA.larghezza} mm in mezzeria: comincia a ${ASOLA.dalFondo} mm dall'estremità libera ed è lunga ${ASOLA.lunghezza} mm tra i centri delle estremità tonde.`],
      montaggio: 'Contro la faccia dietro del montante, a filo in basso.',
    },
    nervatura('nervatura-sx', x0),
    nervatura('nervatura-dx', x1 - NERVATURA.s, { nascosto: true }),
  ];

  const quote = [
    // Di fronte.
    quota('traverso', [0, yTraverso, zFronte], [TRAVERSO.l, yTraverso, zFronte], SOTTO, yTraverso + 45),
    quota('montante', [x0, 0, zFronte], [x1, 0, zFronte], SOTTO, 20),
    quota('traverso', [0, yTraverso, zFronte], [0, ySopra, zFronte], SINISTRA, 20),
    quota('montante', [x0, 0, zFronte], [0, yTraverso, zFronte], SINISTRA, 20),
    quota('traverso', [x1, 0, zFronte], [TRAVERSO.l, ySopra, zFronte], DESTRA, 20),

    // Di fianco: spessore del montante, lunghezza e spessore della base, nervatura.
    quota('montante', [x1, 0, zFronte], [x1, 0, zMontante], SOTTO, 20, { alt: { dir: DESTRA, dist: TRAVERSO.l - x1 + 20 } }),
    quota('base', [x1, 0, zMontante], [x1, 0, 0], SOTTO, 20, { alt: { dir: DESTRA, dist: TRAVERSO.l - x1 + 20 } }),
    quota('base', [x1, 0, 0], [x1, S, 0], DIETRO, 20),
    quota('nervatura-dx', [x1, yNervatura, zMontante], [x1, S, zNervatura], DIETRO, 25),
    quota('nervatura-dx', [x1, yNervatura, zMontante], [x1, S, zNervatura], SOPRA, 14),

    // Dall'alto: nervature e asola.
    quota('nervatura-sx', [x0, S, zNervatura], [x0 + NERVATURA.s, S, zNervatura], DIETRO, zNervatura + 20),
    quota('nervatura-dx', [x1 - NERVATURA.s, S, zNervatura], [x1, S, zNervatura], DIETRO, zNervatura + 20),
    quota('base', [xMezzo - ASOLA.larghezza / 2, S, zAsola[0]], [xMezzo + ASOLA.larghezza / 2, S, zAsola[0]], DIETRO, zAsola[0] + 20),
    quota('base', [x0, S, 0], [xMezzo, S, zAsola[0]], SINISTRA, 20),
    quota('base', [xMezzo, S, zAsola[0]], [xMezzo, S, zAsola[1]], SINISTRA, xMezzo - x0 + 20),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio non indica viti né il verso d\'uso: la squadretta è modellata come nella vista frontale, col traverso in alto.',
    `Le quote ${ASOLA.dalFondo} e ${ASOLA.lunghezza} dell'asola sono prese ai centri delle estremità tonde, come sul disegno: l'asola finisce a ${BASE.p - ASOLA.dalFondo - ASOLA.lunghezza} mm dal montante.`,
    'Il montante è disegnato centrato sotto il traverso: la sua posizione lungo il traverso non è quotata.',
    'Sullo stesso foglio ci sono una piastrina con due fori, una mensola con asola e un\'altra squadretta, che hanno ciascuna una pagina a parte.',
  ];

  return { pezzi, quote, note };
}
