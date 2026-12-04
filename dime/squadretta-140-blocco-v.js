// Foglio 48-54_3, secondo e terzo oggetto — una squadretta triangolare 140 × 140 da 9 con un foro
// Ø10, stretta al piede tra due listelli alti 20 (vista frontale e da destra); un blocco a V
// 80 × 30 lungo 119, con la V profonda 21, due fori Ø10 verticali e due viti in testa (vista
// dall'alto e frontale); una piastrina 80 × 30 × 9 con due fori Ø10 e un tassello da 9 sotto
// (vista dall'alto e frontale). La battuta dello stesso foglio è nella pagina «battuta-guida-t-800».
//
// La squadretta è in piedi: larga 140 lungo x, alta 140, coi tre strati da 9 in profondità;
// «Fronte» è la sua vista grande. Il blocco a V è sdraiato, lungo 119 in profondità (z), con la V
// in alto e le due viti sulla testa davanti; la piastrina sta col tassello in basso. I tre oggetti
// sono in fila da sinistra a destra, a filo davanti; nel foglio la piastrina è sopra il blocco.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { stratiConForiVerticali } from './accessori-barra.js';

export const id = 'squadretta-140-blocco-v';
export const foglio = '48-54_3';
export const nome = 'Squadretta 140 × 140 e blocco a V 80 × 119';
export const descrizione = 'Squadretta triangolare 140 × 140 × 9 con foro Ø10 e due listelli da 9 alti 20 al piede; blocco a V 80 × 30 × 119 con V profonda 21, due fori Ø10 e due viti in testa; piastrina 80 × 30 × 9 con due fori Ø10 e un tassello da 9.';

export const opzioni = [];

