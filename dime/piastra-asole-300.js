// Foglio 48-54_2 — piastra 300 × 153 × 9 con due asole da 7 lunghe 214 a 93 mm l'una dall'altra
// e due fori Ø5 su una testa (vista dall'alto e di taglio); a parte, un cursore 60 × 250 × 9 con
// un blocchetto 60 × 50 × 9 a un capo e due filetti M6 a 93 mm l'uno dall'altro (vista dall'alto
// e di fianco).
//
// I pezzi sono sdraiati: la piastra è lunga 300 lungo x e profonda 153 (z da 0 a 153, il davanti
// a 153); l'alto delle viste del foglio è il dietro. «Sopra» è la vista grande del foglio. Il
// cursore sta a destra della piastra, come nel foglio e alla stessa altezza: i due filetti sono in
// linea con le asole e il blocchetto comincia dove finisce la piastra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';

export const id = 'piastra-asole-300';
export const foglio = '48-54_2';
export const nome = 'Piastra 300 × 153 con due asole e cursore 60 × 250';
export const descrizione = 'Piastra 300 × 153 × 9 con due asole da 7 lunghe 214, a 93 mm l\'una dall\'altra, e due fori Ø5; cursore 60 × 250 × 9 con blocchetto 60 × 50 × 9 e due filetti M6 a 93 mm, che scorre di traverso nelle asole.';

export const opzioni = [];

