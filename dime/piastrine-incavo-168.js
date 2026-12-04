// Foglio 48-54_1 — due pezzi lunghi 168 con lo stesso incavo tondo largo 18 e gli stessi due
// fori Ø5. Il primo è in due strati da 9: una testata larga 15, un listello alto 15 e una
// piastrina con l'incavo e, accanto, uno scasso largo 12. Il secondo è una piastrina sola da 9.
// Di ognuno il foglio dà la vista frontale e quella da destra; l'altezza è segnata «～», cioè libera.
//
// I pezzi sono sdraiati: lunghi 168 lungo x, spessi in altezza; l'alto della vista del foglio è il
// dietro (z = 0). «Sopra» è la vista grande del foglio. Il secondo pezzo, che il foglio disegna
// sotto il primo, qui gli sta a destra, a filo davanti.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'piastrine-incavo-168';
export const foglio = '48-54_1';
export const nome = 'Due piastrine da 168 con incavo da 18';
export const descrizione = 'Pezzo 168 × 52 circa in due strati da 9, con testata da 15, listello da 15 e piastrina con incavo tondo largo 18 e scasso da 12; piastrina 168 × 36 circa × 9 con lo stesso incavo. Due fori Ø5 ciascuno.';

export const opzioni = [];

const L = 168;
const S = 9;
const TESTATA = 15;
const LISTELLO = 15;
const INCAVO = { larghezza: 18, daSinistra: 26, profondo: 10 }; // posizione e profondità stimate
const SCASSO = { larghezza: 12, profondo: 1.5 }; // la profondità è stimata
const FORO = 5;
// Altezze libere («～») e posizioni dei fori: lette dal disegno.
const DOPPIA = { piastrina: 37, fori: [[40.5, 10], [158, 11.5]] }; // fori: da sinistra, dal listello
const SINGOLA = { p: 36, fori: [[40.5, 10], [158, 11.5]] }; // fori: da sinistra, dal bordo senza incavo
const STACCO = 100; // tra i due pezzi, per le quote

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const profondita = LISTELLO + DOPPIA.piastrina; // 52
  const zFronte = profondita;
  const ySopra = 2 * S; // 18
  const xIncavo = [INCAVO.daSinistra, INCAVO.daSinistra + INCAVO.larghezza]; // 26 e 44
  const xScasso = xIncavo[1] + SCASSO.larghezza; // 56
  const lPiastrina = L - TESTATA; // 153

  // Incavo tondo aperto su un bordo, nel profilo di un pezzo sdraiato: `y` è il bordo, `verso` +1 se il pezzo sta sopra y.
  const incavo = (xCentro, y, verso) => ({
    da: [xCentro, y - verso * INCAVO.larghezza],
    a: [xCentro, y + verso * (INCAVO.profondo - INCAVO.larghezza / 2)],
    larghezza: INCAVO.larghezza,
  });

  // --- Primo pezzo: due strati uguali, quello di sotto e quello di sopra. ---
  const strati = [
    { suffisso: '', y: S, nascosto: false, esploso: [0, 0.6, 0] },
    { suffisso: '-sotto', y: 0, nascosto: true, esploso: [0, -0.6, 0] },
  ];
  const pezziDoppia = strati.flatMap(({ suffisso, y, nascosto, esploso }) => [
    {
      ...tavola({ id: `testata${suffisso}`, nome: 'Testata (2 strati da 9)', l: TESTATA, h: profondita, s: S, piano: 'sopra', a: [0, y, 0] }),
      misure: `${TESTATA} × ${profondita} circa × ${S} mm, due pezzi`,
      montaggio: 'In testa, a sinistra, per tutta l\'altezza del pezzo.',
      esploso,
      nascosto,
    },
    {
      ...tavola({ id: `listello${suffisso}`, nome: 'Listello (2 strati da 9)', l: lPiastrina, h: LISTELLO, s: S, piano: 'sopra', a: [TESTATA, y, 0] }),
      misure: `${lPiastrina} × ${LISTELLO} × ${S} mm, due pezzi`,
      montaggio: 'Lungo il bordo dietro, dalla testata alla testa destra.',
      esploso,
      nascosto,
    },
    {
      ...tavola({ id: `piastrina${suffisso}`, nome: 'Piastrina con incavo e scasso (2 strati da 9)', l: lPiastrina, h: DOPPIA.piastrina, s: S, piano: 'sopra', a: [TESTATA, y, LISTELLO] }),
      misure: `${lPiastrina} × ${DOPPIA.piastrina} circa × ${S} mm, due pezzi`,
      // Il profilo si disegna dall'alto, col davanti in basso: y = distanza dal bordo davanti.
      fori: DOPPIA.fori.map(([x, dalListello], i) => ({
        x: x - TESTATA,
        y: DOPPIA.piastrina - dalListello,
        d: FORO,
        ...(i ? { muto: true } : { testo: `Due fori Ø${FORO}: a circa ${DOPPIA.fori.map(([fx, fz]) => `${virgola(fx)} × ${virgola(fz)}`).join(' e ')} mm dalla testa sinistra del pezzo e dal listello (posizioni lette dal disegno).` }),
      })),
      asole: [incavo((xIncavo[0] + xIncavo[1]) / 2 - TESTATA, 0, 1)],
      tagli: [[[xIncavo[1] - TESTATA, -1], [xScasso - TESTATA, -1], [xScasso - TESTATA, SCASSO.profondo], [xIncavo[1] - TESTATA, SCASSO.profondo]]],
      dettagli: [
        `Sul bordo davanti, un incavo a fondo tondo largo ${INCAVO.larghezza} mm e profondo circa ${INCAVO.profondo} mm, a circa ${INCAVO.daSinistra - TESTATA} mm dalla testata (posizione e profondità stimate).`,
        `Accanto all'incavo, a destra, uno scasso largo ${SCASSO.larghezza} mm e profondo circa ${virgola(SCASSO.profondo)} mm (profondità stimata).`,
      ],
      esploso,
      nascosto,
    },
  ]);

  const quoteDoppia = [
    // Lungo il pezzo, davanti: testata, incavo, scasso.
    quota('testata', [0, 0, zFronte], [TESTATA, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastrina', [xIncavo[0], 0, zFronte], [xIncavo[1], 0, zFronte], SOTTO, 20, { spostaTesto: -2, alt: { dir: DAVANTI, dist: 20, spostaTesto: -2 } }),
    quota('piastrina', [xIncavo[1], 0, zFronte], [xScasso, 0, zFronte], SOTTO, 20, { spostaTesto: 6, alt: { dir: DAVANTI, dist: 20, spostaTesto: 6 } }),
    quota('piastrina', [TESTATA, 0, zFronte], [xIncavo[0], 0, zFronte], SOTTO, 38, { testo: `≈${INCAVO.daSinistra - TESTATA}`, stimata: true, alt: { dir: DAVANTI, dist: 38 } }),
    quota('piastrina', [0, 0, zFronte], [L, 0, zFronte], SOTTO, 58, { alt: { dir: DAVANTI, dist: 58 } }),

    // I due strati.
    quota('piastrina-sotto', [L, 0, zFronte], [L, S, zFronte], DESTRA, 20, { staccoTesto: 10, spostaTesto: -3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: -3 } }),
    quota('piastrina', [L, S, zFronte], [L, ySopra, zFronte], DESTRA, 20, { staccoTesto: 10, spostaTesto: 3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: 3 } }),

    // Listello e, libera, l'altezza della piastrina.
    quota('listello', [L, ySopra, 0], [L, ySopra, LISTELLO], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastrina', [L, ySopra, LISTELLO], [L, ySopra, zFronte], DESTRA, 25, { testo: `≈${DOPPIA.piastrina}`, stimata: true, alt: { dir: SOPRA, dist: 20 } }),

    // Fori.
    quota('piastrina', [DOPPIA.fori[0][0] - FORO / 2, ySopra, LISTELLO + DOPPIA.fori[0][1]], [DOPPIA.fori[0][0] + FORO / 2, ySopra, LISTELLO + DOPPIA.fori[0][1]], DIETRO, 20, { prefisso: 'Ø' }),
  ];

  // --- Secondo pezzo: una piastrina sola, con l'incavo sul bordo dietro. ---
  const pezziSingola = [
    {
      ...tavola({ id: 'piastrina-9', nome: 'Piastrina da 9 con incavo', l: L, h: SINGOLA.p, s: S, piano: 'sopra' }),
      misure: `${L} × ${SINGOLA.p} circa × ${S} mm`,
      fori: SINGOLA.fori.map(([x, dalDavanti], i) => ({
        x,
        y: dalDavanti,
        d: FORO,
        ...(i ? { muto: true } : { testo: `Due fori Ø${FORO}: a circa ${SINGOLA.fori.map(([fx, fz]) => `${virgola(fx)} × ${virgola(fz)}`).join(' e ')} mm dalla testa sinistra e dal bordo senza incavo (posizioni lette dal disegno).` }),
      })),
      asole: [incavo((xIncavo[0] + xIncavo[1]) / 2, SINGOLA.p, -1)],
      dettagli: [`Sul bordo dietro, un incavo a fondo tondo largo ${INCAVO.larghezza} mm e profondo circa ${INCAVO.profondo} mm, a circa ${INCAVO.daSinistra} mm dalla testa sinistra (posizione e profondità stimate): è la piastrina del primo pezzo ribaltata, senza lo scasso.`],
    },
  ];

  const quoteSingola = [
    quota('piastrina-9', [xIncavo[0], S, 0], [xIncavo[1], S, 0], DIETRO, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastrina-9', [0, 0, SINGOLA.p], [L, 0, SINGOLA.p], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastrina-9', [L, 0, SINGOLA.p], [L, S, SINGOLA.p], DESTRA, 20),
    quota('piastrina-9', [L, S, 0], [L, S, SINGOLA.p], DESTRA, 25, { testo: `≈${SINGOLA.p}`, stimata: true, alt: { dir: SOPRA, dist: 45 } }),
  ];

  const origineSingola = [L + STACCO, 0, profondita - SINGOLA.p];
  const pezzi = [...pezziDoppia, ...pezziSingola.map((p) => sposta(p, origineSingola))];
  const quote = [...quoteDoppia, ...quoteSingola.map((q) => sposta(q, origineSingola))];

  const interasse = DOPPIA.fori[1][0] - DOPPIA.fori[0][0];
  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Le altezze dei due pezzi sono segnate «～» sul foglio: sono libere. Qui sono quelle del disegno: circa ${DOPPIA.piastrina} mm sotto il listello da ${LISTELLO} per il primo, circa ${SINGOLA.p} mm per il secondo (in arancione).`,
    `Del primo pezzo la vista frontale mostra tre parti (testata, listello, piastrina) e quella da destra due strati da ${S} con la stessa linea a ${LISTELLO} mm dall'alto su tutti e due: qui ogni parte è quindi resa in due strati uguali, con incavo, scasso e fori passanti. Che cosa ci sia davvero nello strato nascosto non si vede: può darsi che lo strato dietro sia proprio la seconda piastrina (lunga ${L}, senza testata) con un listello sopra. È un punto del disegno non chiarito.`,
    `Non sono quotati, e sono quindi letti dal disegno: la posizione dell'incavo (circa ${INCAVO.daSinistra - TESTATA} mm dalla testata, in arancione), la sua profondità (circa ${INCAVO.profondo} mm: un mezzo tondo da ${INCAVO.larghezza} più 1 mm), la profondità dello scasso (circa ${virgola(SCASSO.profondo)} mm) e la posizione dei fori Ø${FORO}.`,
    `La seconda piastrina è disegnata capovolta rispetto alla prima: l'incavo sul bordo opposto e i fori alla stessa distanza dalla testa sinistra. I due fori distano circa ${virgola(interasse)} mm e non sono alla stessa altezza (${virgola(DOPPIA.fori[1][1] - DOPPIA.fori[0][1])} mm di differenza): sono lo stesso interasse e lo stesso scarto dei due fori Ø5 della piastra con le asole del foglio 48-54_2, larga 153 (168 − 15). Con ogni probabilità i due pezzi si avvitano lì, di traverso, con la testata da ${TESTATA} che sporge oltre il bordo. È una lettura: il foglio non ha testo.`,
    'Il disegno non dice a che cosa servano l\'incavo e lo scasso né come sono uniti i due strati.',
  ];

  return { pezzi, quote, note };
}
