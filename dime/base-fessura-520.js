// Foglio 35 — due oggetti disegnati separati. A sinistra una base: due assi 520 × 125 × 9
// affiancate con una fessura di 7 mm, unite sotto una testa da un traversino lungo 40 e spesso 9,
// con quattro fori Ø5 (vista dall'alto e, sotto, frontale). A destra una traversa 60 × 450 × 9
// con due M6 a metà lunghezza e un blocchetto da 9 a un'estremità (vista di faccia e di fianco).
//
// La base è sdraiata sul banco: il traversino sotto (y da 0 a 9, x da 480 a 520), le assi sopra
// (y da 9 a 18), lunghe lungo x; in profondità i 257 mm (z da 0 a 257, il davanti a 257).
// La traversa è sdraiata accanto, spostata a destra, lunga in profondità come sul foglio: sta a
// cavallo della mezzeria della base (i due M6 sono in linea con la fessura) e ha il blocchetto
// sopra, all'estremità davanti.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';

export const id = 'base-fessura-520';
export const foglio = '35';
export const nome = 'Base 520 × 257 con fessura da 7 e traversa 450';
export const descrizione = 'Due assi 520 × 125 × 9 separate da una fessura di 7 mm e unite sotto una testa da un traversino lungo 40, più una traversa 60 × 450 × 9 con due M6 e un blocchetto da 9.';

export const opzioni = [];

const S = 9; // spessore di tutti i pezzi
const L = 520;
const ASSE = 125;
const FESSURA = 7;
const TRAVERSINO = 40;
const FORO = 5;
// Fori della base: [dalla testa sinistra, dal bordo dietro dell'asse]. Posizioni non quotate, lette dal disegno.
const FORI_DIETRO = [[25, 62.5], [113, 62.5]];
const FORI_DAVANTI = [[113, 42], [18, 86]];
const TAGLIO = { x: 90, da: 65, a: 215 }; // linea rossa: non quotata, letta dal disegno
const TRAVERSA = { l: 60, p: 450 };
const M6 = { d: 8.5, x: [12, 48] }; // tondi grigi con la scritta M6: diametro e posizione letti dal disegno
const DISTANZA = 130; // spazio tra la base e la traversa: sul foglio sono disegnate separate

