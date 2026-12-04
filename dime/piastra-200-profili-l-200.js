// Foglio 87-91_1 — tre pezzi di metallo grigio, disegnati separati. A sinistra una piastra
// 200 × 76 × 9 (le due facce e il fianco): quattro fori Ø5 svasati su una faccia, due fori M6 e
// una gola tonda sotto una testa sull'altra. A destra due profili a L 30 × 30 × 3 lunghi 200
// (dall'alto, di fronte e di testa): quello in alto ha due M6 e un foro Ø8 sull'ala orizzontale,
// due M6 sull'ala verticale, che al centro è aperta per 76 mm tra due alette con un foro Ø12;
// quello in basso ha due M6 sull'ala orizzontale e, su quella verticale, due M6 e due fori Ø7.
//
// I pezzi sono posati sul banco, in scala: la piastra sdraiata con le svasature in alto e la gola
// sotto la testa dietro («Sopra» è la vista di destra del foglio); i profili lunghi lungo x, con
// l'ala verticale dietro, come nelle viste del foglio. I tre pezzi sono scalati in diagonale
// (ciascuno più a destra e più avanti del precedente) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';
import { stratiConGola } from './ferramenta.js';

export const id = 'piastra-200-profili-l-200';
export const foglio = '87-91_1';
export const nome = 'Piastra 200 × 76 × 9 e due profili a L 30 × 30 × 3 da 200';
export const descrizione = 'Piastra di metallo 200 × 76 × 9 con quattro fori Ø5 svasati, due M6 e una gola sotto una testa; due profili a L 30 × 30 × 3 lunghi 200: uno con un\'apertura di 76 mm tra due alette forate Ø12 e un foro Ø8, l\'altro con due fori Ø7 a 40 mm.';

export const opzioni = [];

// --- Piastra ---
const PIASTRA = { l: 76, p: 200, s: 9 };
const FORI = { d: 5, x: [18, 58], z: [20, 135], svasatura: 10, profondita: 2.5 }; // z dalla testa con la gola; la svasatura non è quotata
const M6_PIASTRA = { d: 6, z: 185, profondita: 6 }; // a 15 mm dall'altra testa; la profondità non è quotata
const GOLA = 8; // raggio della gola: non quotato, letto dal disegno

// --- Profili a L ---
const PROFILO = { l: 200, lato: 30, s: 3 };
const M6 = { d: 6, dallaTesta: 15, dalBordo: 15 };
const APERTURA = 76;
const ALETTA = { p: 27, h: 25 }; // quanto sporge dall'ala verticale e quanto è alta: lette dal disegno
const FORO_ALETTA = { d: 12, dallAla: 13.5, dalBasso: 13 }; // la posizione non è quotata
const FORO_8 = { d: 8, dalDietro: 19 }; // la distanza dal bordo non è quotata
const FORI_7 = { d: 7, x: [80, 120] };

