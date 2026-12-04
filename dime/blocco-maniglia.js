// Foglio 2 — blocco 180 × 70 × 30 con una maniglia sopra e, su una testa, uno spezzone di
// profilo a L in alluminio 30 × 30 × 3 messo in piedi (vista dall'alto e frontale).
//
// Il blocco è sdraiato: lungo x, spesso 30 in altezza, profondo 70 (z da 0 a 70, il davanti a 70).
// Il profilo ha un lato contro la testa destra e l'altro che sporge di 30 mm.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';
import { contornoL, contornoManiglia, specchia } from './ferramenta.js';

export const id = 'blocco-maniglia';
export const foglio = '2';
export const nome = 'Blocco 180 × 70 con maniglia';
export const descrizione = 'Blocco 180 × 70 × 30 con maniglia sopra e, in testa, uno spezzone di profilo a L in alluminio 30 × 30 × 3 alto 30.';

export const opzioni = [];

const BLOCCO = { l: 180, h: 30, p: 70 };
const PROFILO = { lato: 30, s: 3 };
const MANIGLIA = { l: 140, h: 40, s: 21, dallaTesta: 30 }; // solo la distanza dalla testa è quotata
const PROFILO_DAL_DAVANTI = 12; // non quotato: letto dal disegno

export function costruisci() {
  const zFronte = BLOCCO.p;
  const xManiglia = BLOCCO.l - MANIGLIA.dallaTesta - MANIGLIA.l; // 10
  const zProfilo = zFronte - PROFILO_DAL_DAVANTI - PROFILO.lato; // faccia dietro del profilo

  const pezzi = [
    {
      ...tavola({ id: 'blocco', nome: 'Blocco', l: BLOCCO.l, h: BLOCCO.p, s: BLOCCO.h, piano: 'sopra', materiale: 'legno' }),
      misure: `${BLOCCO.l} × ${BLOCCO.p} × ${BLOCCO.h} mm`,
      dettagli: ['Sotto il blocco il disegno mostra una linea sottile, non quotata: può essere un foglio applicato alla faccia inferiore. Non è modellato.'],
    },
    {
      ...tavola({ id: 'maniglia', nome: 'Maniglia a ponte', l: MANIGLIA.l, h: MANIGLIA.h, s: MANIGLIA.s, a: [xManiglia, BLOCCO.h, (BLOCCO.p - MANIGLIA.s) / 2], materiale: 'plastica' }),
      contorno: contornoManiglia(MANIGLIA.l, MANIGLIA.h),
      ferramenta: true,
      misure: `circa ${MANIGLIA.l} × ${MANIGLIA.h} mm, due viti`,
      esploso: [0, 0.8, 0],
      montaggio: `Avvitata sopra il blocco, in mezzeria, a ${MANIGLIA.dallaTesta} mm dalla testa col profilo.`,
    },
    {
      ...tavola({ id: 'profilo', nome: 'Profilo a L in alluminio', l: PROFILO.lato, h: PROFILO.lato, s: BLOCCO.h, piano: 'sopra', a: [BLOCCO.l, 0, zProfilo], materiale: 'alluminio' }),
      // Visto dall'alto: un lato contro la testa del blocco, l'altro che sporge sul lato dietro.
      contorno: specchia(contornoL(PROFILO.lato, PROFILO.lato, PROFILO.s), { h: PROFILO.lato }),
      bordoPieno: true,
      misure: `${PROFILO.lato} × ${PROFILO.lato} × ${PROFILO.s} mm, lungo ${BLOCCO.h} mm`,
      esploso: [0.8, 0, 0],
      montaggio: `In piedi contro la testa del blocco, a circa ${PROFILO_DAL_DAVANTI} mm dal bordo davanti (posizione non quotata).`,
    },
  ];

  const xFuori = BLOCCO.l + PROFILO.lato; // 210
  const quote = [
    quota('blocco', [0, 0, zFronte], [BLOCCO.l, 0, zFronte], SOTTO, 40, { alt: { dir: DAVANTI, dist: 40 } }),
    quota('profilo', [BLOCCO.l, 0, zProfilo], [xFuori, 0, zProfilo], SOTTO, 40, { alt: { dir: DAVANTI, dist: 40 + zFronte - zProfilo } }),
    quota('maniglia', [BLOCCO.l - MANIGLIA.dallaTesta, BLOCCO.h, zFronte], [BLOCCO.l, BLOCCO.h, zFronte], SOTTO, BLOCCO.h + 18, { alt: { dir: DAVANTI, dist: 18 } }),
    quota('blocco', [0, 0, zFronte], [0, BLOCCO.h, zFronte], SINISTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocco', [0, BLOCCO.h, 0], [0, BLOCCO.h, zFronte], SINISTRA, 20, { alt: { dir: SOPRA, dist: 60 } }),
    quota('profilo', [xFuori, BLOCCO.h, zProfilo], [xFuori, BLOCCO.h, zProfilo + PROFILO.lato], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('profilo', [BLOCCO.l, BLOCCO.h, zProfilo + PROFILO.lato], [BLOCCO.l + PROFILO.s, BLOCCO.h, zProfilo + PROFILO.lato], DAVANTI, 30, { staccoTesto: 9, alt: { dir: SOPRA, dist: 18 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Della maniglia il disegno quota solo la distanza dalla testa (30 mm): lunghezza, altezza e larghezza sono indicative.',
    'La posizione del profilo lungo la testa non è quotata: è letta dal disegno (circa 12 mm dal bordo davanti).',
    'La linea sottile sotto il blocco non è quotata né spiegata: non è modellata.',
  ];

  return { pezzi, quote, note };
}
