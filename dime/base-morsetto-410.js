// Foglio 33 — due tavole da 9 sovrapposte, 410 × 250 sopra e 300 × 250 sotto, con un blocco
// 150 × 40 × 25 lungo un bordo che porta un morsetto a leva (vista frontale, da sotto e di fianco).
//
// Come nella vista frontale del foglio (quella in alto): la tavola corta è sotto (y da 0 a 9,
// x da 0 a 300), quella lunga sopra (y da 9 a 18, x da 0 a 410), tutte e due profonde 250
// (z da 0 a 250, il davanti a 250). Il blocco sta sopra la tavola lunga (y da 18 a 43), a filo
// col bordo davanti, e il morsetto è in piedi sul blocco col braccio verso dietro.
// La vista grande del foglio guarda le tavole da sotto: per questo vi si vede il bordo della
// tavola corta e non il blocco. Quella di fianco è ribaltata accanto a essa, col sotto a sinistra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'base-morsetto-410';
export const foglio = '33';
export const nome = 'Base 410 × 250 con blocco e morsetto a leva';
export const descrizione = 'Tavola 410 × 250 × 9 sopra una tavola 300 × 250 × 9, che lascia 110 mm a sbalzo, con un blocco 150 × 40 × 25 lungo un bordo e sopra un morsetto a leva.';

export const opzioni = [];

const S = 9; // spessore delle due tavole
const P = 250; // profondità delle due tavole
const LUNGA = { l: 410 };
const CORTA = { l: 300 };
const BLOCCO = { l: 150, p: 40, h: 25 };
const TAGLIO = 20; // distanza della linea rossa dall'estremità destra della tavola lunga: non quotata, letta dal disegno
// Morsetto: non quotato, misure e posizione lette dal disegno.
const MORSETTO = { dallaTesta: 20, dalDavanti: 26, altezza: 83 };

/**
 * Morsetto a leva verticale, semplificato: piastra, supporto, leva con impugnatura rossa, braccio
 * orizzontale e vite di pressione col tampone. `piede` è il punto della superficie d'appoggio
 * sotto il centro del supporto; il braccio va verso dietro (−z) e il tampone scende di
 * 8 mm sotto la superficie d'appoggio, a 32 mm dal supporto. Misure indicative.
 */
function morsettoALeva(idPezzo, [x, y, z], extra = {}) {
  const comune = { ferramenta: true, ...extra };
  const muto = { ...comune, nome: '', nascosto: true };
  return [
    {
      ...tavola({ id: idPezzo, nome: 'Morsetto a leva verticale', l: 36, h: 28, s: 3, piano: 'sopra', a: [x - 18, y, z - 14], materiale: 'acciaio' }),
      ...comune,
      misure: `piastra circa 36 × 28 mm, alto circa ${MORSETTO.altezza} mm`,
    },
    { ...tavola({ id: `${idPezzo}-supporto`, l: 15, h: 20, s: 16, a: [x - 7.5, y + 3, z - 8], materiale: 'acciaio' }), ...muto },
    { ...tavola({ id: `${idPezzo}-leva`, l: 15, h: 26, s: 8, a: [x - 7.5, y + 23, z - 4], materiale: 'acciaio' }), ...muto },
    { ...tondo({ id: `${idPezzo}-impugnatura`, d: 12, lunghezza: MORSETTO.altezza - 49, centro: [x, y + 49, z], asse: 'y', materiale: 'rosso' }), ...muto },
    { ...tavola({ id: `${idPezzo}-braccio`, l: 10, h: 32, s: 8, piano: 'sopra', a: [x - 5, y + 13, z - 38], materiale: 'acciaio' }), ...muto },
    { ...tondo({ id: `${idPezzo}-vite`, d: 6, lunghezza: 32, centro: [x, y + 4, z - 32], asse: 'y', materiale: 'acciaio' }), ...muto },
    { ...tondo({ id: `${idPezzo}-tampone`, d: 14, lunghezza: 12, centro: [x, y - 8, z - 32], asse: 'y', materiale: 'plastica' }), ...muto },
  ];
}