export function costruisci() {
  const P = 2 * ASSE + FESSURA; // 257
  const zFronte = P;
  const zDavanti = ASSE + FESSURA; // 132: bordo dietro dell'asse davanti
  const yAssi = S; // 9
  const ySopra = 2 * S; // 18
  const xTraversino = L - TRAVERSINO; // 480
  const mezzeria = P / 2; // 128,5: centro della fessura

  // La traversa: a cavallo della mezzeria della base, sporge di 96,5 mm da ogni lato.
  const sbalzo = (TRAVERSA.p - P) / 2; // 96,5: quanto è lungo il blocchetto sul disegno
  const z0 = -sbalzo;
  const z1 = P + sbalzo;
  const accanto = [L + DISTANZA, 0, 0];
  const x1 = TRAVERSA.l;

  const asse = (idPezzo, nomePezzo, z, fori, extra) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: L, h: ASSE, s: S, piano: 'sopra', a: [0, yAssi, z] }),
    misure: `${L} × ${ASSE} × ${S} mm`,
    // Vista dall'alto, col davanti in basso: la distanza dal bordo dietro si conta dall'alto.
    fori: fori.map(([x, dalDietro]) => ({ x, y: ASSE - dalDietro, d: FORO, muto: true })),
    ...extra,
  });

  const m6 = (idPezzo, x, extra = {}) =>
    sposta(
      {
        ...tondo({ id: idPezzo, nome: '', d: M6.d, lunghezza: S, centro: [x, 0, mezzeria], asse: 'y', materiale: 'acciaio' }),
        ferramenta: true,
        nascosto: true,
        misure: 'M6',
        esploso: [0, -0.8, 0],
        ...extra,
      },
      accanto,
    );

  const pezzi = [
    asse('asse-dietro', 'Asse dietro', 0, FORI_DIETRO, {
      esploso: [0, 0.4, -0.3],
      dettagli: [
        `Due fori Ø${FORO} a metà larghezza, a circa ${FORI_DIETRO[0][0]} e ${FORI_DIETRO[1][0]} mm dalla testa sinistra (posizione non quotata).`,
        `A circa ${TAGLIO.x} mm dalla testa sinistra il disegno segna una linea rossa di taglio, di traverso alla fessura: non è modellata.`,
      ],
    }),
    asse('asse-davanti', 'Asse davanti', zDavanti, FORI_DAVANTI, {
      esploso: [0, 0.4, 0.3],
      dettagli: [
        `Due fori Ø${FORO}: uno a circa ${FORI_DAVANTI[0][0]} mm dalla testa sinistra e ${FORI_DAVANTI[0][1]} dalla fessura, l'altro a circa ${FORI_DAVANTI[1][0]} mm dalla testa e ${FORI_DAVANTI[1][1]} dalla fessura (posizioni non quotate).`,
      ],
      montaggio: `Accanto all'altra asse, con ${FESSURA} mm di fessura per tutta la lunghezza.`,
    }),
    {
      ...tavola({ id: 'traversino', nome: 'Traversino di testa', l: TRAVERSINO, h: P, s: S, piano: 'sopra', a: [xTraversino, 0, 0] }),
      misure: `${TRAVERSINO} × ${P} × ${S} mm (la larghezza di ${P} è stimata)`,
      esploso: [0, -0.6, 0],
      montaggio: 'Sotto le due assi, a filo con la testa destra: le tiene unite e chiude la fessura da quel lato. Dall\'alto si vede solo attraverso la fessura: qui è largo quanto la base.',
    },
    sposta(
      {
        ...tavola({ id: 'traversa', nome: 'Traversa', l: TRAVERSA.l, h: TRAVERSA.p, s: S, piano: 'sopra', a: [0, 0, z0] }),
        misure: `${TRAVERSA.l} × ${TRAVERSA.p} × ${S} mm`,
        fori: M6.x.map((x, i) => ({
          x,
          y: TRAVERSA.p / 2,
          d: M6.d,
          muto: i > 0,
          testo: `Due M6 a metà lunghezza, a circa ${M6.x[0]} mm dai due bordi lunghi (${M6.x[1] - M6.x[0]} mm l'uno dall'altro; posizione non quotata).`,
        })),
        dettagli: ['Il foglio la disegna separata dalla base, senza dire come si monta.'],
      },
      accanto,
    ),
    sposta(
      {
        ...tavola({ id: 'blocchetto', nome: 'Blocchetto della traversa', l: TRAVERSA.l, h: sbalzo, s: S, piano: 'sopra', a: [0, S, zFronte] }),
        misure: `${TRAVERSA.l} × circa 96,5 × ${S} mm`,
        esploso: [0, 0.6, 0],
        montaggio: 'Su una faccia della traversa, a filo con un\'estremità. La lunghezza non è quotata: sul disegno è circa 96,5 mm, quanto la traversa sporge dalla base se la si centra sulla fessura.',
      },
      accanto,
    ),
    m6('m6-1', M6.x[0], {
      nome: 'M6 (2)',
      nascosto: false,
      dettagli: ['Il disegno li mostra come tondi grigi pieni, di circa 8,5 mm, con la scritta M6: possono essere inserti filettati o viti viste di testa. Qui sono tondi a filo delle due facce.'],
    }),
    m6('m6-2', M6.x[1]),
  ];

  // I due spessori da 9 sono vicini: le etichette si scostano lungo la linea di misura.
  const spessore = (sposta) => ({ staccoTesto: 10, spostaTesto: sposta });
  const spessoreDiFianco = (verso, sposta) => ({ ...spessore(sposta), alt: { dir: verso, dist: 15, staccoTesto: 8, spostaTesto: 0 } });
  const quote = [
    // Base, dall'alto: lunghezza, traversino, le due assi con la fessura, foro.
    quota('traversino', [xTraversino, yAssi, zFronte], [L, yAssi, zFronte], DAVANTI, 22, { alt: { dir: SOTTO, dist: yAssi + 20 } }),
    quota('asse-davanti', [0, yAssi, zFronte], [L, yAssi, zFronte], DAVANTI, 45, { alt: { dir: SOTTO, dist: yAssi + 42 } }),
    quota('asse-dietro', [L, ySopra, 0], [L, ySopra, ASSE], DESTRA, 25, { alt: { dir: SOPRA, dist: 30 } }),
    quota('asse-dietro', [L, ySopra, ASSE], [L, ySopra, zDavanti], DESTRA, 25, { staccoTesto: 10, alt: { dir: SOPRA, dist: 30, staccoTesto: 10 } }),
    quota('asse-davanti', [L, ySopra, zDavanti], [L, ySopra, zFronte], DESTRA, 25, { alt: { dir: SOPRA, dist: 30 } }),
    quota('asse-dietro', [L, ySopra, 0], [L, ySopra, zFronte], DESTRA, 65, { alt: { dir: SOPRA, dist: 55 } }),
    quota('asse-dietro', [FORI_DIETRO[1][0] - FORO / 2, ySopra, FORI_DIETRO[1][1]], [FORI_DIETRO[1][0] + FORO / 2, ySopra, FORI_DIETRO[1][1]], DIETRO, FORI_DIETRO[1][1] + 22, { prefisso: 'Ø' }),

    // Base, di fronte: i due spessori.
    quota('traversino', [L, 0, zFronte], [L, yAssi, zFronte], DESTRA, 20, spessore(-3)),
    quota('asse-davanti', [L, yAssi, zFronte], [L, ySopra, zFronte], DESTRA, 20, spessore(3)),

    // Traversa.
    ...[
      quota('traversa', [0, 0, z1], [x1, 0, z1], DAVANTI, 22, { alt: { dir: SOTTO, dist: 20 } }),
      quota('traversa', [x1, 0, z0], [x1, 0, z1], DESTRA, 55, { alt: { dir: SOTTO, dist: 25 } }),
      quota('traversa', [x1, 0, z0], [x1, S, z0], DESTRA, 20, spessoreDiFianco(DIETRO, -3)),
      quota('blocchetto', [x1, S, z1], [x1, ySopra, z1], DESTRA, 20, spessoreDiFianco(DAVANTI, 3)),
      // Non quotata: la lunghezza del blocchetto, letta dal disegno.
      quota('blocchetto', [x1, ySopra, zFronte], [x1, ySopra, z1], DESTRA, 25, { testo: '≈96,5', stimata: true }),
    ].map((q) => sposta(q, accanto)),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('asse-dietro', [0, ySopra, 0], [TAGLIO.x, ySopra, TAGLIO.da], DIETRO, 22, { testo: `≈${TAGLIO.x}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna due oggetti separati: la base (dall\'alto e di fronte) e la traversa (di faccia e di fianco). Qui sono affiancati, con la traversa sdraiata sulla faccia senza blocchetto.',
    `Lettura, non scritta sul foglio: la traversa andrebbe capovolta sulla base, di traverso, con i due M6 nella fessura da ${FESSURA} mm, lungo la quale scorre. I conti tornano: gli M6 sono a metà dei ${TRAVERSA.p} mm, la fessura è a metà dei ${P}, e il blocchetto è lungo quanto lo sbalzo ((${TRAVERSA.p} − ${P}) / 2 = 96,5 mm) e spesso quanto le assi, così da appoggiarsi contro il bordo della base.`,
    `A circa ${TAGLIO.x} mm dalla testa sinistra della base il disegno segna una linea rossa di taglio lunga circa ${TAGLIO.a - TAGLIO.da} mm, di traverso alla fessura (da circa ${TAGLIO.da} a circa ${TAGLIO.a} mm dal bordo dietro): non è modellata e la sua distanza non è quotata (letta dal disegno: in arancione).`,
    `Non sono quotati, e sono quindi letti dal disegno: la posizione dei quattro fori Ø${FORO} della base (tutti verso la testa sinistra), la larghezza del traversino (dall'alto si vede solo nella fessura: qui è largo ${P}), la lunghezza del blocchetto della traversa (circa 96,5) e la posizione dei due M6 (a metà lunghezza, a circa ${M6.x[0]} mm dai bordi).`,
    'I due tondi grigi con la scritta M6 (circa 8,5 mm) non sono spiegati dal disegno: inserti filettati o viti. Qui sono tondi d\'acciaio a filo.',
    'Sul foglio la base è disegnata lunga circa 500 mm, ma la quota dice 520: le posizioni di fori e linea rossa sono misurate dalla testa sinistra.',
    'A che cosa servano i quattro fori della base e come siano uniti i pezzi (colla o viti) il disegno non lo dice.',
  ];

  return { pezzi, quote, note };
}
