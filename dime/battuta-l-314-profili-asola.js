// Foglio 87-91_2 — tre pezzi disegnati separati. A sinistra una battuta a L di legno lunga 314
// (vista di testa in alto, vista grande sotto): una tavola da 15 alta 80, una tavola 65 × 15 con
// due asole da 8 vicino alle teste e, nell'angolo, tre nervature triangolari 65 × 65 (due da 15 e
// una da 30 al centro). A destra due spezzoni di profilo a L 30 × 30 × 3 in metallo grigio: uno
// lungo 150 con un'asola 7 × 100 su un'ala e un foro M6 sull'altra, uno lungo 40 con un'asola
// aperta larga 10 su un'ala e due fori sull'altra.
//
// La battuta è sdraiata sulla tavola con le asole, lunga in profondità (z da 0 a 314), con la
// tavola alta 80 a sinistra: «Sopra» è la vista grande del foglio, «Fronte» quella di testa.
// Il profilo da 150 è in piedi («Fronte» è la faccia col foro M6, «Sopra» la sezione); quello da
// 40 è posato su un'ala, con l'altra dietro. I tre pezzi sono scalati in diagonale (ciascuno più
// a destra e più avanti del precedente) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'battuta-l-314-profili-asola';
export const foglio = '87-91_2';
export const nome = 'Battuta a L 314 × 80 con tre nervature e due profili a L con asola';
export const descrizione = 'Battuta di legno lunga 314: tavola da 15 alta 80, tavola 65 × 15 con due asole da 8 e tre nervature triangolari 65 × 65; profilo a L 30 × 30 × 3 lungo 150 con asola 7 × 100 e foro M6; profilo a L lungo 40 con asola aperta da 10.';

export const opzioni = [];

// --- Battuta di legno ---
const S = 15; // spessore delle due tavole
const BATTUTA = { l: 314, larga: 80, alta: 80 };
const NERVATURE = [{ da: 35, s: 15 }, { da: 142, s: 30 }, { da: 264, s: 15 }]; // dalla testa dietro
const ASOLA = { larghezza: 8, dallaTesta: 15, da: 25, a: 47 }; // centri dei due archi, dal filo esterno della tavola alta

// --- Profili a L ---
const PROFILO = { lato: 30, s: 3 };
const LUNGO = { l: 150, asola: { larghezza: 7, dalleTeste: 25 }, m6: { d: 6, dalBasso: 13 } };
const CORTO = { l: 40, asola: { larghezza: 10, fondo: 12 }, fori: { d: 5, dalleTeste: 8 } }; // i due fori non sono quotati

// Dove stanno i due profili sul banco: non sono misure.
const POSTO = { lungo: [200, 0, 400], corto: [350, 0, 510] };

