// Foglio 44 — base 640 × 400 × 30 con due testate 40 × 45 che reggono due alberi Ø20 lunghi 600
// su supporti, una battuta 40 × 30 in tre pezzi e due asole da 8 nella base; a parte, il carrello
// 215 × 300 × 15 con quattro cuscinetti lineari e un listello 15 × 9 (base: vista dall'alto, di
// fianco e frontale; carrello: vista dall'alto e di fianco).
//
// La base è sdraiata: lunga 640 lungo x, profonda 400 (z da 0 a 400, il davanti a 400). «Sopra» è
// la vista grande del foglio, «Fronte» quella sotto. Il carrello sta a sinistra della base, come
// nel foglio, all'altezza di lavoro: sfilato dagli alberi, coi cuscinetti in asse con essi e la
// tavola sotto.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';

export const id = 'base-alberi-640';
export const foglio = '44';
export const nome = 'Base 640 × 400 con due alberi Ø20 e carrello 215 × 300';
export const descrizione = 'Base 640 × 400 × 30 con due testate 40 × 45, due alberi Ø20 lunghi 600 su supporti, una battuta 40 × 30 in tre pezzi e due asole da 8; carrello 215 × 300 × 15 su quattro cuscinetti lineari.';

export const opzioni = [];

const BASE = { l: 640, p: 400, s: 30 };
const TESTATA = { l: 40, h: 45 };
const BATTUTA = { l: 40, h: 30, x: 128, centro: 40, vano: 20 }; // x = 40 + 88
const ASOLA = { larghezza: 8, dalDietro: 104, tra: 52, da: 40, a: 168 }; // lungo x: dalla testata alla battuta
const ALBERO = { d: 20, l: 600, sopraLaTestata: 31, dalBordo: 77 }; // dalBordo: stimato
const SUPPORTO = { s: 20, l: 60, h: 51, piede: 10, corpo: 30 }; // non quotato: stimato
const CARRELLO = { l: 215, p: 300, s: 15 };
const CUSCINETTO = { l: 50, p: 54, h: 41, asse: 21, asseDalBordo: 27 }; // quotato solo l'asse (21)
const LISTELLO = { p: 15, h: 9, dalDietro: 172 }; // la posizione è stimata
const TRATTEGGIO = 10; // dal cuscinetto alla linea tratteggiata del carrello
const TAGLIO = { base: { da: BATTUTA.x, a: 510 }, carrello: { dalDietro: 88, da: 39, a: 174 } }; // linee rosse
const STACCO = 165; // tra il carrello e la base, per le quote