const S = 9;
const SQUADRETTA = { lato: 140, piede: 20 };
const FORO_SQUADRETTA = { d: 10, x: 25, sopraIlPiede: 60 };
const BLOCCO = { l: 80, h: 30, p: 119, v: 21 };
const FORI = { d: 10, dalFianco: 9.5 }; // nel blocco (a metà lunghezza) e nella piastrina (a metà profondità): posizioni stimate
const VITI = { testa: { d: 11, h: 2.5 }, dalBasso: 3, d: 4, lunghezza: 30 }; // non quotate
const PIASTRINA = { l: 80, p: 30 }; // la larghezza non è quotata: è disegnata larga quanto il blocco
const TASSELLO = { l: 25 }; // larghezza stimata; la profondità non si vede
const STACCO = { blocco: 120, piastrina: 110 }; // tra un oggetto e l'altro, per le quote

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const profondita = BLOCCO.p; // tutti e tre gli oggetti sono a filo davanti, a z = 119

  // --- Squadretta: nel suo sistema i tre strati vanno da z = 0 a 27. ---
  const spessore = 3 * S; // 27
  const zAnima = [S, 2 * S]; // l'anima triangolare è lo strato di mezzo
  const yForo = SQUADRETTA.piede + FORO_SQUADRETTA.sopraIlPiede; // 80
  const xIpotenusa = (y) => SQUADRETTA.lato - y;
  const contornoListello = [[0, 0], [SQUADRETTA.lato, 0], [xIpotenusa(SQUADRETTA.piede), SQUADRETTA.piede], [0, SQUADRETTA.piede]];

  const pezziSquadretta = [
    {
      ...tavola({ id: 'squadretta', nome: 'Squadretta triangolare', l: SQUADRETTA.lato, h: SQUADRETTA.lato, s: S, a: [0, 0, zAnima[0]] }),
      contorno: [[0, 0], [SQUADRETTA.lato, 0], [0, SQUADRETTA.lato]],
      misure: `triangolo ${SQUADRETTA.lato} × ${SQUADRETTA.lato}, spessore ${S} mm`,
      fori: [{ x: FORO_SQUADRETTA.x, y: yForo, d: FORO_SQUADRETTA.d, testo: `Foro Ø${FORO_SQUADRETTA.d} a ${FORO_SQUADRETTA.x} mm dal lato verticale e a ${FORO_SQUADRETTA.sopraIlPiede} mm sopra i listelli (${yForo} mm dal piede).` }],
    },
    ...[2 * S, 0].map((z, i) => ({
      ...tavola({ id: `listello-${i + 1}`, nome: 'Listelli del piede (2)', l: SQUADRETTA.lato, h: SQUADRETTA.piede, s: S, a: [0, 0, z] }),
      contorno: contornoListello,
      misure: `${SQUADRETTA.lato} × ${SQUADRETTA.piede} × ${S} mm, una testa tagliata a 45°`,
      esploso: [0, 0, i ? -0.6 : 0.6],
      montaggio: 'Ai due lati della squadretta, a filo del piede: la testa segue il lato inclinato.',
      nascosto: i > 0,
    })),
  ];

  const quoteSquadretta = [
    quota('squadretta', [0, 0, spessore], [SQUADRETTA.lato, 0, spessore], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),

    // Altezze, a destra: il piede e il resto, fino alla punta.
    quota('listello-1', [SQUADRETTA.lato, 0, spessore], [SQUADRETTA.lato, SQUADRETTA.piede, spessore], DESTRA, 25),
    quota('squadretta', [SQUADRETTA.lato, SQUADRETTA.piede, spessore], [0, SQUADRETTA.lato, spessore], DESTRA, 25),
    quota('squadretta', [SQUADRETTA.lato, 0, spessore], [0, SQUADRETTA.lato, spessore], DESTRA, 55),

    // Foro.
    quota('squadretta', [0, SQUADRETTA.lato, zAnima[1]], [FORO_SQUADRETTA.x, yForo, zAnima[1]], SOPRA, 20),
    quota('squadretta', [0, SQUADRETTA.piede, zAnima[1]], [FORO_SQUADRETTA.x, yForo, zAnima[1]], SINISTRA, 25),
    quota('squadretta', [FORO_SQUADRETTA.x, yForo - FORO_SQUADRETTA.d / 2, zAnima[1]], [FORO_SQUADRETTA.x, yForo + FORO_SQUADRETTA.d / 2, zAnima[1]], DESTRA, xIpotenusa(yForo) - FORO_SQUADRETTA.x + 15, { prefisso: 'Ø', staccoTesto: 12 }),

    // I tre strati.
    quota('listello-2', [SQUADRETTA.lato, 0, 0], [SQUADRETTA.lato, 0, zAnima[0]], DESTRA, 20, { staccoTesto: 9, spostaTesto: -6, alt: { dir: SOTTO, dist: 20, staccoTesto: 9, spostaTesto: -6 } }),
    quota('squadretta', [SQUADRETTA.lato, 0, zAnima[0]], [SQUADRETTA.lato, 0, zAnima[1]], DESTRA, 20, { staccoTesto: 9, alt: { dir: SOTTO, dist: 20, staccoTesto: 9 } }),
    quota('listello-1', [SQUADRETTA.lato, 0, zAnima[1]], [SQUADRETTA.lato, 0, spessore], DESTRA, 20, { staccoTesto: 9, spostaTesto: 6, alt: { dir: SOTTO, dist: 20, staccoTesto: 9, spostaTesto: 6 } }),
  ];

  // --- Blocco a V: largo 80 lungo x, lungo 119 in profondità, le viti sulla testa davanti. ---
  const xFori = [FORI.dalFianco, BLOCCO.l - FORI.dalFianco]; // 9,5 e 70,5
  const zForiBlocco = BLOCCO.p / 2; // 59,5
  const yFondoV = BLOCCO.h - BLOCCO.v; // 9
  const xV = [BLOCCO.l / 2 - BLOCCO.v, BLOCCO.l / 2 + BLOCCO.v]; // 19 e 61: la V è a 90°
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ({ ...pezzo, nome: '', ferramenta: true, nascosto: true });

  const pezziBlocco = [
    {
      ...tavola({
        id: 'blocco',
        nome: 'Blocco a V',
        l: BLOCCO.l,
        h: BLOCCO.h,
        // Il profilo a V si estrude da dietro in avanti, a fette dove passano i due fori verticali.
        strati: stratiConForiVerticali(BLOCCO.p, xFori.map((x) => ({ x: zForiBlocco, u: x, d: FORI.d, da: -1, a: BLOCCO.h + 1 }))),
        materiale: 'legno',
      }),
      contorno: [[0, 0], [BLOCCO.l, 0], [BLOCCO.l, BLOCCO.h], [xV[1], BLOCCO.h], [BLOCCO.l / 2, yFondoV], [xV[0], BLOCCO.h], [0, BLOCCO.h]],
      bordoPieno: true,
      misure: `${BLOCCO.l} × ${BLOCCO.h} × ${BLOCCO.p} mm`,
      dettagli: [
        `Gola a V a 90° per tutta la lunghezza, profonda ${BLOCCO.v} mm e larga ${2 * BLOCCO.v} mm in alto, in mezzeria.`,
        `Due fori verticali Ø${FORI.d} a metà lunghezza, a circa ${virgola(FORI.dalFianco)} mm dai fianchi (posizione stimata).`,
      ],
    },
    ...xFori.flatMap((x, i) => [
      ferro({
        ...tondo({ id: `vite-${i + 1}`, nome: 'Viti a testa bombata a croce (2)', d: VITI.testa.d, lunghezza: VITI.testa.h, centro: [x, VITI.dalBasso, BLOCCO.p], materiale: 'acciaio' }),
        misure: `testa Ø${VITI.testa.d} circa`,
        esploso: [0, 0, 0.8],
        montaggio: `Nella testa davanti del blocco, a circa ${virgola(FORI.dalFianco)} mm dai fianchi e ${VITI.dalBasso} mm dal basso: la testa sporge sotto il filo del blocco (così nel disegno).`,
        nascosto: i > 0,
      }),
      muto({ ...tondo({ id: `vite-${i + 1}-gambo`, d: VITI.d, lunghezza: VITI.lunghezza, centro: [x, VITI.dalBasso, BLOCCO.p - VITI.lunghezza], materiale: 'acciaio' }), esploso: [0, 0, 0.8] }),
    ]),
  ];

  const quoteBlocco = [
    quota('blocco', [0, 0, BLOCCO.p], [BLOCCO.l, 0, BLOCCO.p], SOTTO, 22, { alt: { dir: DAVANTI, dist: 22 } }),
    quota('blocco', [BLOCCO.l, 0, BLOCCO.p], [BLOCCO.l, BLOCCO.h, BLOCCO.p], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocco', [0, BLOCCO.h, BLOCCO.p], [BLOCCO.l / 2, yFondoV, BLOCCO.p], SINISTRA, 20),
    quota('blocco', [BLOCCO.l, BLOCCO.h, 0], [BLOCCO.l, BLOCCO.h, BLOCCO.p], DESTRA, 32, { alt: { dir: SOPRA, dist: 20 } }),
    quota('blocco', [xFori[0], BLOCCO.h, zForiBlocco - FORI.d / 2], [xFori[0], BLOCCO.h, zForiBlocco + FORI.d / 2], SINISTRA, xFori[0] + 20, { prefisso: 'Ø', staccoTesto: 12 }),

    // Non quotata: la posizione dei fori (e delle viti) dal fianco.
    quota('blocco', [0, BLOCCO.h, zForiBlocco], [xFori[0], BLOCCO.h, zForiBlocco], DIETRO, zForiBlocco + 18, { testo: `≈${virgola(FORI.dalFianco)}`, stimata: true, staccoTesto: 8 }),
  ];

  // --- Piastrina: sopra la piastrina 80 × 30, sotto il tassello. ---
  const xTassello = (PIASTRINA.l - TASSELLO.l) / 2; // 27,5
  const ySopra = 2 * S; // 18
  const pezziPiastrina = [
    {
      ...tavola({ id: 'piastrina', nome: 'Piastrina con due fori', l: PIASTRINA.l, h: PIASTRINA.p, s: S, piano: 'sopra', a: [0, S, 0] }),
      misure: `${PIASTRINA.l} × ${PIASTRINA.p} × ${S} mm`,
      fori: xFori.map((x, i) => ({
        x,
        y: PIASTRINA.p / 2,
        d: FORI.d,
        ...(i ? { muto: true } : { testo: `Due fori Ø${FORI.d} a metà profondità, a circa ${virgola(FORI.dalFianco)} mm dai fianchi: lo stesso passo (${BLOCCO.l - 2 * FORI.dalFianco} mm) dei fori del blocco a V (posizione stimata).` }),
      })),
    },
    {
      ...tavola({ id: 'tassello', nome: 'Tassello', l: TASSELLO.l, h: PIASTRINA.p, s: S, piano: 'sopra', a: [xTassello, 0, 0] }),
      misure: `${TASSELLO.l} circa × ${PIASTRINA.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      montaggio: `Sotto la piastrina, in mezzeria. La larghezza (circa ${TASSELLO.l} mm) è stimata; la profondità non si vede: qui è quella della piastrina.`,
      dettagli: ['Sulla faccia inferiore il disegno segna una riga sottile, spessa circa 1 mm, non quotata (forse un feltro o una gomma): non è modellata.'],
    },
  ];

  const quotePiastrina = [
    quota('piastrina', [PIASTRINA.l, ySopra, 0], [PIASTRINA.l, ySopra, PIASTRINA.p], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastrina', [PIASTRINA.l, S, PIASTRINA.p], [PIASTRINA.l, ySopra, PIASTRINA.p], DESTRA, 20, { staccoTesto: 9, spostaTesto: 3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 9, spostaTesto: 3 } }),
    quota('tassello', [xTassello + TASSELLO.l, 0, PIASTRINA.p], [xTassello + TASSELLO.l, S, PIASTRINA.p], DESTRA, xTassello + 20, { staccoTesto: 9, spostaTesto: -3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 9, spostaTesto: -3 } }),
    quota('piastrina', [xFori[0], ySopra, PIASTRINA.p / 2 - FORI.d / 2], [xFori[0], ySopra, PIASTRINA.p / 2 + FORI.d / 2], SINISTRA, xFori[0] + 20, { prefisso: 'Ø', staccoTesto: 12 }),

    // Non quotate: la larghezza della piastrina e quella del tassello.
    quota('piastrina', [0, 0, PIASTRINA.p], [PIASTRINA.l, 0, PIASTRINA.p], SOTTO, 40, { testo: `≈${PIASTRINA.l}`, stimata: true, alt: { dir: DAVANTI, dist: 40 } }),
    quota('tassello', [xTassello, 0, PIASTRINA.p], [xTassello + TASSELLO.l, 0, PIASTRINA.p], SOTTO, 18, { testo: `≈${TASSELLO.l}`, stimata: true, alt: { dir: DAVANTI, dist: 18 } }),
  ];

  const origineSquadretta = [0, 0, profondita - spessore];
  const origineBlocco = [SQUADRETTA.lato + STACCO.blocco, 0, 0];
  const originePiastrina = [origineBlocco[0] + BLOCCO.l + STACCO.piastrina, 0, profondita - PIASTRINA.p];
  const pezzi = [
    ...pezziSquadretta.map((p) => sposta(p, origineSquadretta)),
    ...pezziBlocco.map((p) => sposta(p, origineBlocco)),
    ...pezziPiastrina.map((p) => sposta(p, originePiastrina)),
  ];
  const quote = [
    ...quoteSquadretta.map((q) => sposta(q, origineSquadretta)),
    ...quoteBlocco.map((q) => sposta(q, origineBlocco)),
    ...quotePiastrina.map((q) => sposta(q, originePiastrina)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Sono tre oggetti distinti dello stesso foglio (48-54 · 3), qui in fila: la squadretta, il blocco a V e la piastrina, che il foglio disegna sopra il blocco. La battuta da 800 dello stesso foglio ha la sua pagina.',
    `Squadretta: i due listelli del piede sono disegnati con la testa tagliata lungo il lato inclinato; tutte le misure sono quotate.`,
    `Blocco a V: la quota ${BLOCCO.v} è la profondità della gola, che risulta a 90° e larga ${2 * BLOCCO.v} mm. I due fori Ø${FORI.d} sono verticali, a metà lunghezza; la loro distanza dai fianchi (circa ${virgola(FORI.dalFianco)} mm, in arancione) non è quotata. Essendo perpendicolari all'estrusione del profilo, il modello li rende a gradini.`,
    `Le due viti del blocco: la vista frontale mostra due teste a croce grigie (Ø${VITI.testa.d} circa) in basso, in asse coi fori, col centro a circa ${VITI.dalBasso} mm dal piede, così che sporgono di un paio di millimetri sotto il blocco; nella vista dall'alto le stesse teste sporgono dalla testa davanti. Sono rese come due viti infisse nella testa del blocco, con gambo indicativo. A che cosa servano non è nel disegno: distano ${BLOCCO.l - 2 * FORI.dalFianco} mm e sono alla stessa altezza, come due teste che scorrano in una guida a T; è solo un'ipotesi.`,
    `Piastrina: la larghezza non è quotata (è disegnata larga quanto il blocco, ${PIASTRINA.l} mm, in arancione), come la larghezza del tassello (circa ${TASSELLO.l} mm, in arancione); la profondità del tassello non si vede. I due fori Ø${FORI.d} hanno lo stesso passo di quelli del blocco: con ogni probabilità la piastrina si stringe sul blocco con due viti passanti e il tassello preme il pezzo nella V. È una lettura: il foglio non ha testo.`,
    'Sotto il tassello il disegno segna una riga sottile non quotata: non è modellata.',
  ];

  return { pezzi, quote, note };
}