// Dove stanno i tre pezzi sul banco: non sono misure.
const POSTO = { apertura: [190, 0, 290], fori: [480, 0, 420] };

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const metallo = { materiale: 'alluminio' };
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });

  // --- Piastra: sdraiata, la testa con la gola dietro (z = 0), le svasature in alto. ---
  const dalDavanti = (z) => PIASTRA.p - z; // nel profilo visto dall'alto, y parte dal bordo davanti
  const centri = FORI.x.flatMap((x) => FORI.z.map((z) => [x, dalDavanti(z)]));
  const ciechi = FORI.x.map((x) => ({ x, y: dalDavanti(M6_PIASTRA.z), d: M6_PIASTRA.d }));
  const ySede = PIASTRA.s - FORI.profondita; // 6,5
  const strati = stratiConGola(
    PIASTRA.s,
    GOLA,
    (rientro) => [[-1, PIASTRA.p - rientro], [PIASTRA.l + 1, PIASTRA.p - rientro], [PIASTRA.l + 1, PIASTRA.p + 1], [-1, PIASTRA.p + 1]],
    {
      livelli: [M6_PIASTRA.profondita, ySede],
      completa: (strato, inizio, fine) => ({
        ...strato,
        fori: [
          ...(fine <= M6_PIASTRA.profondita ? ciechi : []),
          ...(inizio >= ySede ? centri.map(([x, y]) => ({ x, y, d: FORI.svasatura })) : []),
        ],
      }),
    },
  );

  const pezziPiastra = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra', l: PIASTRA.l, h: PIASTRA.p, strati, piano: 'sopra', ...metallo }),
      fori: centri.map(([x, y], i) => ({
        x,
        y,
        d: FORI.d,
        ...(i ? { muto: true } : { testo: `Quattro fori Ø${FORI.d} svasati dall'alto, a ${FORI.x[0]} mm dai bordi lunghi (${FORI.x[1] - FORI.x[0]} mm tra loro): due a ${FORI.z[0]} mm dalla testa con la gola e due ${FORI.z[1] - FORI.z[0]} mm più avanti.` }),
      })),
      dettagli: [
        `Sulla faccia inferiore due fori M6 sulle stesse linee, a ${PIASTRA.p - M6_PIASTRA.z} mm dall'altra testa: nel disegno si vedono solo da questa faccia, quindi sono resi ciechi (profondi ${M6_PIASTRA.profondita} mm, misura non quotata).`,
        `Sotto la testa dietro, per tutta la larghezza, una gola tonda di circa ${GOLA} mm di raggio che lascia in alto un labbro di circa ${PIASTRA.s - GOLA} mm (non quotata: letta dal disegno e resa a gradini).`,
        `Le svasature (circa Ø${FORI.svasatura}, non quotate) sono rese come sedi cilindriche.`,
      ],
    },
  ];

  const zRighe = [0, ...FORI.z, M6_PIASTRA.z, PIASTRA.p]; // 0, 20, 135, 185, 200
  const xColonne = [0, ...FORI.x, PIASTRA.l]; // 0, 18, 58, 76
  const quotePiastra = [
    // Dall'alto: il diametro dei fori.
    quota('piastra', [FORI.x[1] - FORI.d / 2, PIASTRA.s, FORI.z[0]], [FORI.x[1] + FORI.d / 2, PIASTRA.s, FORI.z[0]], DIETRO, FORI.z[0] + 15, { prefisso: 'Ø' }),
    // A destra: le file di fori lungo la piastra e la lunghezza.
    ...zRighe.slice(1).map((z, i) => quota('piastra', [PIASTRA.l, PIASTRA.s, zRighe[i]], [PIASTRA.l, PIASTRA.s, z], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } })),
    quota('piastra', [PIASTRA.l, PIASTRA.s, 0], [PIASTRA.l, PIASTRA.s, PIASTRA.p], DESTRA, 38, { alt: { dir: SOPRA, dist: 38 } }),
    // Davanti: le due colonne di fori e la larghezza.
    ...xColonne.slice(1).map((x, i) => quota('piastra', [xColonne[i], 0, PIASTRA.p], [x, 0, PIASTRA.p], DAVANTI, 15, { alt: { dir: SOTTO, dist: 15 } })),
    quota('piastra', [0, 0, PIASTRA.p], [PIASTRA.l, 0, PIASTRA.p], DAVANTI, 38, { alt: { dir: SOTTO, dist: 38 } }),
    // Lo spessore.
    quota('piastra', [0, 0, PIASTRA.p], [0, PIASTRA.s, PIASTRA.p], SINISTRA, 15, { staccoTesto: 10, alt: { dir: DAVANTI, dist: 15, staccoTesto: 10 } }),
  ];

  // --- Profili a L: lunghi lungo x, l'ala verticale dietro (z da 0 a 3), il davanti a z = 30. ---
  const lato = PROFILO.lato;
  const zFronte = lato;
  const xM6 = [M6.dallaTesta, PROFILO.l - M6.dallaTesta]; // 15 e 185
  const foriM6 = (y, testo) => xM6.map((x, i) => ({ x, y, d: M6.d, ...(i ? { muto: true } : { testo }) }));

  // Profilo con l'apertura: l'ala orizzontale in alto, le alette sotto di lei.
  const yAla = lato - PROFILO.s; // 27: sotto l'ala orizzontale
  const xAlette = [(PROFILO.l - APERTURA) / 2 - PROFILO.s, (PROFILO.l + APERTURA) / 2]; // 59 e 138: faccia sinistra delle due alette
  const xApertura = [xAlette[0] + PROFILO.s, xAlette[1]]; // 62 e 138
  const zForoAletta = PROFILO.s + FORO_ALETTA.dallAla; // 16,5
  const aletta = (i) => ({
    // Vista da destra (il davanti a sinistra): sporge dall'ala verticale fino al filo dell'ala orizzontale.
    ...tavola({ id: `profilo-apertura-aletta-${i + 1}`, l: ALETTA.p, h: ALETTA.h, s: PROFILO.s, piano: 'lato', a: [xAlette[i], 0, PROFILO.s], ...metallo, tinta: 1 }),
    fori: [{ x: zFronte - zForoAletta, y: FORO_ALETTA.dalBasso, d: FORO_ALETTA.d, muto: true }],
  });

  const pezziApertura = [
    {
      ...tavola({ id: 'profilo-apertura', nome: 'Profilo a L con apertura e alette', l: PROFILO.l, h: lato, s: PROFILO.s, piano: 'sopra', a: [0, yAla, 0], ...metallo, tinta: 1 }),
      fori: [
        ...foriM6(lato - M6.dalBordo, `Sull'ala orizzontale: due fori M6 a ${M6.dallaTesta} mm dalle teste e a ${M6.dalBordo} mm dal bordo dietro, e un foro Ø${FORO_8.d} a metà lunghezza, a circa ${FORO_8.dalDietro} mm dal bordo dietro (distanza non quotata).`),
        { x: PROFILO.l / 2, y: lato - FORO_8.dalDietro, d: FORO_8.d, muto: true },
      ],
      misure: `${lato} × ${lato} × ${PROFILO.s} mm, lungo ${PROFILO.l} mm`,
      dettagli: [
        `Sull'ala verticale: due fori M6 a ${M6.dallaTesta} mm dalle teste e a ${M6.dalBordo} mm dal basso; al centro l'ala è aperta per ${APERTURA} mm.`,
        `Ai lati dell'apertura due alette spesse ${PROFILO.s} mm (${APERTURA + 2 * PROFILO.s} mm fuori), a squadra con l'ala verticale, che vengono avanti sotto l'ala orizzontale per circa ${ALETTA.p} mm e sono alte circa ${ALETTA.h}: ciascuna ha un foro Ø${FORO_ALETTA.d}, i due in asse.`,
        'Il disegno fa pensare che le alette siano i due lembi dell\'ala verticale, staccati dall\'ala orizzontale e piegati in avanti: non è detto. Qui sono pezzi dritti a spigolo vivo.',
      ],
    },
    muto({
      ...tavola({ id: 'profilo-apertura-ala', l: PROFILO.l, h: yAla, s: PROFILO.s, ...metallo, tinta: 1 }),
      tagli: [[[xAlette[0], -1], [xAlette[1] + PROFILO.s, -1], [xAlette[1] + PROFILO.s, yAla + 1], [xAlette[0], yAla + 1]]],
      fori: xM6.map((x) => ({ x, y: M6.dalBordo, d: M6.d, muto: true })),
    }),
    muto(aletta(0)),
    muto(aletta(1)),
  ];

  const quoteApertura = [
    // Dall'alto: i fori M6 dal bordo dietro e il foro Ø8.
    quota('profilo-apertura', [0, lato, 0], [xM6[0], lato, M6.dalBordo], SINISTRA, 15),
    quota('profilo-apertura', [PROFILO.l / 2 - FORO_8.d / 2, lato, FORO_8.dalDietro], [PROFILO.l / 2 + FORO_8.d / 2, lato, FORO_8.dalDietro], DIETRO, FORO_8.dalDietro + 15, { prefisso: 'Ø' }),
    // Di fronte: i fori M6 dal basso e dalle teste, l'apertura, la lunghezza.
    quota('profilo-apertura-ala', [0, 0, zFronte], [xM6[0], M6.dalBordo, zFronte], SINISTRA, 15),
    quota('profilo-apertura-ala', [0, 0, zFronte], [xM6[0], M6.dalBordo, zFronte], SOTTO, 15),
    quota('profilo-apertura-ala', [xApertura[0], 0, zFronte], [xApertura[1], 0, zFronte], SOTTO, 15),
    quota('profilo-apertura-ala', [xM6[1], M6.dalBordo, zFronte], [PROFILO.l, 0, zFronte], SOTTO, 15),
    quota('profilo-apertura', [0, 0, zFronte], [PROFILO.l, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    // Di testa: le due ali, il foro delle alette, lo spessore.
    quota('profilo-apertura', [PROFILO.l, lato, 0], [PROFILO.l, lato, zFronte], SOPRA, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('profilo-apertura-ala', [PROFILO.l, 0, 0], [PROFILO.l, lato, 0], DIETRO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('profilo-apertura-aletta-2', [xAlette[1] + PROFILO.s, FORO_ALETTA.dalBasso, zForoAletta - FORO_ALETTA.d / 2], [xAlette[1] + PROFILO.s, FORO_ALETTA.dalBasso, zForoAletta + FORO_ALETTA.d / 2], SOTTO, FORO_ALETTA.dalBasso + 15, { prefisso: 'Ø' }),
    quota('profilo-apertura-ala', [PROFILO.l, 0, 0], [PROFILO.l, 0, PROFILO.s], SOTTO, 15, { spostaTesto: -9 }),
  ];

  // Profilo coi fori Ø7: l'ala orizzontale in basso.
  const pezziFori = [
    {
      ...tavola({ id: 'profilo-fori', nome: 'Profilo a L con due fori Ø7', l: PROFILO.l, h: lato, s: PROFILO.s, piano: 'sopra', ...metallo, tinta: 2 }),
      fori: foriM6(lato - M6.dalBordo, `Sull'ala orizzontale: due fori M6 a ${M6.dallaTesta} mm dalle teste e a ${M6.dalBordo} mm dal bordo dietro.`),
      misure: `${lato} × ${lato} × ${PROFILO.s} mm, lungo ${PROFILO.l} mm`,
      dettagli: [
        `Sull'ala verticale, a ${M6.dalBordo} mm dal basso: due fori M6 a ${M6.dallaTesta} mm dalle teste e due fori Ø${FORI_7.d} a ${FORI_7.x[0] - xM6[0]} mm dai primi, con ${FORI_7.x[1] - FORI_7.x[0]} mm tra loro.`,
      ],
    },
    muto({
      ...tavola({ id: 'profilo-fori-ala', l: PROFILO.l, h: yAla, s: PROFILO.s, a: [0, PROFILO.s, 0], ...metallo, tinta: 2 }),
      fori: [
        ...xM6.map((x) => ({ x, y: M6.dalBordo - PROFILO.s, d: M6.d, muto: true })),
        ...FORI_7.x.map((x) => ({ x, y: M6.dalBordo - PROFILO.s, d: FORI_7.d, muto: true })),
      ],
    }),
  ];

  const xCatena = [0, xM6[0], ...FORI_7.x, xM6[1], PROFILO.l]; // 0, 15, 80, 120, 185, 200
  const quoteFori = [
    // Dall'alto: i fori M6 dal bordo dietro.
    quota('profilo-fori', [0, lato, 0], [xM6[0], lato, M6.dalBordo], SINISTRA, 15),
    // Di fronte: i fori dal basso, i due Ø7, la catena lungo il profilo, la lunghezza.
    quota('profilo-fori-ala', [0, 0, zFronte], [xM6[0], M6.dalBordo, zFronte], SINISTRA, 15),
    ...FORI_7.x.map((x) => quota('profilo-fori-ala', [x - FORI_7.d / 2, M6.dalBordo, PROFILO.s], [x + FORI_7.d / 2, M6.dalBordo, PROFILO.s], SOPRA, lato - M6.dalBordo + 15, { prefisso: 'Ø' })),
    ...xCatena.slice(1).map((x, i) => quota('profilo-fori-ala', [xCatena[i], 0, zFronte], [x, 0, zFronte], SOTTO, 15)),
    quota('profilo-fori', [0, 0, zFronte], [PROFILO.l, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    // Di testa: lo spessore e le due ali.
    quota('profilo-fori-ala', [PROFILO.l, lato, 0], [PROFILO.l, lato, PROFILO.s], SOPRA, 15, { staccoTesto: 10 }),
    quota('profilo-fori-ala', [PROFILO.l, 0, 0], [PROFILO.l, lato, 0], DIETRO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('profilo-fori', [PROFILO.l, 0, 0], [PROFILO.l, 0, zFronte], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
  ];

  const pezzi = [
    ...pezziPiastra,
    ...pezziApertura.map((p) => sposta(p, POSTO.apertura)),
    ...pezziFori.map((p) => sposta(p, POSTO.fori)),
  ];
  const quote = [
    ...quotePiastra,
    ...quoteApertura.map((q) => sposta(q, POSTO.apertura)),
    ...quoteFori.map((q) => sposta(q, POSTO.fori)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 87-91 è in tre fogli (questo è il primo): i pezzi sono disegnati staccati, senza dire come si montano. Qui i tre pezzi sono posati sul banco e scalati in diagonale, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio del disegno indica metallo: qui è reso come alluminio.',
    `Piastra: il foglio ne mostra le due facce. Su una si vedono le svasature dei quattro fori Ø${FORI.d}; sull'altra la gola, i fori Ø${FORI.d} e due fori M6 a ${PIASTRA.p - M6_PIASTRA.z} mm dalla testa opposta, che dalla prima faccia non si vedono: sono resi ciechi, profondi ${M6_PIASTRA.profondita} mm (profondità non quotata). Qui la piastra ha le svasature in alto, gola e M6 sotto.`,
    `Della piastra non sono quotate la gola (un quarto di cerchio di circa ${GOLA} mm di raggio, col centro sullo spigolo: resa a gradini di 1 mm) e le svasature (circa Ø${FORI.svasatura}, rese come sedi cilindriche profonde ${virgola(FORI.profondita)} mm). Larghezza, spessore, passo dei fori e gola sono gli stessi della piastra da 385 del foglio 86.`,
    '«M6» indica una filettatura o un foro per vite M6: non è una quota. I fori M6 sono resi come fori passanti Ø6 (ciechi nella piastra).',
    `Profilo con l'apertura: la quota ${APERTURA} è la luce tra le due alette. Delle alette il foglio quota solo il foro Ø${FORO_ALETTA.d}: sporgenza (circa ${ALETTA.p} mm, fino al filo dell'ala orizzontale), altezza (circa ${ALETTA.h} mm) e posizione del foro (a circa ${virgola(FORO_ALETTA.dallAla)} mm dall'ala verticale e ${FORO_ALETTA.dalBasso} dal basso) sono lette dal disegno. Non è chiaro se le alette siano lembi piegati dell'ala verticale o pezzi riportati.`,
    `Il foro Ø${FORO_8.d} dell'ala orizzontale è a metà lunghezza ma non sulla linea dei due M6: è disegnato circa ${FORO_8.dalDietro - M6.dalBordo} mm più avanti (a circa ${FORO_8.dalDietro} mm dal bordo dietro, distanza non quotata).`,
    'Le quote «15» dalle teste valgono per i fori M6 di tutte e due le ali di ciascun profilo, che il foglio allinea con una linea tratteggiata; il raccordo tondo all\'interno dei profili non è modellato.',
  ];

  return { pezzi, quote, note };
}