export function costruisci() {
  const metallo = { materiale: 'alluminio' };
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });
  const lato = PROFILO.lato;

  // --- Battuta: la tavola alta a x da 0 a 15, quella con le asole a x da 15 a 80, y da 0 a 15. ---
  const zFronte = BATTUTA.l; // 314
  const cateto = BATTUTA.larga - S; // 65
  const zAsole = [ASOLA.dallaTesta, BATTUTA.l - ASOLA.dallaTesta]; // 15 e 299
  const dalDavanti = (z) => BATTUTA.l - z;

  const pezziBattuta = [
    {
      // Vista da destra (il davanti a sinistra).
      ...tavola({ id: 'tavola-alta', nome: 'Tavola alta', l: BATTUTA.l, h: BATTUTA.alta, s: S, piano: 'lato' }),
      misure: `${BATTUTA.l} × ${BATTUTA.alta} × ${S} mm`,
      esploso: [-0.5, 0, 0],
    },
    {
      ...tavola({ id: 'tavola-asole', nome: 'Tavola con due asole', l: cateto, h: BATTUTA.l, s: S, piano: 'sopra', a: [S, 0, 0] }),
      asole: zAsole.map((z) => ({ da: [ASOLA.da - S, dalDavanti(z)], a: [ASOLA.a - S, dalDavanti(z)], larghezza: ASOLA.larghezza })),
      misure: `${BATTUTA.l} × ${cateto} × ${S} mm`,
      dettagli: [`Due asole larghe ${ASOLA.larghezza} mm, di traverso, a ${ASOLA.dallaTesta} mm da ciascuna testa: i centri dei due archi sono a ${ASOLA.da - S} e ${ASOLA.a - S} mm dal bordo contro la tavola alta.`],
      montaggio: 'Di costa contro la tavola alta, a filo in basso e sulle teste.',
    },
    ...NERVATURE.map((n, i) => ({
      ...tavola({ id: `nervatura-${i + 1}`, nome: n.s === S ? `Nervature da ${S} (2)` : `Nervatura centrale da ${n.s}`, l: cateto, h: cateto, s: n.s, a: [S, S, n.da] }),
      contorno: [[0, 0], [cateto, 0], [0, cateto]],
      misure: `triangolo ${cateto} × ${cateto}, spessore ${n.s} mm`,
      esploso: [0.4, 0.4, 0],
      montaggio: i === 1 ? 'Nell\'angolo tra le due tavole, a metà lunghezza.' : `Nell'angolo tra le due tavole, a ${NERVATURE[0].da} mm da una testa.`,
      nascosto: i === 2,
    })),
  ];

  const zCatena = [0, ...NERVATURE.flatMap((n) => [n.da, n.da + n.s]), BATTUTA.l]; // 0, 35, 50, 142, 172, 264, 279, 314
  const xDestra = BATTUTA.larga; // 80
  const quoteBattuta = [
    // Di testa (Fronte): le altezze.
    quota('tavola-asole', [xDestra, 0, zFronte], [xDestra, S, zFronte], DESTRA, 15),
    quota('nervatura-3', [xDestra, S, zFronte], [S, BATTUTA.alta, zFronte], DESTRA, 15),
    quota('tavola-alta', [xDestra, 0, zFronte], [S, BATTUTA.alta, zFronte], DESTRA, 42),

    // Dall'alto, a sinistra: le asole dalle teste.
    quota('tavola-asole', [0, S, 0], [ASOLA.da, S, zAsole[0]], SINISTRA, 15),
    quota('tavola-asole', [ASOLA.da, S, zAsole[1]], [0, S, zFronte], SINISTRA, 15),
    // Dall'alto, a destra: la larghezza delle asole, le nervature lungo la battuta, la lunghezza.
    ...zAsole.map((z) => quota('tavola-asole', [ASOLA.a + ASOLA.larghezza / 2, S, z - ASOLA.larghezza / 2], [ASOLA.a + ASOLA.larghezza / 2, S, z + ASOLA.larghezza / 2], DESTRA, xDestra - ASOLA.a - ASOLA.larghezza / 2 + 15)),
    ...zCatena.slice(1).map((z, i) => quota(i % 2 ? `nervatura-${(i + 1) / 2}` : 'tavola-asole', [xDestra, S, zCatena[i]], [xDestra, S, z], DESTRA, 38, { alt: { dir: SOPRA, dist: BATTUTA.alta - S + 15 } })),
    quota('tavola-alta', [xDestra, S, 0], [xDestra, S, zFronte], DESTRA, 61, { alt: { dir: SOPRA, dist: BATTUTA.alta - S + 38 } }),
    // Dall'alto, davanti: lo spessore della tavola alta, le asole, la larghezza.
    quota('tavola-alta', [0, 0, zFronte], [S, 0, zFronte], DAVANTI, 15, { alt: { dir: SOTTO, dist: 15 } }),
    quota('tavola-asole', [S, S, zFronte], [ASOLA.da, S, zAsole[1]], DAVANTI, 15, { staccoTesto: 13 }),
    quota('tavola-asole', [ASOLA.da, S, zAsole[1]], [ASOLA.a, S, zAsole[1]], DAVANTI, zFronte - zAsole[1] + 15),
    quota('tavola-asole', [0, 0, zFronte], [xDestra, 0, zFronte], DAVANTI, 45, { alt: { dir: SOTTO, dist: 38 } }),
  ];

  // --- Profilo lungo 150, in piedi: l'ala col foro M6 davanti (z da 27 a 30), quella con l'asola a sinistra. ---
  const xMezzo = lato / 2; // 15
  const yAsola = [LUNGO.asola.dalleTeste, LUNGO.l - LUNGO.asola.dalleTeste]; // 25 e 125
  const pezziLungo = [
    {
      // L'ala con l'asola, vista da destra (il davanti a sinistra).
      ...tavola({ id: 'profilo-150', nome: 'Profilo a L lungo 150 con asola', l: lato, h: LUNGO.l, s: PROFILO.s, piano: 'lato', ...metallo, tinta: 1 }),
      asole: [{ da: [xMezzo, yAsola[0]], a: [xMezzo, yAsola[1]], larghezza: LUNGO.asola.larghezza }],
      misure: `${lato} × ${lato} × ${PROFILO.s} mm, lungo ${LUNGO.l} mm`,
      dettagli: [
        `Su un'ala un'asola larga ${LUNGO.asola.larghezza} mm, nel verso della lunghezza: i centri dei due archi sono a ${LUNGO.asola.dalleTeste} mm dalle teste, ${yAsola[1] - yAsola[0]} mm tra loro. È disegnata in mezzeria dell'ala (posizione non quotata).`,
        `Sull'altra ala un foro M6 a ${LUNGO.m6.dalBasso} mm da una testa, disegnato in mezzeria (posizione non quotata).`,
      ],
    },
    muto({
      ...tavola({ id: 'profilo-150-ala', l: lato - PROFILO.s, h: LUNGO.l, s: PROFILO.s, a: [PROFILO.s, 0, lato - PROFILO.s], ...metallo, tinta: 1 }),
      fori: [{ x: xMezzo - PROFILO.s, y: LUNGO.m6.dalBasso, d: LUNGO.m6.d, muto: true }],
    }),
  ];

  const yCatena = [0, yAsola[0], yAsola[1], LUNGO.l];
  const quoteLungo = [
    // Di fronte, a destra: il foro M6 dal basso, l'asola dalle teste, la lunghezza.
    quota('profilo-150-ala', [lato, 0, lato], [xMezzo, LUNGO.m6.dalBasso, lato], DESTRA, 15),
    ...yCatena.slice(1).map((y, i) => quota('profilo-150', [lato, yCatena[i], lato], [lato, y, lato], DESTRA, 38, { alt: { dir: DAVANTI, dist: 15 } })),
    quota('profilo-150', [lato, 0, lato], [lato, LUNGO.l, lato], DESTRA, 61, { alt: { dir: DAVANTI, dist: 38 } }),
    // Di lato: la larghezza dell'asola.
    quota('profilo-150', [PROFILO.s, yAsola[0], xMezzo - LUNGO.asola.larghezza / 2], [PROFILO.s, yAsola[0], xMezzo + LUNGO.asola.larghezza / 2], SOTTO, yAsola[0] + 15),
    // Dall'alto: la sezione.
    quota('profilo-150', [0, LUNGO.l, 0], [0, LUNGO.l, lato], SINISTRA, 15),
    quota('profilo-150-ala', [0, LUNGO.l, lato], [lato, LUNGO.l, lato], DAVANTI, 15),
    quota('profilo-150-ala', [lato, LUNGO.l, lato - PROFILO.s], [lato, LUNGO.l, lato], DESTRA, 15, { staccoTesto: 10 }),
  ];

  // --- Profilo lungo 40: un'ala sul banco (y da 0 a 3), l'altra in piedi dietro (z da 0 a 3). ---
  const yFondo = lato - CORTO.asola.fondo; // 18: centro dell'arco in fondo all'asola aperta
  const xFori = [CORTO.fori.dalleTeste, CORTO.l - CORTO.fori.dalleTeste];
  const pezziCorto = [
    {
      ...tavola({ id: 'profilo-40', nome: 'Profilo a L lungo 40 con asola aperta', l: CORTO.l, h: lato - PROFILO.s, s: PROFILO.s, a: [0, PROFILO.s, 0], ...metallo, tinta: 2 }),
      fori: [{
        x: CORTO.l / 2,
        y: yFondo - PROFILO.s,
        d: CORTO.asola.larghezza,
        asola: { verso: [0, 1], larghezza: CORTO.asola.larghezza },
        testo: `Asola larga ${CORTO.asola.larghezza} mm aperta sul bordo dell'ala in piedi, a metà lunghezza: il centro dell'arco di fondo è a ${CORTO.asola.fondo} mm dal bordo.`,
      }],
      misure: `${lato} × ${lato} × ${PROFILO.s} mm, lungo ${CORTO.l} mm`,
      dettagli: [`Sull'altra ala due fori di circa Ø${CORTO.fori.d}, in mezzeria, a circa ${CORTO.fori.dalleTeste} mm dalle teste (non quotati: letti dal disegno).`],
    },
    muto({
      ...tavola({ id: 'profilo-40-ala', l: CORTO.l, h: lato, s: PROFILO.s, piano: 'sopra', ...metallo, tinta: 2 }),
      fori: xFori.map((x) => ({ x, y: lato / 2, d: CORTO.fori.d, muto: true })),
    }),
  ];

  const mezzaAsola = CORTO.asola.larghezza / 2;
  const quoteCorto = [
    // Di fronte: l'asola aperta e la lunghezza.
    quota('profilo-40', [CORTO.l / 2 - mezzaAsola, lato, PROFILO.s], [CORTO.l / 2 + mezzaAsola, lato, PROFILO.s], SOPRA, 15),
    quota('profilo-40', [0, lato, PROFILO.s], [CORTO.l / 2, yFondo, PROFILO.s], SINISTRA, 15),
    quota('profilo-40-ala', [0, 0, lato], [CORTO.l, 0, lato], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    // Di testa: lo spessore e le due ali.
    quota('profilo-40', [CORTO.l, lato, 0], [CORTO.l, lato, PROFILO.s], SOPRA, 15, { staccoTesto: 10 }),
    quota('profilo-40', [CORTO.l, 0, 0], [CORTO.l, lato, 0], DIETRO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('profilo-40-ala', [CORTO.l, 0, 0], [CORTO.l, 0, lato], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
  ];

  const pezzi = [
    ...pezziBattuta,
    ...pezziLungo.map((p) => sposta(p, POSTO.lungo)),
    ...pezziCorto.map((p) => sposta(p, POSTO.corto)),
  ];
  const quote = [
    ...quoteBattuta,
    ...quoteLungo.map((q) => sposta(q, POSTO.lungo)),
    ...quoteCorto.map((q) => sposta(q, POSTO.corto)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 87-91 è in tre fogli (questo è il secondo): i pezzi sono disegnati staccati, senza dire come si montano. Qui sono posati sul banco e scalati in diagonale, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio dei profili indica metallo: qui è reso come alluminio.',
    `Battuta: la vista grande del foglio la mostra dal lato delle nervature, con le due asole; quella piccola di testa, con la tavola alta ${BATTUTA.alta} a sinistra e il triangolo della nervatura. Il foglio non dice quale delle due tavole sta in piano: qui è sdraiata sulla tavola con le asole, che così servono a fissarla e a regolarla di traverso. Le tre nervature sono a ${NERVATURE[0].da} mm dalle teste (da ${S}) e al centro (da ${NERVATURE[1].s}).`,
    `Le quote ${S}, ${ASOLA.da - S} e ${ASOLA.a - ASOLA.da} sotto la vista grande danno i centri dei due archi di ogni asola: a ${ASOLA.da} e ${ASOLA.a} mm dal filo esterno della tavola alta. Nel disegno i due centri sono a circa 27 e 47,5 mm: qui valgono le quote scritte.`,
    `Profilo da ${LUNGO.l}: il foglio ne disegna le due ali di piatto e la sezione. Le quote ${LUNGO.asola.dalleTeste}, ${yAsola[1] - yAsola[0]} e ${LUNGO.asola.dalleTeste} arrivano ai centri dei due archi dell'asola. Non sono quotate, e sono lette dal disegno, la posizione dell'asola e quella del foro M6 nella larghezza dell'ala (tutte e due in mezzeria). Da che parte stia l'ala con l'asola rispetto a quella col foro si ricava solo dalla sezione: qui l'ala con l'asola è a sinistra di quella col foro, vista da fuori; potrebbe essere il profilo speculare.`,
    `Profilo da ${CORTO.l}: la quota ${CORTO.asola.fondo} va dal bordo al centro dell'arco in fondo all'asola aperta. I due fori dell'altra ala non sono quotati: diametro (circa ${CORTO.fori.d} mm) e posizione (in mezzeria, a circa ${CORTO.fori.dalleTeste} mm dalle teste) sono letti dal disegno.`,
    '«M6» indica una filettatura o un foro per vite M6: non è una quota. Il foro è reso come un foro passante Ø6; il raccordo tondo all\'interno dei profili non è modellato.',
  ];

  return { pezzi, quote, note };
}
