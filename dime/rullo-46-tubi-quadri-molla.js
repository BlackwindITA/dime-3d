// Foglio 95-100_2, fila in alto — quattro oggetti disegnati separati. Un rullo di legno Ø46 × 50
// leggermente bombato, con un inserto grigio Ø20 «M10» su una testa (dall'alto, di fianco, da
// sotto). Un tubo quadro di metallo 22 × 22 × 1,2 lungo 135 con due fori da 9 a 40 mm l'uno
// dall'altro, e la sua sezione. Una molla Ø19 lunga 40, di filo da 2. Un tubo quadro 19 × 19 × 1,2
// lungo 100 che porta, a 15 mm da un'estremità, una vite M10 a testa esagonale con infilato un
// cilindro grigio Ø35 lungo 44 diviso in quattro fasce (di fronte e da sotto).
// La fila in basso dello stesso foglio è in `lamiere-135-asole-angolare-65.js`.
//
// Tutti sono in piedi come nelle viste frontali del foglio: il rullo con l'asse verticale e
// l'inserto sulla testa in basso; i tubi verticali, quello da 22 con i fori in alto, quello da 19
// con la vite in basso, di traverso lungo z, e il cilindro Ø35 davanti al tubo. Sono scalati in
// diagonale (ciascuno più a destra e più avanti del precedente) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'rullo-46-tubi-quadri-molla';
export const foglio = '95-100_2';
export const nome = 'Rullo Ø46 × 50, tubi quadri 22 e 19, molla Ø19';
export const descrizione = 'Rullo di legno bombato Ø46 × 50 con inserto M10 Ø20; tubo quadro 22 × 22 × 1,2 lungo 135 con due fori da 9 a 40 mm; molla Ø19 × 40 di filo da 2; tubo quadro 19 × 19 × 1,2 lungo 100 con una vite M10 e un cilindro Ø35 × 44.';

export const opzioni = [];

// --- Rullo di legno ---
const RULLO = { d: 46, h: 50, estremi: 43.5, fette: 10 }; // `estremi` (il diametro alle teste) non è quotato
const INSERTO = { d: 20, foro: 10, lunghezza: 15 }; // la lunghezza non si vede sul disegno

// --- Tubo quadro da 22 ---
const TUBO_22 = { lato: 22, s: 1.2, h: 135 };
const FORI_9 = { d: 9, passo: 40, dallAlto: 10 }; // `dallAlto` non è quotato

// --- Molla ---
const MOLLA = { d: 19, filo: 2, h: 40, spire: 8 };

// --- Tubo quadro da 19 con la vite ---
const TUBO_19 = { lato: 19, s: 1.2, h: 100 };
const VITE = { d: 10, dalFondo: 15, chiave: 17, testa: 7, rondella: { d: 23, s: 1.5 } }; // solo `dalFondo` è quotato
const CILINDRO = { d: 35, l: 44, fasce: 4 };

// Dove stanno gli oggetti sul banco: non sono misure.
const POSTO = { tubo22: [130, 0, 90], molla: [245, 0, 160], tubo19: [345, 0, 210] };

const virgola = (n) => String(n).replace('.', ',');
const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });

/** Le quattro pareti di un tubo quadro in piedi con l'angolo in (0, 0, 0); `fori` sono sulle pareti davanti e dietro. */
function tuboQuadro(idPezzo, { lato, s, h }, fori, extra) {
  const dentro = lato - 2 * s;
  const comune = { materiale: 'alluminio', ...extra };
  const foriMuti = fori.map((f) => ({ ...f, muto: true }));
  return [
    { ...tavola({ id: idPezzo, l: lato, h, s, a: [0, 0, lato - s], ...comune }), fori },
    muto({ ...tavola({ id: `${idPezzo}-dietro`, l: lato, h, s, ...comune }), fori: foriMuti }),
    muto(tavola({ id: `${idPezzo}-sinistra`, l: dentro, h, s, piano: 'lato', a: [0, 0, s], ...comune })),
    muto(tavola({ id: `${idPezzo}-destra`, l: dentro, h, s, piano: 'lato', a: [lato - s, 0, s], ...comune })),
  ];
}

