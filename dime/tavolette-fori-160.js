// Foglio 45 — due tavolette da 9 sovrapposte: sotto una 160 × 80 con un foro Ø20, sopra, sulla
// metà sinistra, una 80 × 200 con un foro Ø30; i due fori sono a 57 mm dal bordo davanti (vista
// dall'alto e frontale).
//
// Le tavolette sono sdraiate: larghe lungo x, profonde lungo z (il dietro a 0, il davanti a 200,
// dove sono a filo). «Sopra» è la vista grande del foglio, «Fronte» quella sotto.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'tavolette-fori-160';
export const foglio = '45';
export const nome = 'Due tavolette da 9 con fori Ø30 e Ø20, 160 × 200';
export const descrizione = 'Tavoletta 160 × 80 × 9 con foro Ø20 e, sopra la metà sinistra, tavoletta 80 × 200 × 9 con foro Ø30: i due fori a 57 mm dal bordo davanti.';

export const opzioni = [];

const S = 9;
const SOTTO_L = { l: 160, p: 80 };
const SOPRA_L = { l: 80, p: 200 };
const FORI_DAL_DAVANTI = 57;
const GRANDE = { d: 30, x: 40 }; // in mezzeria della tavoletta lunga
const PICCOLO = { d: 20, dalloScalino: 36 }; // la posizione lungo x è stimata

export function costruisci() {
  const zFronte = SOPRA_L.p; // 200
  const zSotto = zFronte - SOTTO_L.p; // 120: bordo dietro della tavoletta inferiore
  const zFori = zFronte - FORI_DAL_DAVANTI; // 143
  const xPiccolo = SOPRA_L.l + PICCOLO.dalloScalino; // 116
  const ySopra = S * 2;

  // Nei pezzi sdraiati il profilo si disegna dall'alto, col davanti in basso: y = distanza dal davanti.
  const pezzi = [
    {
      ...tavola({ id: 'sotto', nome: 'Tavoletta inferiore', l: SOTTO_L.l, h: SOTTO_L.p, s: S, piano: 'sopra', a: [0, 0, zSotto] }),
      misure: `${SOTTO_L.l} × ${SOTTO_L.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      fori: [
        { x: xPiccolo, y: FORI_DAL_DAVANTI, d: PICCOLO.d, testo: `Foro Ø${PICCOLO.d} a ${FORI_DAL_DAVANTI} mm dal bordo davanti e a circa ${PICCOLO.dalloScalino} mm dal fianco della tavoletta superiore (posizione stimata).` },
        { x: GRANDE.x, y: FORI_DAL_DAVANTI, d: GRANDE.d, testo: `Foro Ø${GRANDE.d} in asse con quello della tavoletta superiore.` },
      ],
      dettagli: [
        `Linea rossa di taglio dal bordo dietro al foro Ø${PICCOLO.d}, in asse col foro: non è modellata.`,
        'Sotto la tavoletta superiore non si vede: qui è un rettangolo intero 160 × 80.',
      ],
    },
    {
      ...tavola({ id: 'sopra', nome: 'Tavoletta superiore', l: SOPRA_L.l, h: SOPRA_L.p, s: S, piano: 'sopra', a: [0, S, 0] }),
      misure: `${SOPRA_L.l} × ${SOPRA_L.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
      fori: [{ x: GRANDE.x, y: FORI_DAL_DAVANTI, d: GRANDE.d, testo: `Foro Ø${GRANDE.d} in mezzeria, a ${FORI_DAL_DAVANTI} mm dal bordo davanti.` }],
      montaggio: `Sopra la metà sinistra della tavoletta inferiore, a filo davanti e sul fianco: dietro sporge di ${SOPRA_L.p - SOTTO_L.p} mm.`,
    },
  ];

  const spessore = (sposta) => ({ staccoTesto: 10, spostaTesto: sposta, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: sposta } });
  const quote = [
    // Larghezze, davanti.
    quota('sopra', [0, 0, zFronte], [SOPRA_L.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('sotto', [SOPRA_L.l, 0, zFronte], [SOTTO_L.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('sotto', [0, 0, zFronte], [SOTTO_L.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),

    // Spessori.
    quota('sotto', [SOTTO_L.l, 0, zFronte], [SOTTO_L.l, S, zFronte], DESTRA, 20, spessore(-4)),
    quota('sopra', [SOTTO_L.l, S, zFronte], [SOTTO_L.l, ySopra, zFronte], DESTRA, 20, spessore(4)),

    // Profondità, a destra.
    quota('sotto', [SOTTO_L.l, S, zSotto], [SOTTO_L.l, S, zFronte], DESTRA, 25, { alt: { dir: SOTTO, dist: 30 } }),
    quota('sopra', [SOTTO_L.l, ySopra, 0], [SOTTO_L.l, ySopra, zFronte], DESTRA, 55, { alt: { dir: SOPRA, dist: 25 } }),

    // Fori: distanza dal davanti e diametri.
    quota('sopra', [0, ySopra, zFori], [0, ySopra, zFronte], SINISTRA, 25, { alt: { dir: SOPRA, dist: 50 } }),
    quota('sopra', [GRANDE.x - GRANDE.d / 2, ySopra, zFori], [GRANDE.x + GRANDE.d / 2, ySopra, zFori], DIETRO, 50, { prefisso: 'Ø' }),
    quota('sotto', [xPiccolo - PICCOLO.d / 2, S, zFori], [xPiccolo + PICCOLO.d / 2, S, zFori], DIETRO, 50, { prefisso: 'Ø' }),

    // Non quotata: la posizione del foro piccolo lungo la larghezza.
    quota('sotto', [SOPRA_L.l, S, zFori], [xPiccolo, S, zFori], DAVANTI, 28, { testo: `≈${PICCOLO.dalloScalino}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `I due fori sono sulla stessa linea, a ${FORI_DAL_DAVANTI} mm dal bordo davanti. Quello da ${GRANDE.d} è disegnato in mezzeria della tavoletta superiore; quello da ${PICCOLO.d} non è in mezzeria della parte scoperta: letto dal disegno, è a circa ${PICCOLO.dalloScalino} mm dallo scalino (in arancione), cioè a circa ${SOPRA_L.l - GRANDE.x + PICCOLO.dalloScalino} mm dall'asse dell'altro.`,
    `Dal bordo dietro della tavoletta inferiore al foro Ø${PICCOLO.d}, in asse col foro, il disegno segna una linea rossa di taglio lunga circa ${SOTTO_L.p - FORI_DAL_DAVANTI - PICCOLO.d / 2} mm. Come le altre linee rosse non è modellata.`,
    `Il foro Ø${GRANDE.d} è disegnato bianco, cioè passante: qui attraversa tutte e due le tavolette.`,
    'La vista frontale mostra lo strato inferiore largo 160 e quello superiore largo 80; quanto sia profonda la tavoletta inferiore sotto quella superiore non si vede: qui è un rettangolo 160 × 80, come la parte scoperta.',
    'Il disegno non indica come sono unite le due tavolette (colla o viti) né a che cosa serva la dima.',
  ];

  return { pezzi, quote, note };
}