export function costruisci() {
  const zFronte = BASE.p; // 400
  const yTestate = BASE.s; // 30
  const ySopraTestate = yTestate + TESTATA.h; // 75
  const yAsse = ySopraTestate + ALBERO.sopraLaTestata; // 106
  const yBattuta = yTestate + BATTUTA.h; // 60
  const xDx = BASE.l - TESTATA.l; // 600
  const xBattutaDx = BATTUTA.x + BATTUTA.l; // 168
  const zAlberi = [ALBERO.dalBordo, BASE.p - ALBERO.dalBordo]; // 77 e 323
  const zAsole = [ASOLA.dalDietro, ASOLA.dalDietro + ASOLA.larghezza + ASOLA.tra]; // 104 e 164
  const zTaglio = ASOLA.dalDietro + ASOLA.larghezza + ASOLA.tra / 2; // 138: a metà tra le asole
  // Battuta: un vano da 20 a cavallo di ogni asola, un pezzo da 40 in mezzo.
  const zCentro = zTaglio - BATTUTA.centro / 2; // 118
  const zVani = [zCentro - BATTUTA.vano, zCentro + BATTUTA.centro]; // 98 e 158
  const tratti = [[0, zVani[0]], [zCentro, zCentro + BATTUTA.centro], [zVani[1] + BATTUTA.vano, BASE.p]];
  const xAlbero = (BASE.l - ALBERO.l) / 2; // 20: gli alberi finiscono a filo dei supporti

  // Nei pezzi sdraiati il profilo si disegna dall'alto, col davanti in basso: y = profondità − z.
  const rettangolo = (x0, z0, x1, z1, profondita) => [[x0, profondita - z1], [x1, profondita - z1], [x1, profondita - z0], [x0, profondita - z0]];

  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });

  // Supporto d'albero visto di fianco: piede largo, corpo stretto col foro.
  const fiancoCorpo = (SUPPORTO.l - SUPPORTO.corpo) / 2;
  const contornoSupporto = [
    [0, 0], [SUPPORTO.l, 0], [SUPPORTO.l, SUPPORTO.piede], [SUPPORTO.l - fiancoCorpo, SUPPORTO.piede],
    [SUPPORTO.l - fiancoCorpo, SUPPORTO.h], [fiancoCorpo, SUPPORTO.h], [fiancoCorpo, SUPPORTO.piede], [0, SUPPORTO.piede],
  ];
  const supporti = [xAlbero, xDx].flatMap((x, i) =>
    zAlberi.map((z, j) =>
      ferro({
        ...tavola({ id: `supporto-${i * 2 + j + 1}`, nome: 'Supporti d\'albero Ø20 (4)', l: SUPPORTO.l, h: SUPPORTO.h, s: SUPPORTO.s, piano: 'lato', a: [x, ySopraTestate, z - SUPPORTO.l / 2], materiale: 'alluminio' }),
        contorno: contornoSupporto,
        fori: [{ x: SUPPORTO.l / 2, y: ALBERO.sopraLaTestata, d: ALBERO.d, muto: true }],
        bordoPieno: true,
        misure: `asse a ${ALBERO.sopraLaTestata} mm dall'appoggio; circa ${SUPPORTO.l} × ${SUPPORTO.s} mm, alti circa ${SUPPORTO.h} mm`,
        montaggio: 'Sopra le testate, sulla metà interna, con due viti ciascuno: le facce esterne distano 600 mm.',
        nascosto: i + j > 0,
      }),
    ),
  );

  // Cuscinetto lineare visto di fianco, appoggiato sul piano: l'asse è a 21 mm dall'appoggio.
  const spalla = 35;
  const contornoCuscinetto = [
    [0, 0], [CUSCINETTO.p, 0], [CUSCINETTO.p, spalla], [CUSCINETTO.p - 7, spalla],
    [CUSCINETTO.p - 13, CUSCINETTO.h], [13, CUSCINETTO.h], [7, spalla], [0, spalla],
  ];
  const xCuscinetti = [0, CARRELLO.l - CUSCINETTO.l];
  const zCuscinetti = [0, CARRELLO.p - CUSCINETTO.p];
  const cuscinetti = xCuscinetti.flatMap((x, i) =>
    zCuscinetti.map((z, j) =>
      ferro({
        ...tavola({ id: `cuscinetto-${i * 2 + j + 1}`, nome: 'Cuscinetti lineari per albero Ø20 (4)', l: CUSCINETTO.p, h: CUSCINETTO.h, s: CUSCINETTO.l, piano: 'lato', a: [x, CARRELLO.s, z], materiale: 'alluminio' }),
        contorno: contornoCuscinetto,
        fori: [{ x: CUSCINETTO.p / 2, y: CUSCINETTO.asse, d: ALBERO.d, muto: true }],
        bordoPieno: true,
        misure: `asse a ${CUSCINETTO.asse} mm dall'appoggio; circa ${CUSCINETTO.l} × ${CUSCINETTO.p} mm, alti circa ${CUSCINETTO.h} mm`,
        montaggio: `Sopra la tavola del carrello, ai quattro angoli: gli assi sono a circa ${CUSCINETTO.asseDalBordo} mm dai bordi dietro e davanti, cioè a ${CARRELLO.p - 2 * CUSCINETTO.asseDalBordo} mm l'uno dall'altro come gli alberi.`,
        nascosto: i + j > 0,
      }),
    ),
  );

  const pezziBase = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.p, s: BASE.s, piano: 'sopra' }),
      misure: `${BASE.l} × ${BASE.p} × ${BASE.s} mm`,
      tagli: zAsole.map((z) => rettangolo(ASOLA.da, z, ASOLA.a, z + ASOLA.larghezza, BASE.p)),
      esploso: [0, -0.5, 0],
      dettagli: [
        `Due asole passanti larghe ${ASOLA.larghezza} mm, a ${zAsole[0]} e a ${zAsole[1]} mm dal bordo dietro (${ASOLA.tra} mm tra l'una e l'altra): vanno dalla testata sinistra al filo destro della battuta (da ${ASOLA.da} a ${ASOLA.a} mm, lette dal disegno).`,
      ],
    },
    ...[0, xDx].map((x, i) => ({
      ...tavola({ id: `testata-${i + 1}`, nome: 'Testate (2)', l: TESTATA.l, h: BASE.p, s: TESTATA.h, piano: 'sopra', a: [x, yTestate, 0], materiale: 'legno' }),
      misure: `${TESTATA.l} × ${TESTATA.h} × ${BASE.p} mm`,
      montaggio: 'Sopra la base, a filo delle due teste e lunghe quanto la sua profondità.',
      nascosto: i > 0,
    })),
    ...tratti.map(([z0, z1], i) => ({
      ...tavola({ id: `battuta-${i + 1}`, nome: ['Battuta: pezzo dietro', 'Battuta: pezzo centrale', 'Battuta: pezzo davanti'][i], l: BATTUTA.l, h: z1 - z0, s: BATTUTA.h, piano: 'sopra', a: [BATTUTA.x, yTestate, z0], materiale: 'legno' }),
      misure: `${BATTUTA.l} × ${BATTUTA.h} × ${z1 - z0} mm`,
      montaggio: `Sopra la base, a ${BATTUTA.x - TESTATA.l} mm dalla testata sinistra. Tra un pezzo e l'altro resta un vano di ${BATTUTA.vano} mm a cavallo di un'asola.`,
      ...(i === 1 ? { dettagli: ['La linea rossa di taglio lo attraversa a metà.'] } : {}),
    })),
    ...zAlberi.map((z, i) =>
      ferro({
        ...tondo({ id: `albero-${i + 1}`, nome: 'Alberi Ø20 × 600 (2)', d: ALBERO.d, lunghezza: ALBERO.l, centro: [xAlbero, yAsse, z], asse: 'x', materiale: 'acciaio' }),
        esploso: [0, 0.5, 0],
        montaggio: `Nei supporti, con l'asse a ${ALBERO.sopraLaTestata} mm sopra le testate e a circa ${ALBERO.dalBordo} mm dai bordi dietro e davanti (stimato).`,
        nascosto: i > 0,
      }),
    ),
    ...supporti,
  ];

  const pezziCarrello = [
    {
      ...tavola({ id: 'carrello', nome: 'Carrello: tavola', l: CARRELLO.l, h: CARRELLO.p, s: CARRELLO.s, piano: 'sopra' }),
      misure: `${CARRELLO.l} × ${CARRELLO.p} × ${CARRELLO.s} mm`,
      dettagli: [
        `Linea rossa di taglio lunga circa ${TAGLIO.carrello.a - TAGLIO.carrello.da} mm, a circa ${TAGLIO.carrello.dalDietro} mm dal bordo dietro: non è modellata.`,
        `Una linea tratteggiata la attraversa a ${TRATTEGGIO} mm dai cuscinetti dietro: non è modellata.`,
      ],
    },
    {
      ...tavola({ id: 'listello', nome: 'Carrello: listello', l: CARRELLO.l, h: LISTELLO.p, s: LISTELLO.h, piano: 'sopra', a: [0, CARRELLO.s, LISTELLO.dalDietro], materiale: 'legno' }),
      misure: `${CARRELLO.l} × ${LISTELLO.p} × ${LISTELLO.h} mm`,
      esploso: [0, 0.5, 0],
      montaggio: `Sopra la tavola, dalla parte dei cuscinetti, a circa ${LISTELLO.dalDietro} mm dal bordo dietro (stimato).`,
    },
    ...cuscinetti,
  ];

  // Il carrello sta a sinistra della base, sfilato dagli alberi: i cuscinetti restano in asse con essi.
  const yTavola = yAsse - CUSCINETTO.asse - CARRELLO.s; // 70: la faccia inferiore della tavola
  const origineCarrello = [-STACCO - CARRELLO.l, yTavola, ALBERO.dalBordo - CUSCINETTO.asseDalBordo];
  const pezzi = [...pezziBase, ...pezziCarrello.map((p) => sposta(p, origineCarrello))];

  const ySupporti = ySopraTestate + SUPPORTO.h; // 126
  const quoteBase = [
    // Lungo la base, davanti.
    quota('testata-1', [0, 0, zFronte], [TESTATA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('base', [TESTATA.l, 0, zFronte], [BATTUTA.x, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('battuta-3', [BATTUTA.x, 0, zFronte], [xBattutaDx, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('testata-2', [xDx, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('base', [0, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('albero-2', [xAlbero, ySupporti, zAlberi[1]], [xAlbero + ALBERO.l, ySupporti, zAlberi[1]], SOPRA, 18),

    // Altezze: testata sinistra e battuta di fronte; testata destra, base e asse degli alberi dal fianco.
    quota('testata-1', [0, yTestate, zFronte], [0, ySopraTestate, zFronte], SINISTRA, 20),
    quota('battuta-3', [xBattutaDx, yTestate, zFronte], [xBattutaDx, yBattuta, zFronte], DESTRA, 15),
    quota('base', [BASE.l, 0, 0], [BASE.l, yTestate, 0], DIETRO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('testata-2', [BASE.l, yTestate, 0], [BASE.l, ySopraTestate, 0], DIETRO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('supporto-3', [BASE.l, ySopraTestate, 0], [BASE.l, yAsse, 0], DIETRO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    ...zAlberi.map((z, i) => quota(`albero-${i + 1}`, [xAlbero + ALBERO.l, yAsse, z - ALBERO.d / 2], [xAlbero + ALBERO.l, yAsse, z + ALBERO.d / 2], SOPRA, ySupporti - yAsse + 15, { prefisso: 'Ø' })),

    // Profondità, a sinistra: le due asole.
    quota('base', [0, ySopraTestate, 0], [0, ySopraTestate, zAsole[0]], SINISTRA, 25),
    quota('base', [0, ySopraTestate, zAsole[0]], [0, ySopraTestate, zAsole[0] + ASOLA.larghezza], SINISTRA, 25, { staccoTesto: -12 }),
    quota('base', [0, ySopraTestate, zAsole[0] + ASOLA.larghezza], [0, ySopraTestate, zAsole[1]], SINISTRA, 25),
    quota('base', [0, ySopraTestate, zAsole[1]], [0, ySopraTestate, zAsole[1] + ASOLA.larghezza], SINISTRA, 25, { staccoTesto: -12 }),
    quota('base', [0, ySopraTestate, zAsole[1] + ASOLA.larghezza], [0, ySopraTestate, zFronte], SINISTRA, 25),
    quota('base', [BASE.l, 0, 0], [BASE.l, 0, zFronte], DESTRA, 62, { alt: { dir: SOTTO, dist: 20 } }),

    // Battuta: il pezzo centrale e i due vani.
    quota('battuta-2', [BATTUTA.x, yBattuta, zCentro], [BATTUTA.x, yBattuta, zCentro + BATTUTA.centro], SINISTRA, 14),
    ...zVani.map((z) => quota('base', [xBattutaDx, yBattuta, z], [xBattutaDx, yBattuta, z + BATTUTA.vano], DESTRA, 16)),

    // Non quotata: la posizione degli alberi in profondità.
    quota('albero-1', [BASE.l, ySopraTestate, 0], [BASE.l, ySopraTestate, zAlberi[0]], DESTRA, 22, { testo: `≈${ALBERO.dalBordo}`, stimata: true }),
  ];

  const yCarrello = CARRELLO.s; // 15
  const ySopraCarrello = CARRELLO.s + CUSCINETTO.h; // 56
  const quoteCarrello = [
    quota('carrello', [0, 0, CARRELLO.p], [CARRELLO.l, 0, CARRELLO.p], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('carrello', [CARRELLO.l, ySopraCarrello, 0], [CARRELLO.l, ySopraCarrello, CARRELLO.p], DESTRA, 45, { alt: { dir: SOPRA, dist: 45 } }),
    quota('carrello', [CARRELLO.l, 0, CARRELLO.p], [CARRELLO.l, yCarrello, CARRELLO.p], DAVANTI, 75, { alt: { dir: DESTRA, dist: 20 } }),
    quota('cuscinetto-4', [CARRELLO.l, yCarrello, CARRELLO.p], [CARRELLO.l, yCarrello + CUSCINETTO.asse, CARRELLO.p], DAVANTI, 75, { alt: { dir: DESTRA, dist: 20 } }),
    quota('listello', [CARRELLO.l, yCarrello, LISTELLO.dalDietro + LISTELLO.p], [CARRELLO.l, yCarrello + LISTELLO.h, LISTELLO.dalDietro + LISTELLO.p], DAVANTI, 18),
    quota('listello', [0, yCarrello, LISTELLO.dalDietro], [0, yCarrello, LISTELLO.dalDietro + LISTELLO.p], SINISTRA, 20),
    quota('carrello', [0, yCarrello, CUSCINETTO.p], [0, yCarrello, CUSCINETTO.p + TRATTEGGIO], SINISTRA, 20),

    // Non quotate: il listello e la linea rossa, dal bordo dietro.
    quota('listello', [0, yCarrello, 0], [0, yCarrello, LISTELLO.dalDietro], SINISTRA, 45, { testo: `≈${LISTELLO.dalDietro}`, stimata: true }),
    quota('carrello', [0, yCarrello, 0], [0, yCarrello, TAGLIO.carrello.dalDietro], SINISTRA, 70, { testo: `≈${TAGLIO.carrello.dalDietro}`, stimata: true }),
  ];

  const quote = [...quoteBase, ...quoteCarrello.map((q) => sposta(q, origineCarrello))];

  const luceSottoIlCarrello = ySopraTestate + ALBERO.sopraLaTestata - CUSCINETTO.asse - CARRELLO.s - yBattuta; // 10
  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il foglio disegna il carrello a parte, a sinistra della base e allineato con essa: qui è nello stesso posto, all'altezza di lavoro, come sfilato dagli alberi verso sinistra (nella vista «Lato» lo si vede quindi come se fosse montato). Scorre sugli alberi con i cuscinetti in alto e la tavola appesa sotto: dalle quote (${TESTATA.h} + ${ALBERO.sopraLaTestata} − ${CUSCINETTO.asse} − ${CARRELLO.s}) la faccia inferiore passa a ${luceSottoIlCarrello} mm sopra la battuta. Che la tavola stia sotto gli alberi non è scritto: si ricava dalla vista di fianco del carrello, che mette i cuscinetti dalla parte di chi lo guarda dall'alto.`,
    `Linee rosse di taglio, non modellate: sulla base una linea a metà tra le due asole (a ${zTaglio} mm dal bordo dietro), dal filo sinistro della battuta (${TAGLIO.base.da} mm) fino a circa ${TAGLIO.base.a} mm dalla testa sinistra; sul carrello una linea lunga circa ${TAGLIO.carrello.a - TAGLIO.carrello.da} mm a circa ${TAGLIO.carrello.dalDietro} mm dal bordo dietro (in arancione), che col carrello sugli alberi cade sopra quella della base.`,
    `La quota 10 del carrello va dal bordo dei cuscinetti dietro a una linea tratteggiata che attraversa la tavola: il foglio non dice che cosa sia (uno spigolo nascosto o un riferimento) e nella vista di fianco non le corrisponde nulla. Non è modellata.`,
    'Lettura del foglio: sul carrello si fissa un utensile la cui lama scende dalla linea rossa e taglia, scorrendo lungo gli alberi, un pezzo appoggiato alla battuta; nelle asole della base scorre qualcosa che il foglio non disegna. Il foglio non ha testo: è una lettura.',
    `Non sono quotati, e sono quindi stimati dal disegno: la posizione degli alberi in profondità (assi a circa ${ALBERO.dalBordo} mm dai bordi, in arancione), la posizione del listello del carrello (circa ${LISTELLO.dalDietro} mm dal bordo dietro, in arancione), gli estremi delle asole lungo la base, le misure di supporti e cuscinetti lineari (del tipo per albero da 20: quotati solo l'altezza dell'asse, ${ALBERO.sopraLaTestata} e ${CUSCINETTO.asse} mm).`,
    `La quota 600 è presa tra le facce esterne dei supporti: gli alberi sono modellati lunghi ${ALBERO.l} mm, a filo di quelle facce.`,
    'Nella vista frontale la battuta è disegnata circa 8 mm più a sinistra di quanto dicono le quote (40 + 88) e la vista dall\'alto: il modello segue le quote.',
    'Il disegno non indica come sono uniti base, testate e battuta (colla o viti).',
  ];

  return { pezzi, quote, note };
}