const S = 9;
const PIASTRA = { l: 300, p: 153 };
const ASOLE = { larghezza: 7, daSinistra: 30, l: 214, dalBordo: 30, tra: 93 }; // daSinistra e l: ai centri delle estremità tonde
const FORO = 5;
const FORI = [[274, 25.5], [275.5, 143]]; // da sinistra, dal dietro: letti dal disegno
const CURSORE = { l: 60, p: 250 };
const BLOCCHETTO = { p: 50 };
const FILETTI = { x: 15, sopraIlBlocchetto: 30, tra: 93, d: 8, foro: 5 }; // d e foro: indicativi
const STACCO = 130; // tra la piastra e il cursore, per le quote

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const zFronte = PIASTRA.p; // 153
  const zAsole = [ASOLE.dalBordo, ASOLE.dalBordo + ASOLE.tra]; // 30 e 123
  const xAsole = [ASOLE.daSinistra, ASOLE.daSinistra + ASOLE.l]; // 30 e 244
  const xPunta = xAsole[0] - ASOLE.larghezza / 2; // 26,5: dove comincia davvero l'asola

  // Nei pezzi sdraiati il profilo si disegna dall'alto, col davanti in basso: y = profondità − z.
  const pezziPiastra = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra con due asole', l: PIASTRA.l, h: PIASTRA.p, s: S, piano: 'sopra' }),
      misure: `${PIASTRA.l} × ${PIASTRA.p} × ${S} mm`,
      asole: zAsole.map((z) => ({ da: [xAsole[0], PIASTRA.p - z], a: [xAsole[1], PIASTRA.p - z], larghezza: ASOLE.larghezza })),
      fori: FORI.map(([x, z], i) => ({
        x,
        y: PIASTRA.p - z,
        d: FORO,
        ...(i ? { muto: true } : { testo: `Due fori Ø${FORO} sulla testa destra: a circa ${virgola(PIASTRA.l - FORI[0][0])} mm dalla testa e ${virgola(FORI[0][1])} mm dal bordo dietro, e a circa ${virgola(PIASTRA.l - FORI[1][0])} mm dalla testa e ${virgola(PIASTRA.p - FORI[1][1])} mm dal bordo davanti (posizioni lette dal disegno).` }),
      })),
      dettagli: [
        `Due asole passanti larghe ${ASOLE.larghezza} mm, con l'asse a ${ASOLE.dalBordo} mm dai bordi dietro e davanti (${ASOLE.tra} mm tra l'una e l'altra). Le quote ${ASOLE.daSinistra}, ${ASOLE.l} e ${PIASTRA.l - ASOLE.daSinistra - ASOLE.l} sono prese ai centri delle estremità tonde: da punta a punta l'asola è lunga ${ASOLE.l + ASOLE.larghezza} mm.`,
      ],
    },
  ];

  const xForo = FORI[0][0];
  const quotePiastra = [
    // Lungo la piastra, davanti: le asole.
    quota('piastra', [0, 0, zFronte], [xAsole[0], 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [xAsole[0], 0, zFronte], [xAsole[1], 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [xAsole[1], 0, zFronte], [PIASTRA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastra', [0, 0, zFronte], [PIASTRA.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),

    // Profondità, a destra: gli assi delle asole.
    quota('piastra', [PIASTRA.l, S, 0], [PIASTRA.l, S, zAsole[0]], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [PIASTRA.l, S, zAsole[0]], [PIASTRA.l, S, zAsole[1]], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [PIASTRA.l, S, zAsole[1]], [PIASTRA.l, S, zFronte], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [PIASTRA.l, S, 0], [PIASTRA.l, S, zFronte], DESTRA, 55, { alt: { dir: SOPRA, dist: 45 } }),

    // Larghezza delle asole, a sinistra.
    ...zAsole.map((z) => quota('piastra', [xPunta, S, z - ASOLE.larghezza / 2], [xPunta, S, z + ASOLE.larghezza / 2], SINISTRA, xPunta + 20, { staccoTesto: 9 })),

    // Spessore.
    quota('piastra', [0, 0, zFronte], [0, S, zFronte], SINISTRA, 20, { staccoTesto: 9, alt: { a: [0, 0, 0], b: [0, S, 0], dir: DIETRO, dist: 70, staccoTesto: 9 } }),

    // Fori Ø5.
    quota('piastra', [xForo - FORO / 2, S, FORI[0][1]], [xForo + FORO / 2, S, FORI[0][1]], DIETRO, FORI[0][1] + 22, { prefisso: 'Ø' }),

    // Non quotata: la posizione dei due fori.
    quota('piastra', [xForo, S, FORI[0][1]], [PIASTRA.l, S, FORI[0][1]], DIETRO, FORI[0][1] + 8, { testo: `≈${virgola(PIASTRA.l - xForo)}`, stimata: true, spostaTesto: 6 }),
    quota('piastra', [xForo, S, 0], [xForo, S, FORI[0][1]], SINISTRA, 14, { testo: `≈${virgola(FORI[0][1])}`, stimata: true, staccoTesto: 12 }),
    quota('piastra', [xForo, S, FORI[0][1]], [xForo, S, FORI[1][1]], SINISTRA, 14, { testo: `≈${virgola(FORI[1][1] - FORI[0][1])}`, stimata: true, staccoTesto: 14 }),
    quota('piastra', [xForo, S, FORI[1][1]], [xForo, S, zFronte], SINISTRA, 14, { testo: `≈${virgola(PIASTRA.p - FORI[1][1])}`, stimata: true, staccoTesto: 10 }),
  ];

  // --- Cursore: nel suo sistema il dietro è a z = 0 e il capo col blocchetto a z = 250. ---
  const zBlocchetto = CURSORE.p - BLOCCHETTO.p; // 200
  const zFiletti = [zBlocchetto - FILETTI.sopraIlBlocchetto - FILETTI.tra, zBlocchetto - FILETTI.sopraIlBlocchetto]; // 77 e 170
  const yBlocchetto = 2 * S; // 18

  const pezziCursore = [
    {
      ...tavola({ id: 'cursore', nome: 'Cursore', l: CURSORE.l, h: CURSORE.p, s: S, piano: 'sopra' }),
      misure: `${CURSORE.l} × ${CURSORE.p} × ${S} mm`,
      fori: zFiletti.map((z, i) => ({
        x: FILETTI.x,
        y: CURSORE.p - z,
        d: FILETTI.d,
        ...(i ? { muto: true } : { testo: `Due fori per i filetti M6, a ${FILETTI.x} mm dal fianco sinistro: a ${FILETTI.sopraIlBlocchetto} e a ${FILETTI.sopraIlBlocchetto + FILETTI.tra} mm dal blocchetto.` }),
      })),
    },
    {
      ...tavola({ id: 'blocchetto', nome: 'Blocchetto', l: CURSORE.l, h: BLOCCHETTO.p, s: S, piano: 'sopra', a: [0, S, zBlocchetto] }),
      misure: `${CURSORE.l} × ${BLOCCHETTO.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
      montaggio: 'Sopra il cursore, a filo del capo davanti e dei fianchi.',
    },
    ...zFiletti.map((z, i) => ({
      ...tondo({ id: `filetto-${i + 1}`, nome: 'Inserti filettati M6 (2)', d: FILETTI.d, lunghezza: S, centro: [FILETTI.x, 0, z], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: FILETTI.foro, muto: true }],
      ferramenta: true,
      misure: 'M6',
      dettagli: ['Il foglio li segna con un cerchio grigio e la scritta «M6», senza testa: qui sono inserti filettati nello spessore del cursore; potrebbero essere anche due viti viste di punta.'],
      montaggio: `A ${FILETTI.tra} mm l'uno dall'altro, come gli assi delle due asole della piastra.`,
      nascosto: i > 0,
    })),
  ];

  const quoteCursore = [
    quota('cursore', [0, 0, CURSORE.p], [CURSORE.l, 0, CURSORE.p], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('filetto-1', [0, S, 0], [FILETTI.x, S, zFiletti[0]], DIETRO, 20, { staccoTesto: 9 }),

    // Dal capo davanti: blocchetto, primo filetto, secondo filetto.
    quota('blocchetto', [CURSORE.l, S, CURSORE.p], [CURSORE.l, S, zBlocchetto], DESTRA, 25, { alt: { dir: SOPRA, dist: 70 } }),
    quota('filetto-2', [CURSORE.l, S, zBlocchetto], [FILETTI.x, S, zFiletti[1]], DESTRA, 25, { alt: { a: [CURSORE.l, S, zBlocchetto], b: [CURSORE.l, S, zFiletti[1]], dir: SOPRA, dist: 70 } }),
    quota('filetto-1', [FILETTI.x, S, zFiletti[1]], [FILETTI.x, S, zFiletti[0]], DESTRA, CURSORE.l - FILETTI.x + 25, { alt: { a: [CURSORE.l, S, zFiletti[1]], b: [CURSORE.l, S, zFiletti[0]], dir: SOPRA, dist: 70 } }),
    quota('cursore', [CURSORE.l, S, 0], [CURSORE.l, S, CURSORE.p], DESTRA, 55, { alt: { dir: SOPRA, dist: 95 } }),

    // Spessori.
    quota('cursore', [0, 0, CURSORE.p], [0, S, CURSORE.p], SINISTRA, 20, { staccoTesto: 9, spostaTesto: -3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 9, spostaTesto: -3 } }),
    quota('blocchetto', [0, S, CURSORE.p], [0, yBlocchetto, CURSORE.p], SINISTRA, 20, { staccoTesto: 9, spostaTesto: 3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 9, spostaTesto: 3 } }),
  ];

  // Come nel foglio: i filetti in linea con le asole, il blocchetto subito oltre il bordo davanti della piastra.
  const origineCursore = [PIASTRA.l + STACCO, 0, zAsole[0] - zFiletti[0]]; // z = −47
  const pezzi = [...pezziPiastra, ...pezziCursore.map((p) => sposta(p, origineCursore))];
  const quote = [...quotePiastra, ...quoteCursore.map((q) => sposta(q, origineCursore))];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il foglio disegna il cursore a destra della piastra con i due filetti M6 alla stessa altezza delle due asole e il blocchetto che comincia dove finisce la piastra: qui è nello stesso posto. Lettura: il cursore sta di traverso sotto la piastra, fermato da due viti M6 (o pomelli) che passano nelle asole, e scorre lungo di esse per ${ASOLE.l} mm; il blocchetto, spesso quanto la piastra, le resta contro il bordo davanti, a filo sopra, e il cursore sporge di ${CURSORE.p - BLOCCHETTO.p - PIASTRA.p} mm oltre il bordo dietro. Il foglio non ha testo: è una lettura.`,
    `I due fori Ø${FORO} non sono quotati: letti dal disegno, sono a circa ${virgola(PIASTRA.l - FORI[0][0])} e ${virgola(PIASTRA.l - FORI[1][0])} mm dalla testa destra, a circa ${virgola(FORI[1][1] - FORI[0][1])} mm l'uno dall'altro (in arancione). Hanno lo stesso interasse e lo stesso scarto dei fori dei due pezzi del foglio 48-54_1, che con ogni probabilità si avvitano qui.`,
    'I due punti «M6» sono cerchi grigi senza testa di vite: sono resi come inserti filettati (diametro indicativo). Viti, pomelli e rondelle che li serrano nelle asole non sono nel disegno.',
    'Il disegno non indica come è unito il blocchetto al cursore (colla o viti) né a che cosa serva l\'insieme.',
  ];

  return { pezzi, quote, note };
}