export function costruisci() {
  // --- Rullo: asse verticale in (23, y, 23); la bombatura è resa a fette. ---
  const r = RULLO.d / 2;
  const alta = RULLO.h / RULLO.fette; // 5
  const diametro = (i) => {
    const dalMezzo = Math.abs((i + 0.5) * alta - RULLO.h / 2) / (RULLO.h / 2);
    return Math.round((RULLO.d - (RULLO.d - RULLO.estremi) * dalMezzo ** 2) * 100) / 100;
  };
  const fetta = (i) => ({
    ...tondo({ id: i ? `rullo-fetta-${i + 1}` : 'rullo', nome: 'Rullo di legno bombato', d: diametro(i), lunghezza: alta, centro: [r, i * alta, r], asse: 'y', materiale: 'legno', tinta: 0 }),
    fori: i * alta < INSERTO.lunghezza ? [{ x: 0, y: 0, d: INSERTO.d, muto: true }] : [],
  });
  const pezziRullo = [
    {
      ...fetta(0),
      misure: `Ø${RULLO.d} × ${RULLO.h} mm`,
      dettagli: [
        `Il fianco è leggermente bombato: Ø${RULLO.d} a metà altezza, circa Ø${virgola(RULLO.estremi)} alle teste (stima dal disegno). Qui la bombatura è resa con ${RULLO.fette} fette da ${alta} mm.`,
        `Su una testa, al centro, la sede Ø${INSERTO.d} dell'inserto M10; l'altra testa è piena.`,
      ],
    },
    ...Array.from({ length: RULLO.fette - 1 }, (_, i) => muto(fetta(i + 1))),
    {
      ...tondo({ id: 'inserto', nome: 'Inserto filettato M10', d: INSERTO.d, lunghezza: INSERTO.lunghezza, centro: [r, 0, r], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: INSERTO.foro, muto: true }],
      ferramenta: true,
      misure: `Ø${INSERTO.d}, M10`,
      esploso: [0, -0.8, 0],
      dettagli: [`Il foglio lo disegna come un anello grigio Ø${INSERTO.d} con la scritta «M10», a filo di una testa del rullo: la lunghezza (qui ${INSERTO.lunghezza} mm) non si vede.`],
    },
  ];
  const quoteRullo = [
    quota('rullo', [RULLO.d, 0, r], [RULLO.d, RULLO.h, r], DESTRA, 15, { alt: { dir: DAVANTI, dist: r + 15 } }),
    quota('inserto', [r - INSERTO.d / 2, 0, r], [r + INSERTO.d / 2, 0, r], SOTTO, 15, { prefisso: 'Ø', alt: { dir: DAVANTI, dist: r + 15 } }),
    quota('rullo', [0, RULLO.h / 2, r], [RULLO.d, RULLO.h / 2, r], SOTTO, RULLO.h / 2 + 38, { prefisso: 'Ø', alt: { dir: DAVANTI, dist: r + 38 } }),
  ];

  // --- Tubo da 22: in piedi, i due fori in alto, sulle pareti davanti e dietro. ---
  const t22 = TUBO_22;
  const yFori = [t22.h - FORI_9.dallAlto, t22.h - FORI_9.dallAlto - FORI_9.passo]; // 125 e 85
  const pezziTubo22 = tuboQuadro('tubo-22', t22, yFori.map((y) => ({ x: t22.lato / 2, y, d: FORI_9.d })), { tinta: 1 });
  Object.assign(pezziTubo22[0], {
    nome: 'Tubo quadro 22 con due fori',
    misure: `${t22.lato} × ${t22.lato} × ${virgola(t22.s)} mm, lungo ${t22.h} mm`,
    dettagli: [`Due fori Ø${FORI_9.d} in mezzeria, a ${FORI_9.passo} mm l'uno dall'altro: il primo a circa ${FORI_9.dallAlto} mm da un'estremità (distanza non quotata). Qui passano le due pareti opposte: il foglio mostra una faccia sola.`],
  });
  const quoteTubo22 = [
    // Di fronte: i due diametri, il passo, la lunghezza.
    ...yFori.map((y) => quota('tubo-22', [t22.lato / 2, y - FORI_9.d / 2, t22.lato], [t22.lato / 2, y + FORI_9.d / 2, t22.lato], SINISTRA, t22.lato / 2 + 15, { prefisso: 'Ø' })),
    quota('tubo-22', [t22.lato, t22.h, t22.lato], [t22.lato / 2, yFori[0], t22.lato], DESTRA, 15, { stimata: true }),
    quota('tubo-22', [t22.lato / 2, yFori[0], t22.lato], [t22.lato / 2, yFori[1], t22.lato], DESTRA, t22.lato / 2 + 15),
    quota('tubo-22', [t22.lato, 0, t22.lato], [t22.lato, t22.h, t22.lato], DESTRA, 38),
    // La sezione: i due lati e la parete.
    quota('tubo-22', [0, 0, t22.lato], [t22.lato, 0, t22.lato], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('tubo-22-destra', [t22.lato, 0, 0], [t22.lato, 0, t22.lato], DESTRA, 15, { alt: { dir: SOTTO, dist: 15 } }),
    quota('tubo-22', [0, t22.h, t22.lato - t22.s], [0, t22.h, t22.lato], SINISTRA, 15, { staccoTesto: 10 }),
  ];

  // --- Molla: asse verticale; ogni spira è un anello di filo. ---
  const rMolla = MOLLA.d / 2;
  const passo = (MOLLA.h - MOLLA.filo) / (MOLLA.spire - 1);
  const spira = (i) => ({
    ...tondo({ id: i ? `molla-spira-${i + 1}` : 'molla', nome: 'Molla a compressione', d: MOLLA.d, lunghezza: MOLLA.filo, centro: [rMolla, i * passo, rMolla], asse: 'y', materiale: 'acciaio' }),
    fori: [{ x: 0, y: 0, d: MOLLA.d - 2 * MOLLA.filo, muto: true }],
    ferramenta: true,
  });
  const pezziMolla = [
    {
      ...spira(0),
      misure: `Ø${MOLLA.d} × ${MOLLA.h} mm, filo da ${MOLLA.filo} mm`,
      dettagli: [`Resa come ${MOLLA.spire} anelli staccati al posto dell'elica: il numero di spire è quello del disegno, indicativo.`],
    },
    ...Array.from({ length: MOLLA.spire - 1 }, (_, i) => muto(spira(i + 1))),
  ];
  const quoteMolla = [
    quota('molla', [MOLLA.d, 0, rMolla], [MOLLA.d, MOLLA.h, rMolla], DESTRA, 15, { alt: { dir: DAVANTI, dist: rMolla + 15 } }),
    quota('molla', [0, 0, rMolla], [0, MOLLA.filo, rMolla], SINISTRA, 15, { staccoTesto: 8 }),
    quota('molla', [0, 0, rMolla], [MOLLA.d, 0, rMolla], SOTTO, 15, { prefisso: 'Ø', alt: { dir: DAVANTI, dist: rMolla + 15 } }),
  ];

  // --- Tubo da 19: in piedi; la vite lo attraversa da dietro in avanti a 15 mm dal fondo. ---
  const t19 = TUBO_19;
  const xVite = t19.lato / 2; // 9,5
  const zRondella = t19.lato; // 19
  const zCilindro = zRondella + VITE.rondella.s; // 20,5
  const zTesta = zCilindro + CILINDRO.l; // 64,5
  const fascia = CILINDRO.l / CILINDRO.fasce; // 11
  const rCilindro = CILINDRO.d / 2;
  const vite = { materiale: 'acciaio', ferramenta: true };
  const pezziTubo19 = [
    ...tuboQuadro('tubo-19', t19, [{ x: xVite, y: VITE.dalFondo, d: VITE.d }], { tinta: 2 }),
    ...Array.from({ length: CILINDRO.fasce }, (_, i) => ({
      ...tondo({ id: i ? `cilindro-fascia-${i + 1}` : 'cilindro', nome: `Cilindro Ø${CILINDRO.d} in ${CILINDRO.fasce} fasce`, d: CILINDRO.d, lunghezza: fascia, centro: [xVite, VITE.dalFondo, zCilindro + i * fascia], materiale: 'acciaio', tinta: 1 }),
      fori: [{ x: 0, y: 0, d: VITE.d, muto: true }],
      ferramenta: true,
      ...(i
        ? { nome: '', nascosto: true }
        : {
          misure: `Ø${CILINDRO.d} × ${CILINDRO.l} mm`,
          dettagli: [`Il foglio disegna un cilindro grigio Ø${CILINDRO.d} lungo ${CILINDRO.l}, diviso in ${CILINDRO.fasce} fasce uguali da ${fascia} mm, infilato sulla vite davanti al tubo: fa pensare a ${CILINDRO.fasce} cuscinetti a sfere affiancati, ma non è scritto.`],
        }),
    })),
    {
      ...tondo({ id: 'vite', nome: 'Vite M10 a testa esagonale', d: VITE.d, lunghezza: zTesta, centro: [xVite, VITE.dalFondo, 0], ...vite }),
      misure: `M10, lunga almeno ${Math.ceil(zTesta)} mm sotto la testa`,
      dettagli: [`Attraversa il tubo a ${VITE.dalFondo} mm da un'estremità, in mezzeria. Testa (chiave ${VITE.chiave}, alta ${VITE.testa}), rondella e lunghezza sono lette dal disegno; dietro il tubo il foglio non disegna né dado né sporgenza.`],
    },
    muto({
      ...tondo({ id: 'vite-testa', d: VITE.chiave, lunghezza: VITE.testa, centro: [xVite, VITE.dalFondo, zTesta], ...vite }),
      contorno: contornoEsagono(VITE.chiave).map(([x, y]) => [y, x]).reverse(), // due spigoli sull'orizzontale, come nel disegno
    }),
    muto({
      ...tondo({ id: 'vite-rondella', d: VITE.rondella.d, lunghezza: VITE.rondella.s, centro: [xVite, VITE.dalFondo, zRondella], ...vite }),
      fori: [{ x: 0, y: 0, d: VITE.d, muto: true }],
    }),
  ];
  Object.assign(pezziTubo19[0], {
    nome: 'Tubo quadro 19 con la vite M10',
    misure: `${t19.lato} × ${t19.lato} × ${virgola(t19.s)} mm, lungo ${t19.h} mm`,
    dettagli: [`Un foro per la vite M10 a ${VITE.dalFondo} mm da un'estremità, in mezzeria, attraverso le due pareti opposte.`],
  });
  const quoteTubo19 = [
    // Di fronte: la lunghezza del tubo, la vite dal fondo, il diametro del cilindro, il lato del tubo.
    quota('tubo-19', [t19.lato, 0, t19.lato], [t19.lato, t19.h, t19.lato], DESTRA, 38),
    quota('tubo-19', [0, 0, t19.lato], [xVite, VITE.dalFondo, t19.lato], SINISTRA, 23),
    quota('cilindro', [xVite - rCilindro, VITE.dalFondo, zTesta], [xVite + rCilindro, VITE.dalFondo, zTesta], SOTTO, 33, { prefisso: 'Ø' }),
    quota('tubo-19', [0, t19.h, t19.lato], [t19.lato, t19.h, t19.lato], SOPRA, 15, { alt: { dir: DIETRO, dist: t19.lato + 15 } }),
    // Dall'alto: la lunghezza del cilindro, il lato del tubo, la parete.
    quota('cilindro', [xVite + rCilindro, VITE.dalFondo, zCilindro], [xVite + rCilindro, VITE.dalFondo, zTesta], DESTRA, 15, { alt: { dir: SOTTO, dist: 33 } }),
    quota('tubo-19-destra', [t19.lato, 0, 0], [t19.lato, 0, t19.lato], DESTRA, rCilindro - xVite + 15, { alt: { dir: SOTTO, dist: 18 } }),
    quota('tubo-19-dietro', [0, t19.h, 0], [0, t19.h, t19.s], SINISTRA, 23, { staccoTesto: 10 }),
  ];

  const pezzi = [
    ...pezziRullo,
    ...pezziTubo22.map((p) => sposta(p, POSTO.tubo22)),
    ...pezziMolla.map((p) => sposta(p, POSTO.molla)),
    ...pezziTubo19.map((p) => sposta(p, POSTO.tubo19)),
  ];
  const quote = [
    ...quoteRullo,
    ...quoteTubo22.map((q) => sposta(q, POSTO.tubo22)),
    ...quoteMolla.map((q) => sposta(q, POSTO.molla)),
    ...quoteTubo19.map((q) => sposta(q, POSTO.tubo19)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 95-100 è in quattro fogli (questo è il secondo): i pezzi sono disegnati staccati, senza dire come si montano. Il secondo foglio ha sette oggetti ed è diviso in due pagine: qui la fila in alto, nell\'altra la fila in basso (lamiere, profilo a L e angolare). Gli oggetti sono in piedi come nel foglio e scalati in diagonale, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio indica metallo: i tubi sono resi come alluminio, viti, molla e cilindro come acciaio.',
    `Rullo: il fianco è disegnato bombato. Il foglio quota solo il diametro massimo (${RULLO.d}) e la lunghezza (${RULLO.h}); il diametro alle teste (circa ${virgola(RULLO.estremi)} mm) è stimato dal disegno e la curva è resa a gradini, con ${RULLO.fette} fette. La quota ${INSERTO.d} è il diametro dell'anello grigio con la scritta «M10», che si vede solo su una testa: è reso come un inserto filettato a filo, lungo ${INSERTO.lunghezza} mm (lunghezza non disegnata). «M10» non è una quota.`,
    `Tubo da ${t22.lato}: le due quote 9, scritte ciascuna tra due richiami ai lati di un foro, sono i diametri dei due fori (nel disegno i cerchi sono un po' più piccoli, circa 8 mm). La distanza del primo foro dall'estremità non è quotata (circa ${FORI_9.dallAlto} mm, stimata). Il foglio mostra i fori su una faccia sola: qui passano anche quella opposta.`,
    `Molla: le quote sono lunghezza (${MOLLA.h}), diametro esterno (${MOLLA.d}) e filo (${MOLLA.filo}). È resa con ${MOLLA.spire} anelli staccati, non con un'elica.`,
    `Tubo da ${t19.lato}: la quota ${VITE.dalFondo} è la distanza della vite dall'estremità del tubo; ${CILINDRO.d} e ${CILINDRO.l} sono diametro e lunghezza del cilindro grigio a quattro fasce infilato sulla vite; le due quote ${t19.lato} sono i due lati della sezione. La vista sotto mostra, in fila, la testa della vite, il cilindro, una rondella e il tubo visto di testa: da lì si ricava che il cilindro sta tutto da un lato del tubo. Testa, rondella e gambo della vite non sono quotati.`,
    `Non è chiaro che cosa sia il cilindro Ø${CILINDRO.d}: quattro fasce da ${fascia} mm fanno pensare a quattro cuscinetti a sfere affiancati. Qui sono quattro anelli d'acciaio.`,
    `Lettura, non scritta sul foglio: il tubo da ${t19.lato} entra in quello da ${t22.lato} (${virgola(t22.lato - 2 * t22.s)} mm all'interno) e la molla Ø${MOLLA.d} sta nel tubo grande e lo spinge fuori; i due fori da ${FORI_9.d} a ${FORI_9.passo} mm corrispondono ai due M8 del piatto del foglio 95-100_1. L'insieme fa pensare al tenditore di un nastro, col rullo bombato e il cilindro Ø${CILINDRO.d} come rulli folli.`,
  ];

  return { pezzi, quote, note };
}
