// Foglio 87-91_3 — un basamento di legno (viste dall'alto, da sinistra, frontale e da destra) e,
// ai lati della vista dall'alto, due pannelli col listello. Il basamento: una base 308 × 210 × 30
// con sopra, a sinistra, una parete spessa 40 e alta 200 con un incavo largo 120 che scende fino a
// 100 mm dalla base e, a destra, due montanti 80 × 60 alti 200 con 90 mm di luce tra loro; in
// cima, quattro M4. I pannelli: 120 × 200 × 9, ciascuno su un listello 40 × 30 lungo 200 con due
// fori di traverso (Ø8 in uno, Ø10 nell'altro).
//
// Il basamento è in piedi sul banco: x da sinistra (la parete) a destra (i montanti), il dietro
// a z = 0, il davanti a z = 210. I pannelli sono sdraiati sul loro listello, come sul foglio.
// I tre oggetti sono scalati in diagonale (il pannello coi fori Ø8 dietro a sinistra, quello coi
// fori Ø10 davanti a destra) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';

export const id = 'basamento-308-pannelli-120';
export const foglio = '87-91_3';
export const nome = 'Basamento 308 × 210 con parete e due montanti alti 200, e due pannelli 120 × 200';
export const descrizione = 'Base 308 × 210 × 30 con una parete da 40 alta 200 (incavo largo 120 fino a 100 mm dalla base) e due montanti 80 × 60 alti 200 a 188 mm dalla parete; due pannelli 120 × 200 × 9 su un listello 40 × 30 con due fori Ø8 o Ø10.';

export const opzioni = [];

// --- Basamento ---
const BASE = { l: 308, p: 210, s: 30 };
const ALTEZZA = 200; // di parete e montanti, sopra la base
const PARETE = { s: 40, incavo: { larghezza: 120, fondo: 100 } }; // fondo: quanto resta sotto l'incavo
const MONTANTE = { l: 80, p: 60 };
const M4 = { d: 4, inserto: 6, lunghezza: 10, dalFianco: 12, dalBordo: 20 }; // solo «M4» è scritto: il resto è letto dal disegno

// --- Pannelli col listello ---
const PANNELLO = { l: 120, p: 200, s: 9 };
const LISTELLO = { l: 40, h: 30 };
const FORI_LISTELLO = { dalleTeste: 15 }; // non quotato
const SPORGE = 7; // di quanto il listello esce dal bordo del pannello coi fori Ø10: non quotato

// Dove stanno i due pannelli rispetto al basamento: non sono misure.
const POSTO = { sinistro: [-200, 0, -270], destro: [390, 0, 280] };