export function costruisci() {
  const zFronte = P; // 250
  const yLunga = S; // 9
  const yBlocco = 2 * S; // 18: faccia superiore della tavola lunga
  const ySopra = yBlocco + BLOCCO.h; // 43
  const xTaglio = LUNGA.l - TAGLIO; // 390: la linea rossa, dove finisce anche il blocco
  const xBlocco = xTaglio - BLOCCO.l; // 240
  const zBlocco = zFronte - BLOCCO.p; // 210
  const piede = [xTaglio - MORSETTO.dallaTesta, ySopra, zFronte - MORSETTO.dalDavanti];

  const pezzi = [
    {
      ...tavola({ id: 'lunga', nome: 'Tavola lunga', l: LUNGA.l, h: P, s: S, piano: 'sopra', a: [0, yLunga, 0] }),
      misure: `${LUNGA.l} × ${P} × ${S} mm`,
      dettagli: [`A circa ${TAGLIO} mm dall'estremità destra il disegno segna una linea rossa di taglio per tutta la profondità: non è modellata.`],
    },
    {
      ...tavola({ id: 'corta', nome: 'Tavola corta', l: CORTA.l, h: P, s: S, piano: 'sopra' }),
      misure: `${CORTA.l} × ${P} × ${S} mm`,
      esploso: [0, -0.8, 0],
      montaggio: `Sotto la tavola lunga, a filo a sinistra, davanti e dietro: la tavola lunga sporge di ${LUNGA.l - CORTA.l} mm a destra.`,
    },
    {
      ...tavola({ id: 'blocco', nome: 'Blocco', l: BLOCCO.l, h: BLOCCO.p, s: BLOCCO.h, piano: 'sopra', a: [xBlocco, yBlocco, zBlocco], materiale: 'legno' }),
      misure: `${BLOCCO.l} × ${BLOCCO.p} × ${BLOCCO.h} mm`,
      esploso: [0, 0.6, 0],
      montaggio: `Sopra la tavola lunga, a filo col bordo davanti; la testa destra arriva alla linea rossa, a circa ${TAGLIO} mm dall'estremità della tavola (posizione non quotata).`,
    },
    ...morsettoALeva('morsetto', piede, {
      esploso: [0, 1.2, 0],
      dettagli: [`Sul blocco, a circa ${MORSETTO.dallaTesta} mm dalla sua testa destra, col braccio verso dietro: il tampone preme verso la tavola lunga subito dietro il blocco, a circa 17 mm da essa. Misure e posizione non quotate.`],
    }),
  ];

  // Le etichette dei tre spessori (9, 9, 25) sono vicine: si scalano lungo la linea di misura.
  const spessore = (sposta) => ({ staccoTesto: 12, spostaTesto: sposta, alt: { dir: DAVANTI, dist: 22 } });
  const quote = [
    // Di fronte (sul foglio, la vista in alto): blocco e spessori.
    quota('blocco', [xBlocco, ySopra, zFronte], [xTaglio, ySopra, zFronte], SOPRA, MORSETTO.altezza + 18, { alt: { dir: DAVANTI, dist: 22 } }),
    quota('blocco', [xBlocco, yBlocco, zFronte], [xBlocco, ySopra, zFronte], SINISTRA, xBlocco + 22, spessore(4)),
    quota('lunga', [0, yLunga, zFronte], [0, yBlocco, zFronte], SINISTRA, 22, spessore(0)),
    quota('corta', [0, 0, zFronte], [0, yLunga, zFronte], SINISTRA, 22, spessore(-11)),

    // Da sotto (la vista grande): profondità e lunghezze.
    quota('lunga', [0, yLunga, 0], [0, yLunga, zFronte], SINISTRA, 60, { alt: { dir: SOTTO, dist: yLunga + 25 } }),
    quota('corta', [0, 0, zFronte], [CORTA.l, 0, zFronte], SOTTO, 25, { alt: { dir: DAVANTI, dist: 48 } }),
    quota('lunga', [CORTA.l, yLunga, zFronte], [LUNGA.l, yLunga, zFronte], SOTTO, yLunga + 25, { alt: { dir: DAVANTI, dist: 48 } }),
    quota('lunga', [0, yLunga, zFronte], [LUNGA.l, yLunga, zFronte], SOTTO, yLunga + 48, { alt: { dir: DAVANTI, dist: 74 } }),

    // Di fianco: profondità del blocco.
    quota('blocco', [xTaglio, ySopra, zBlocco], [xTaglio, ySopra, zFronte], DESTRA, TAGLIO + 25, { alt: { dir: SOPRA, dist: MORSETTO.altezza + 18 } }),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('lunga', [xTaglio, yBlocco, 0], [LUNGA.l, yBlocco, 0], DIETRO, 22, { testo: `≈${TAGLIO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio mostra la dima di fronte (in alto, col morsetto in piedi), da sotto (la vista grande, dove si vede il bordo della tavola da 300 e non il blocco) e di fianco, ribaltata accanto alla vista da sotto. Il modello segue la vista frontale: tavola da 300 sotto, tavola da 410 sopra, blocco e morsetto in cima.',
    `A circa ${TAGLIO} mm dall'estremità destra della tavola lunga, cioè a circa ${xTaglio - CORTA.l} mm dal bordo della tavola corta, il disegno segna una linea rossa di taglio (distanza non quotata, letta dal disegno: in arancione): colora il legno solo fino a lì, tratteggia il resto e nella vista di fianco colora di rosso la testa tagliata. Qui la tavola è intera, lunga ${LUNGA.l} come da quote (${CORTA.l} + ${LUNGA.l - CORTA.l}).`,
    `La posizione del blocco lungo la tavola non è quotata: sul disegno la sua testa destra coincide con la linea rossa, quindi qui va da ${xBlocco} a ${xTaglio} mm; è a filo col bordo che la vista di fianco mostra in alto, qui il davanti.`,
    `Il morsetto a leva non è quotato: forma semplificata, misure e posizione lette dal disegno (sul blocco, a circa ${MORSETTO.dallaTesta} mm dalla sua testa destra, alto circa ${MORSETTO.altezza} mm, col tampone nero subito dietro il blocco, a circa 17 mm dalla tavola).`,
    'Come negli altri fogli del gruppo la linea rossa è a circa 90 mm da un bordo di guida (qui quello della tavola corta): la dima si userebbe quindi capovolta rispetto a come è disegnata, con la tavola corta in alto a fare da battuta e il blocco col morsetto sotto, contro il pezzo. Il foglio però non lo dice: è una lettura.',
    'Il disegno non indica come sono uniti tavole e blocco (colla o viti).',
  ];

  return { pezzi, quote, note };
}
