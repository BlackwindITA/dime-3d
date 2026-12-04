// Foglio 62-63 — una staffa in piatto di metallo 12 × 3 piegato a U (vista dall'alto, frontale e da
// sinistra): il tratto davanti, di taglio, è lungo 210; il lato sinistro scende verso dietro; il
// tratto dietro è di piatto, 26 mm più in basso, e porta due viti M5 con due cuscinetti Ø14 × 5 a
// 16 mm l'uno dall'altro. A parte, un morsetto di legno (vista frontale e da destra): montante
// 25 × 100 × 17, blocco 25 × 50 × 25 con un canale 12 × 3 e coperchio da 10 chiuso da due viti M4.
//
// La staffa è posata sul tratto dietro (y = 0 è la sua faccia inferiore): x da sinistra a destra,
// il tratto davanti a z da 121 a 124, l'asse delle viti a z = 6. «Sopra» è la vista grande del
// foglio. Il morsetto è in piedi, col coperchio davanti; sta a destra e più avanti della staffa,
// così nessuna delle viste li sovrappone.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'staffa-piatto-210';
export const foglio = '62-63';
export const nome = 'Staffa in piatto 12 × 3 con due cuscinetti Ø14 e morsetto';
export const descrizione = 'Piatto di metallo 12 × 3 piegato a U, largo 210 e profondo 118, con due viti M5 e due cuscinetti Ø14 × 5 a 16 mm sul tratto dietro; morsetto di legno 50 × 100 × 35 con un canale 12 × 3 chiuso da un coperchio da 10 e due viti M4.';

export const opzioni = [];

const PIATTO = { l: 12, s: 3 };
const STAFFA = { l: 210, p: 118, luce: 26, dietro: 125 }; // p: dalla faccia davanti all'asse delle viti; dietro (lunghezza del tratto) non è quotata
const VITI = { daSinistra: 110, tra: 16, d: 5, testa: { d: 10, h: 2.3 }, distanziale: { d: 8, h: 4 }, dado: { chiave: 8, h: 3.5 }, sottoIlDado: 2.5 };
const CUSCINETTO = { d: 14, h: 5 };
const SCENDE = 4.5; // di quanto il lato sinistro, di taglio, scende sotto il tratto dietro: letto dal disegno