export function costruisci() {
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });

  // --- Basamento ---
  const zFronte = BASE.p; // 210
  const yBase = BASE.s; // 30
  const yCima = yBase + ALTEZZA; // 230
  const xMontanti = BASE.l - MONTANTE.l; // 228
  const luce = xMontanti - PARETE.s; // 188
  const zIncavo = [(BASE.p - PARETE.incavo.larghezza) / 2, (BASE.p + PARETE.incavo.larghezza) / 2]; // 45 e 165
  const zMontanti = [0, BASE.p - MONTANTE.p]; // bordo dietro dei due montanti: 0 e 150
  const yIncavo = yBase + PARETE.incavo.fondo; // 130
  const zM4 = [M4.dalBordo, BASE.p - M4.dalBordo]; // 20 e 190
  const xM4 = [M4.dalFianco, BASE.l - M4.dalFianco]; // 12 e 296
  const sede = (x, y) => ({ x, y, d: M4.inserto });
  // Nei profili visti dall'alto y parte dal bordo davanti del pezzo.
  const incavo = [[-1, zIncavo[0]], [PARETE.s + 1, zIncavo[0]], [PARETE.s + 1, zIncavo[1]], [-1, zIncavo[1]]];
  const testoM4 = `In cima un M4 a circa ${M4.dalFianco} mm dal fianco esterno e ${M4.dalBordo} mm dal bordo (posizione letta dal disegno).`;

  const montante = (i, extra) => ({
    ...tavola({
      id: `montante-${i + 1}`,
      nome: 'Montanti (2)',
      l: MONTANTE.l,
      h: MONTANTE.p,
      strati: [{ s: ALTEZZA - M4.lunghezza }, { s: M4.lunghezza, fori: [sede(xM4[1] - xMontanti, zMontanti[i] + MONTANTE.p - zM4[i])] }],
      piano: 'sopra',
      a: [xMontanti, yBase, zMontanti[i]],
      materiale: 'legno',
    }),
    misure: `${MONTANTE.l} × ${MONTANTE.p} × ${ALTEZZA} mm`,
    esploso: [0, 0.4, 0],
    ...extra,
  });

  const pezziBasamento = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.p, s: BASE.s, piano: 'sopra', materiale: 'legno' }),
    },
    {
      // Dall'alto, a strati dal basso: la parte piena, poi le due spalle ai lati dell'incavo.
      ...tavola({
        id: 'parete',
        nome: 'Parete con incavo',
        l: PARETE.s,
        h: BASE.p,
        strati: [
          { s: PARETE.incavo.fondo },
          { s: ALTEZZA - PARETE.incavo.fondo - M4.lunghezza, tagli: [incavo] },
          { s: M4.lunghezza, tagli: [incavo], fori: zM4.map((z) => sede(xM4[0], zFronte - z)) },
        ],
        piano: 'sopra',
        a: [0, yBase, 0],
        materiale: 'legno',
      }),
      misure: `${PARETE.s} × ${BASE.p} × ${ALTEZZA} mm`,
      esploso: [0, 0.4, 0],
      dettagli: [
        `Al centro un incavo largo ${PARETE.incavo.larghezza} mm (${zIncavo[0]} mm di spalla per parte) che scende dalla cima fino a ${PARETE.incavo.fondo} mm dalla base.`,
        'In cima a ciascuna spalla ' + testoM4.replace('In cima un M4', 'un M4'),
      ],
      montaggio: 'Sopra la base, lungo il fianco sinistro, a filo davanti e dietro.',
    },
    montante(0, {
      dettagli: [testoM4],
      montaggio: `Sopra la base, negli angoli di destra: uno a filo dietro e uno a filo davanti, con ${BASE.p - 2 * MONTANTE.p} mm di luce tra loro e ${luce} mm dalla parete.`,
    }),
    montante(1, { nome: '', nascosto: true }),
    ...[[xM4[0], zM4[0]], [xM4[0], zM4[1]], [xM4[1], zM4[0]], [xM4[1], zM4[1]]].map(([x, z], i) => ({
      ...tondo({ id: `m4-${i + 1}`, nome: 'Inserti filettati M4 (4)', d: M4.inserto, lunghezza: M4.lunghezza, centro: [x, yCima - M4.lunghezza, z], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: M4.d, muto: true }],
      ferramenta: true,
      misure: 'M4',
      esploso: [0, 0.9, 0],
      dettagli: ['Il foglio disegna quattro tondini grigi con la scritta «M4», in cima alla parete e ai montanti, vicino agli angoli: qui sono inserti filettati a filo. Potrebbero essere viti: il foglio non lo dice.'],
      nascosto: i > 0,
    })),
  ];

  const xDestra = BASE.l;
  const zCatenaDx = [0, MONTANTE.p, BASE.p - MONTANTE.p, BASE.p]; // 0, 60, 150, 210
  const zCatenaSx = [0, ...zIncavo, BASE.p]; // 0, 45, 165, 210
  const xCatena = [0, PARETE.s, xMontanti, BASE.l]; // 0, 40, 228, 308
  const quoteBasamento = [
    // Di fronte, sotto: parete, luce, montanti, lunghezza.
    ...xCatena.slice(1).map((x, i) => quota(['parete', 'base', 'montante-2'][i], [xCatena[i], 0, zFronte], [x, 0, zFronte], SOTTO, 15)),
    quota('base', [0, 0, zFronte], [xDestra, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 38 } }),
    // Di fronte, a destra: la base e l'altezza di parete e montanti.
    quota('base', [xDestra, 0, zFronte], [xDestra, yBase, zFronte], DESTRA, 30, { alt: { dir: DAVANTI, dist: 38 } }),
    quota('montante-2', [xDestra, yBase, zFronte], [xDestra, yCima, zFronte], DESTRA, 30, { alt: { dir: DAVANTI, dist: 38 } }),
    // Di fronte, a sinistra: quanto resta della parete sotto l'incavo.
    quota('parete', [0, yBase, zFronte], [0, yIncavo, zFronte], SINISTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),

    // Dall'alto, a destra: i due montanti, la luce tra loro, la profondità.
    ...zCatenaDx.slice(1).map((z, i) => quota(['montante-1', 'base', 'montante-2'][i], [xDestra, yCima, zCatenaDx[i]], [xDestra, yCima, z], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } })),
    quota('base', [xDestra, yCima, 0], [xDestra, yCima, zFronte], DESTRA, 52, { alt: { dir: SOPRA, dist: 61 } }),
    // Dall'alto, a sinistra: le due spalle della parete e l'incavo.
    ...zCatenaSx.slice(1).map((z, i) => quota('parete', [0, yCima, zCatenaSx[i]], [0, yCima, z], SINISTRA, 15, { alt: { dir: SOPRA, dist: 38 } })),
  ];

  // --- Pannelli col listello: `xListello` e `xPannello` sono i fianchi sinistri dei due pezzi. ---
  const yPannello = LISTELLO.h; // 30
  const ySopra = yPannello + PANNELLO.s; // 39
  const zForiListello = [FORI_LISTELLO.dalleTeste, PANNELLO.p - FORI_LISTELLO.dalleTeste];
  const pannello = (lato, foro, xListello, xPannello, montaggio) => [
    {
      ...tavola({ id: `pannello-${lato}`, nome: `Pannello col listello a fori Ø${foro}`, l: PANNELLO.l, h: PANNELLO.p, s: PANNELLO.s, piano: 'sopra', a: [xPannello, yPannello, 0] }),
      esploso: [0, 0.6, 0],
      montaggio,
    },
    {
      // Il listello, visto da destra: i due fori lo attraversano di traverso.
      ...tavola({ id: `listello-${lato}`, nome: `Listello con due fori Ø${foro}`, l: PANNELLO.p, h: LISTELLO.h, s: LISTELLO.l, piano: 'lato', a: [xListello, 0, 0], materiale: 'legno' }),
      fori: zForiListello.map((z, i) => ({
        x: PANNELLO.p - z,
        y: LISTELLO.h / 2,
        d: foro,
        ...(i ? { muto: true } : { testo: `Due fori Ø${foro} da un fianco all'altro, a metà altezza, a circa ${FORI_LISTELLO.dalleTeste} mm dalle teste (posizione non quotata).` }),
      })),
      misure: `${LISTELLO.l} × ${LISTELLO.h} × ${PANNELLO.p} mm`,
    },
  ];

  const xSx = { listello: PANNELLO.l - LISTELLO.l, pannello: 0 }; // listello a filo del bordo destro
  const pezziSinistro = pannello('8', 8, xSx.listello, xSx.pannello, 'Sopra il listello, a filo del suo fianco destro e delle teste.');
  const quoteSinistro = [
    quota('pannello-8', [0, ySopra, 0], [PANNELLO.l, ySopra, 0], DIETRO, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('pannello-8', [0, yPannello, PANNELLO.p], [0, ySopra, PANNELLO.p], SINISTRA, 15, { staccoTesto: 10, spostaTesto: 6 }),
    quota('listello-8', [xSx.listello, 0, PANNELLO.p], [xSx.listello, yPannello, PANNELLO.p], SINISTRA, xSx.listello + 15, { staccoTesto: 12, spostaTesto: -3 }),
    quota('listello-8', [xSx.listello, 0, PANNELLO.p], [PANNELLO.l, 0, PANNELLO.p], SOTTO, 15),
    quota('listello-8', [xSx.listello, LISTELLO.h / 2, zForiListello[0] - 4], [xSx.listello, LISTELLO.h / 2, zForiListello[0] + 4], SOPRA, ySopra - LISTELLO.h / 2 + 15, { prefisso: 'Ø' }),
  ];

  const xDx = { listello: 0, pannello: SPORGE }; // listello che sporge di 7 dal bordo sinistro
  const xFineDx = xDx.pannello + PANNELLO.l; // 127
  const pezziDestro = pannello('10', 10, xDx.listello, xDx.pannello, `Sopra il listello, a filo delle teste: il listello sporge di circa ${SPORGE} mm dal bordo sinistro del pannello (non quotato).`);
  const quoteDestro = [
    quota('pannello-10', [xDx.pannello, ySopra, 0], [xFineDx, ySopra, 0], DIETRO, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('pannello-10', [xFineDx, ySopra, 0], [xFineDx, ySopra, PANNELLO.p], DESTRA, 15, { alt: { dir: SOPRA, dist: 38 } }),
    quota('pannello-10', [xFineDx, yPannello, PANNELLO.p], [xFineDx, ySopra, PANNELLO.p], DESTRA, 15, { staccoTesto: 10, spostaTesto: 6 }),
    quota('listello-10', [LISTELLO.l, 0, PANNELLO.p], [LISTELLO.l, yPannello, PANNELLO.p], DESTRA, xFineDx - LISTELLO.l + 15, { staccoTesto: 12, spostaTesto: -3 }),
    quota('listello-10', [0, 0, PANNELLO.p], [LISTELLO.l, 0, PANNELLO.p], SOTTO, 15),
    quota('listello-10', [LISTELLO.l, LISTELLO.h / 2, zForiListello[0] - 5], [LISTELLO.l, LISTELLO.h / 2, zForiListello[0] + 5], SOPRA, ySopra - LISTELLO.h / 2 + 15, { prefisso: 'Ø' }),
    // Non quotata: la sporgenza del listello.
    quota('listello-10', [0, yPannello, PANNELLO.p], [xDx.pannello, yPannello, PANNELLO.p], DAVANTI, 15, { testo: `≈${SPORGE}`, stimata: true, staccoTesto: 10 }),
  ];

  const pezzi = [
    ...pezziSinistro.map((p) => sposta(p, POSTO.sinistro)),
    ...pezziBasamento,
    ...pezziDestro.map((p) => sposta(p, POSTO.destro)),
  ];
  const quote = [
    ...quoteSinistro.map((q) => sposta(q, POSTO.sinistro)),
    ...quoteBasamento,
    ...quoteDestro.map((q) => sposta(q, POSTO.destro)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 87-91 è in tre fogli (questo è il terzo): basamento e pannelli sono disegnati staccati, senza dire come si montano tra loro e con i pezzi degli altri due fogli. Qui i due pannelli stanno uno dietro a sinistra e uno davanti a destra del basamento, così che nessuna vista li sovrapponga: le distanze non sono misure.',
    `Basamento: l'incavo della parete (largo ${PARETE.incavo.larghezza}, fino a ${PARETE.incavo.fondo} mm dalla base) si legge dalle due viste di lato; la vista dall'alto del foglio disegna la parete come un rettangolo pieno, senza le linee dell'incavo. Il foglio non segna giunti nella parete: qui è un pezzo solo.`,
    `Le quote ${MONTANTE.p}, ${BASE.p - 2 * MONTANTE.p}, ${MONTANTE.p} e ${BASE.p} compaiono sia nella vista dall'alto sia in quella da destra, e ${BASE.p} anche in quella da sinistra: qui sono una volta sola.`,
    `«M4» è scritto accanto a uno dei quattro tondini grigi in cima a parete e montanti: non è una quota. Sono resi come inserti filettati Ø${M4.inserto} lunghi ${M4.lunghezza} mm, a filo; posizione (a circa ${M4.dalFianco} mm dai fianchi esterni e ${M4.dalBordo} mm dai bordi davanti e dietro) e misure sono lette dal disegno.`,
    `Pannelli: il foglio ne disegna due, visti dall'alto, di fronte e di lato (la vista di lato è ruotata di un quarto di giro). Quello di sinistra ha il listello a filo del bordo destro e due fori Ø8; quello di destra ha il listello sotto il bordo sinistro, che sporge di circa ${SPORGE} mm (non quotato: in arancione), e due fori Ø10. La lunghezza ${PANNELLO.p} è quotata solo su quello di destra: l'altro è disegnato uguale.`,
    `I fori dei listelli sono disegnati a metà altezza e a circa ${FORI_LISTELLO.dalleTeste} mm dalle teste (posizione non quotata). Che attraversino il listello da un fianco all'altro è una lettura: il foglio li mostra solo di lato.`,
  ];

  return { pezzi, quote, note };
}