const MONTANTE = { l: 25, h: 100, p: 17 };
const BLOCCO = { l: 25, h: 50, p: 25 };
const CANALE = { h: 12, p: 3 };
const COPERCHIO = { s: 10 };
const VITI_M4 = { dalBordo: 10, d: 8, h: 3, foro: 4.5 }; // non quotate
const STACCO = { x: 90, z: 85 }; // tra la staffa e il morsetto: non è una misura

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  // --- Staffa ---
  const zAsse = PIATTO.l / 2; // 6: asse delle viti, mezzeria del tratto dietro
  const zFronte = zAsse + STAFFA.p; // 124
  const zInterno = zFronte - PIATTO.s; // 121
  const yDavanti = PIATTO.s + STAFFA.luce; // 29: sotto il tratto davanti
  const ySopra = yDavanti + PIATTO.l; // 41
  const xViti = [VITI.daSinistra - VITI.tra / 2, VITI.daSinistra + VITI.tra / 2]; // 102 e 118
  const yDistanziale = PIATTO.s; // 3
  const yCuscinetto = yDistanziale + VITI.distanziale.h; // 7
  const yTesta = yCuscinetto + CUSCINETTO.h; // 12
  const yPunta = -VITI.dado.h - VITI.sottoIlDado; // −6
  const sviluppo = Math.round((STAFFA.l + Math.hypot(zInterno, yDavanti + PIATTO.l / 2 - PIATTO.s / 2) + STAFFA.dietro - PIATTO.s) / 10) * 10;

  const piatto = { materiale: 'acciaio', tinta: 0, bordoPieno: true };
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ferro({ ...pezzo, nome: '', nascosto: true });

  const pezziStaffa = [
    {
      ...tavola({ id: 'piatto-davanti', nome: 'Piatto 12 × 3 piegato a U', l: STAFFA.l, h: PIATTO.l, s: PIATTO.s, a: [0, yDavanti, zInterno], ...piatto }),
      misure: `${PIATTO.l} × ${PIATTO.s} mm, sviluppo circa ${sviluppo} mm`,
      dettagli: [
        `Un solo pezzo in tre tratti: davanti, di taglio, lungo ${STAFFA.l} mm; a sinistra, di taglio, che scende verso dietro; dietro, di piatto, lungo circa ${STAFFA.dietro} mm e ${STAFFA.luce} mm più in basso.`,
        'Vicino all\'angolo dietro il piatto è ritorto di un quarto di giro e le pieghe sono tonde: qui i tre tratti sono dritti e a spigolo vivo.',
      ],
    },
    {
      ...tavola({ id: 'piatto-lato', nome: '', l: zInterno, h: ySopra + SCENDE, s: PIATTO.s, piano: 'lato', ...piatto }),
      // Visto da destra, col davanti a sinistra: di taglio, dall'altezza del tratto davanti a quella del tratto dietro.
      contorno: [[0, yDavanti], [zInterno, PIATTO.s / 2 - PIATTO.l / 2], [zInterno, PIATTO.s / 2 + PIATTO.l / 2], [0, ySopra]],
      nascosto: true,
    },
    {
      ...tavola({ id: 'piatto-dietro', nome: '', l: STAFFA.dietro - PIATTO.s, h: PIATTO.l, s: PIATTO.s, piano: 'sopra', a: [PIATTO.s, 0, 0], ...piatto }),
      fori: xViti.map((x) => ({ x: x - PIATTO.s, y: PIATTO.l / 2, d: VITI.d, muto: true })),
      nascosto: true,
    },
    ...xViti.flatMap((x, i) => {
      const n = i + 1;
      return [
        ferro({
          ...tondo({ id: `cuscinetto-${n}`, nome: 'Cuscinetti Ø14 × 5 (2)', d: CUSCINETTO.d, lunghezza: CUSCINETTO.h, centro: [x, yCuscinetto, zAsse], asse: 'y', materiale: 'acciaio' }),
          fori: [{ x: 0, y: 0, d: VITI.d, muto: true }],
          misure: `Ø${CUSCINETTO.d} × ${CUSCINETTO.h} mm, foro ${VITI.d}`,
          esploso: [0, 0.6, 0],
          dettagli: [`Il foglio disegna due dischi Ø${CUSCINETTO.d} alti ${CUSCINETTO.h} sulle viti M5, sollevati dal piatto: sono letti come cuscinetti (le misure sono quelle di un 605). Tra i due restano ${VITI.tra - CUSCINETTO.d} mm.`],
          nascosto: i > 0,
        }),
        ferro({
          ...tondo({ id: `vite-${n}`, nome: 'Viti M5 con dado (2)', d: VITI.d, lunghezza: yTesta - yPunta, centro: [x, yPunta, zAsse], asse: 'y', materiale: 'acciaio' }),
          misure: 'M5 × 16 circa, testa bombata a esagono incassato',
          esploso: [0, 1.2, 0],
          montaggio: `Dall'alto, attraverso il cuscinetto, un distanziale e il piatto, col dado sotto: a ${VITI.tra / 2} mm di qua e di là dal punto a ${VITI.daSinistra} mm dall'estremità sinistra.`,
          nascosto: i > 0,
        }),
        muto({ ...tondo({ id: `vite-${n}-testa`, d: VITI.testa.d, lunghezza: VITI.testa.h, centro: [x, yTesta, zAsse], asse: 'y', materiale: 'acciaio' }), esploso: [0, 1.2, 0] }),
        muto({ ...tondo({ id: `vite-${n}-distanziale`, d: VITI.distanziale.d, lunghezza: VITI.distanziale.h, centro: [x, yDistanziale, zAsse], asse: 'y', materiale: 'acciaio' }), fori: [{ x: 0, y: 0, d: VITI.d, muto: true }], esploso: [0, 0.3, 0] }),
        muto({
          ...tondo({ id: `vite-${n}-dado`, d: VITI.dado.chiave, lunghezza: VITI.dado.h, centro: [x, -VITI.dado.h, zAsse], asse: 'y', materiale: 'acciaio' }),
          contorno: contornoEsagono(VITI.dado.chiave),
          fori: [{ x: 0, y: 0, d: VITI.d, muto: true }],
          esploso: [0, -0.6, 0],
        }),
      ];
    }),
  ];

  const r = CUSCINETTO.d / 2;
  const quoteStaffa = [
    // Dall'alto: i due cuscinetti e l'interasse delle viti.
    ...xViti.map((x, i) => quota(`cuscinetto-${i + 1}`, [x - r, yTesta, zAsse], [x + r, yTesta, zAsse], DIETRO, zAsse + 18, { prefisso: 'Ø', staccoTesto: 8, spostaTesto: i ? 4 : -4 })),
    quota('vite-1', [xViti[0], yTesta, zAsse], [xViti[1], yTesta, zAsse], DAVANTI, 22, { staccoTesto: 8 }),

    // Dall'alto, a destra: dall'asse delle viti al tratto davanti.
    quota('piatto-davanti', [STAFFA.l, ySopra, zAsse], [STAFFA.l, ySopra, zInterno], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('piatto-davanti', [STAFFA.l, ySopra, zInterno], [STAFFA.l, ySopra, zFronte], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOPRA, dist: 15, staccoTesto: 9 } }),
    quota('piatto-davanti', [STAFFA.l, ySopra, zAsse], [STAFFA.l, ySopra, zFronte], DESTRA, 38, { alt: { dir: SOPRA, dist: 38 } }),

    // Di fronte, a destra: il tratto davanti, la luce, lo spessore del tratto dietro.
    quota('piatto-davanti', [STAFFA.l, yDavanti, zFronte], [STAFFA.l, ySopra, zFronte], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piatto-davanti', [STAFFA.l, PIATTO.s, zFronte], [STAFFA.l, yDavanti, zFronte], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piatto-dietro', [STAFFA.l, 0, zFronte], [STAFFA.l, PIATTO.s, zFronte], DESTRA, 15, { staccoTesto: 9, alt: { dir: DAVANTI, dist: 15, staccoTesto: 9 } }),
    quota('cuscinetto-2', [xViti[1] + r, yCuscinetto, zAsse], [xViti[1] + r, yTesta, zAsse], DESTRA, 14, { staccoTesto: 9 }),

    // Di fronte, sotto: le viti lungo la staffa e la lunghezza.
    quota('piatto-davanti', [0, yDavanti, zFronte], [VITI.daSinistra, yDavanti, zFronte], SOTTO, yDavanti - yPunta + 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piatto-davanti', [VITI.daSinistra, yDavanti, zFronte], [STAFFA.l, yDavanti, zFronte], SOTTO, yDavanti - yPunta + 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piatto-davanti', [0, yDavanti, zFronte], [STAFFA.l, yDavanti, zFronte], SOTTO, yDavanti - yPunta + 38, { alt: { dir: DAVANTI, dist: 38 } }),
  ];

  // --- Morsetto: nel suo sistema il montante è a x da 0 a 25, il dietro a z = 0. ---
  const xBlocco = MONTANTE.l; // 25
  const xDestra = xBlocco + BLOCCO.l; // 50
  const yBlocco = (MONTANTE.h - BLOCCO.h) / 2; // 25
  const ySopraBlocco = yBlocco + BLOCCO.h; // 75
  const zCoperchio = BLOCCO.p; // 25
  const zDavanti = zCoperchio + COPERCHIO.s; // 35
  const yCanale = [MONTANTE.h / 2 - CANALE.h / 2, MONTANTE.h / 2 + CANALE.h / 2]; // 44 e 56
  const zCanale = zCoperchio - CANALE.p; // 22
  const yVitiM4 = [yBlocco + VITI_M4.dalBordo, ySopraBlocco - VITI_M4.dalBordo]; // 35 e 65

  const pezziMorsetto = [
    {
      ...tavola({ id: 'montante', nome: 'Montante', l: MONTANTE.l, h: MONTANTE.h, s: MONTANTE.p, materiale: 'legno' }),
      misure: `${MONTANTE.l} × ${MONTANTE.p} × ${MONTANTE.h} mm`,
    },
    {
      // Visto da destra, col davanti a sinistra: il canale è sulla faccia davanti e corre da un fianco all'altro.
      ...tavola({ id: 'blocco', nome: 'Blocco col canale', l: BLOCCO.p, h: BLOCCO.h, s: BLOCCO.l, piano: 'lato', a: [xBlocco, yBlocco, 0], materiale: 'legno' }),
      tagli: [[[-1, yCanale[0] - yBlocco], [CANALE.p, yCanale[0] - yBlocco], [CANALE.p, yCanale[1] - yBlocco], [-1, yCanale[1] - yBlocco]]],
      misure: `${BLOCCO.l} × ${BLOCCO.p} × ${BLOCCO.h} mm`,
      esploso: [0.5, 0, 0],
      dettagli: [`Sulla faccia davanti, a metà altezza, un canale alto ${CANALE.h} mm e profondo ${CANALE.p} da un fianco all'altro: la sezione del piatto della staffa.`],
      montaggio: `Sul fianco destro del montante, a ${yBlocco} mm dal basso e dall'alto, a filo dietro: davanti sporge di ${BLOCCO.p - MONTANTE.p} mm.`,
    },
    {
      ...tavola({ id: 'coperchio', nome: 'Coperchio', l: BLOCCO.l, h: BLOCCO.h, s: COPERCHIO.s, a: [xBlocco, yBlocco, zCoperchio] }),
      fori: yVitiM4.map((y, i) => ({
        x: BLOCCO.l / 2,
        y: y - yBlocco,
        d: VITI_M4.foro,
        ...(i ? { muto: true } : { testo: `Due fori per le viti M4, in mezzeria, a circa ${VITI_M4.dalBordo} mm dal bordo alto e dal bordo basso (posizioni lette dal disegno).` }),
      })),
      esploso: [0, 0, 0.7],
      montaggio: 'Davanti al blocco, chiude il canale: le due viti M4 lo stringono sul piatto.',
    },
    ...yVitiM4.map((y, i) =>
      ferro({
        ...tondo({ id: `vite-m4-${i + 1}`, nome: 'Viti M4 a testa bombata (2)', d: VITI_M4.d, lunghezza: VITI_M4.h, centro: [xBlocco + BLOCCO.l / 2, y, zDavanti], materiale: 'acciaio' }),
        misure: `M4, testa circa Ø${VITI_M4.d} mm`,
        esploso: [0, 0, 1.2],
        dettagli: ['Si vede solo la testa, a esagono incassato, con una rondella: la lunghezza non è indicata.'],
        nascosto: i > 0,
      }),
    ),
  ];

  const quoteMorsetto = [
    // Di fronte: larghezze sotto, altezze a destra.
    quota('montante', [0, 0, MONTANTE.p], [MONTANTE.l, 0, MONTANTE.p], SOTTO, 15, { alt: { dir: DAVANTI, dist: zDavanti - MONTANTE.p + 18 } }),
    quota('blocco', [xBlocco, yBlocco, zDavanti], [xDestra, yBlocco, zDavanti], SOTTO, yBlocco + 15, { alt: { dir: DAVANTI, dist: 18 } }),
    quota('montante', [xBlocco, 0, 0], [xBlocco, yBlocco, 0], DESTRA, BLOCCO.l + 15, { alt: { dir: DIETRO, dist: 15 } }),
    quota('blocco', [xDestra, yBlocco, 0], [xDestra, ySopraBlocco, 0], DESTRA, 15, { alt: { dir: DIETRO, dist: 15 } }),
    quota('montante', [xBlocco, ySopraBlocco, 0], [xBlocco, MONTANTE.h, 0], DESTRA, BLOCCO.l + 15, { alt: { dir: DIETRO, dist: 15 } }),
    quota('montante', [xBlocco, 0, 0], [xBlocco, MONTANTE.h, 0], DESTRA, BLOCCO.l + 38, { alt: { dir: DIETRO, dist: 38 } }),

    // Di lato: profondità del montante e del canale (sopra), del blocco e del coperchio (sotto), altezza del canale.
    quota('montante', [0, MONTANTE.h, 0], [0, MONTANTE.h, MONTANTE.p], SOPRA, 15, { alt: { dir: SINISTRA, dist: 15 } }),
    quota('blocco', [xDestra, yCanale[1], zCanale], [xDestra, yCanale[1], zCoperchio], SOPRA, MONTANTE.h - yCanale[1] + 15, { staccoTesto: 9 }),
    quota('blocco', [xDestra, yBlocco, 0], [xDestra, yBlocco, zCoperchio], SOTTO, yBlocco + 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('coperchio', [xDestra, yBlocco, zCoperchio], [xDestra, yBlocco, zDavanti], SOTTO, yBlocco + 15, { staccoTesto: 9, alt: { dir: DESTRA, dist: 15, staccoTesto: 9 } }),
    quota('blocco', [xDestra, yCanale[0], zCoperchio], [xDestra, yCanale[1], zCoperchio], DAVANTI, COPERCHIO.s + VITI_M4.h + 15),
  ];

  const origineMorsetto = [STAFFA.l + STACCO.x, 0, zFronte + STACCO.z];
  const pezzi = [...pezziStaffa, ...pezziMorsetto.map((p) => sposta(p, origineMorsetto))];
  const quote = [...quoteStaffa, ...quoteMorsetto.map((q) => sposta(q, origineMorsetto))];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna staffa e morsetto separati: qui il morsetto sta a destra e più avanti della staffa, e la distanza tra loro non è una misura.',
    `La staffa è un solo piatto ${PIATTO.l} × ${PIATTO.s} (grigio nel disegno: metallo, non è detto quale) piegato a U: i ${STAFFA.p} mm vanno dalla faccia davanti all'asse delle due viti, i ${STAFFA.p - PIATTO.s} dalla faccia interna del tratto davanti allo stesso asse. Il lato sinistro scende verso dietro e vicino all'angolo il piatto è ritorto di un quarto di giro, così il tratto dietro è di piatto: torsione e pieghe tonde non sono modellate (tratti dritti, a spigolo vivo; il lato sinistro arriva di taglio fino all'angolo, circa ${virgola(SCENDE)} mm sotto il tratto dietro).`,
    `Non sono quotati, e sono letti dal disegno: la lunghezza del tratto dietro (circa ${STAFFA.dietro} mm, finisce a filo del secondo cuscinetto) e, delle viti M5, testa, distanziale sotto il cuscinetto (circa ${VITI.distanziale.h} mm) e dado.`,
    `I due dischi Ø${CUSCINETTO.d} alti ${CUSCINETTO.h} sulle viti M5 sono letti come cuscinetti a sfere (misure di un 605): a ${VITI.tra} mm d'interasse lasciano tra loro ${VITI.tra - CUSCINETTO.d} mm, con ogni probabilità per guidare una lama. Il foglio non lo dice.`,
    `Le quote ${VITI.daSinistra} e ${STAFFA.l - VITI.daSinistra} arrivano al punto di mezzo tra le due viti. Nel disegno la luce tra i due tratti misura circa 29 mm e la profondità circa 121: qui valgono le quote scritte (${STAFFA.luce} e ${STAFFA.p}).`,
    `Il canale del morsetto (${CANALE.h} × ${CANALE.p}) ha la sezione del piatto: con ogni probabilità il coperchio stringe lì il tratto davanti della staffa, che così si regola in lunghezza. Il foglio non mostra i due oggetti montati.`,
    `Delle viti M4 del coperchio si vedono solo le teste: la posizione (in mezzeria, a circa ${VITI_M4.dalBordo} mm dai bordi) è letta dal disegno. Come sono uniti montante e blocco non è indicato.`,
  ];

  return { pezzi, quote, note };
}
