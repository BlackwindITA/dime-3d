// Culla a V da 400 — due tavole a 45° che formano una V rovesciata sotto un piano 120 × 200
// in due strati da 9 (vista dall'alto, frontale e da destra).
//
// x: lunghezza (0–400). y: 0 al sotto del piano, le tavole scendono in negativo.
// z: profondità, il davanti a 200. La sezione si disegna vista da destra: u dal davanti, y in alto.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'culla-v';
export const foglio = '83';
export const nome = 'Culla a V da 400';
export const descrizione = 'Tavola lunga 400 × 80 e tavola corta a 45° sotto un piano 120 × 200 in due strati da 9, con cornice e asola per la fresa.';

export const opzioni = [];

const L = 400;
const P = 200;
const S = 9;
const R2 = Math.SQRT1_2;
const SPESSORE = 15; // delle due tavole a 45°: non quotato, stimato
const LUNGA = 80; // misurata sulla faccia interna, dalla cima della V
const CORTA = 30;
const PIANO = { l: 120, x: 140 };
const CORNICE = 15;
const NERVATURA = { lato: 45, s: 15 };
const FINESTRA = { larghezza: 12, altezza: 18 }; // passaggio della fresa: non quotato, stimato
const ASOLA = { larghezza: 12, lunghezza: 90 }; // nel piano: non quotata, stimata

export function costruisci() {
  const mezzo = P / 2; // la cima della V è a metà profondità
  const sbalzo = SPESSORE * Math.SQRT2; // quanto lo spessore occupa in orizzontale, tagliato a 45°

  // Sezioni (u dal davanti, y): la faccia interna parte dalla cima (mezzo, 0).
  const fineLunga = [mezzo - LUNGA * R2, -LUNGA * R2];
  const sezioneLunga = [[mezzo, 0], fineLunga, [fineLunga[0] - SPESSORE * R2, fineLunga[1] + SPESSORE * R2], [mezzo - sbalzo, 0]];
  const fineCorta = [mezzo + CORTA * R2, -CORTA * R2];
  const sezioneCorta = [[mezzo, 0], [mezzo + sbalzo, 0], [fineCorta[0] + SPESSORE * R2, fineCorta[1] + SPESSORE * R2], fineCorta];
  const uNervatura = mezzo - sbalzo - NERVATURA.lato;
  const sezioneNervatura = [[uNervatura, 0], [uNervatura, -NERVATURA.lato], [mezzo - sbalzo, 0]];

  // Il passaggio della fresa toglie la parte alta delle tavole, per 12 mm di lunghezza al centro.
  const finestra = [[0, -FINESTRA.altezza], [P, -FINESTRA.altezza], [P, 1], [0, 1]];
  const conFinestra = (lunghezza) => [
    { s: (lunghezza - FINESTRA.larghezza) / 2 },
    { s: FINESTRA.larghezza, tagli: [finestra] },
    { s: (lunghezza - FINESTRA.larghezza) / 2 },
  ];

  // Un profilo estruso lungo x: la sezione è vista da destra, col davanti a u = 0.
  const profilo = (pezzo, x, contorno, lunghezza) => ({
    fori: [],
    esploso: [0, 0, 0],
    l: P,
    h: LUNGA,
    s: lunghezza,
    contorno,
    rot: [0, 90, 0],
    pos: [x, 0, P],
    bordoPieno: lunghezza > NERVATURA.s,
    ...pezzo,
  });

  const striscia = (idPezzo, nomePezzo, l, h, a, extra = {}) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l, h, s: S, piano: 'sopra', a }),
    esploso: [0, 1, 0],
    ...extra,
  });

  const pezzi = [
    profilo(
      {
        id: 'tavola-lunga',
        nome: 'Tavola lunga',
        strati: conFinestra(L),
        esploso: [0, -0.6, 0.3],
        misure: `${L} × ${LUNGA} × ${SPESSORE} mm`,
        dettagli: [
          'A 45° sotto il piano, con il bordo alto tagliato a 45° per appoggiarsi in piano. Lo spessore di 15 mm è stimato dal disegno.',
          `Al centro, in alto, una finestra larga circa ${FINESTRA.larghezza} mm e alta circa ${FINESTRA.altezza} mm per il passaggio della fresa (stimata).`,
        ],
      },
      0,
      sezioneLunga,
      L,
    ),
    profilo(
      {
        id: 'tavola-corta',
        nome: 'Tavola corta',
        strati: conFinestra(PIANO.l),
        esploso: [0, -0.6, -0.3],
        misure: `${PIANO.l} × ${CORTA} × ${SPESSORE} mm`,
        dettagli: [
          `Dall'altro lato della V, a squadra con la tavola lunga. Nel disegno si vede solo di lato: la lunghezza di ${PIANO.l} mm (quanto il piano) è stimata.`,
        ],
      },
      PIANO.x,
      sezioneCorta,
      PIANO.l,
    ),
    ...[PIANO.x, PIANO.x + PIANO.l - NERVATURA.s].map((x, i) =>
      profilo(
        {
          id: `nervatura-${i + 1}`,
          nome: 'Nervature (2)',
          s: NERVATURA.s,
          esploso: [0, -0.3, 0.6],
          misure: `triangolo ${NERVATURA.lato} × ${NERVATURA.lato}, spessore ${NERVATURA.s} mm`,
          montaggio: 'Tra il sotto del piano e la tavola lunga, a filo coi due lati del piano (90 mm di luce).',
          nascosto: i > 0,
        },
        x,
        sezioneNervatura,
        NERVATURA.s,
      ),
    ),
    {
      ...tavola({ id: 'piano', nome: 'Piano (strato inferiore)', l: PIANO.l, h: P, s: S, piano: 'sopra', a: [PIANO.x, 0, 0] }),
      asole: [{ da: [PIANO.l / 2, mezzo - (ASOLA.lunghezza - ASOLA.larghezza) / 2], a: [PIANO.l / 2, mezzo + (ASOLA.lunghezza - ASOLA.larghezza) / 2], larghezza: ASOLA.larghezza }],
      dettagli: [`Asola al centro, sopra la cima della V: circa ${ASOLA.larghezza} × ${ASOLA.lunghezza} mm (stimata).`],
    },
    striscia('cornice-sx', 'Cornice: lati (2)', CORNICE, P, [PIANO.x, S, 0], { montaggio: 'Sopra il piano, lungo i due lati corti.' }),
    striscia('cornice-dx', '', CORNICE, P, [PIANO.x + PIANO.l - CORNICE, S, 0], { nascosto: true }),
    striscia('cornice-davanti', 'Cornice: testate (2)', PIANO.l - CORNICE * 2, CORNICE, [PIANO.x + CORNICE, S, P - CORNICE], {
      montaggio: 'Sopra il piano, davanti e dietro, tra i due lati: resta un incavo di 90 × 170 mm per la base della fresa.',
    }),
    striscia('cornice-dietro', '', PIANO.l - CORNICE * 2, CORNICE, [PIANO.x + CORNICE, S, 0], { nascosto: true }),
  ];

  const yBasso = fineLunga[1]; // punto più basso della tavola lunga
  const zBasso = P - fineLunga[0];
  const zNervatura = P - uNervatura;
  const xDx = PIANO.x + PIANO.l; // 260
  const ySopra = S * 2;

  const quote = [
    // Lunghezze, sotto.
    quota('tavola-lunga', [0, yBasso, zBasso], [L, yBasso, zBasso], SOTTO, 58, { alt: { dir: DAVANTI, dist: 60 } }),
    quota('tavola-lunga', [0, yBasso, zBasso], [PIANO.x, yBasso, zBasso], SOTTO, 33, { alt: { dir: DAVANTI, dist: 35 } }),
    quota('piano', [PIANO.x, yBasso, zBasso], [xDx, yBasso, zBasso], SOTTO, 33, { alt: { dir: DAVANTI, dist: 35 } }),
    quota('tavola-lunga', [xDx, yBasso, zBasso], [L, yBasso, zBasso], SOTTO, 33, { alt: { dir: DAVANTI, dist: 35 } }),
    quota('nervatura-1', [PIANO.x, -NERVATURA.lato, zNervatura], [PIANO.x + NERVATURA.s, -NERVATURA.lato, zNervatura], SOTTO, 18),
    quota('piano', [PIANO.x + NERVATURA.s, -NERVATURA.lato, zNervatura], [xDx - NERVATURA.s, -NERVATURA.lato, zNervatura], SOTTO, 18),
    quota('nervatura-2', [xDx - NERVATURA.s, -NERVATURA.lato, zNervatura], [xDx, -NERVATURA.lato, zNervatura], SOTTO, 18),
    quota('nervatura-1', [PIANO.x, 0, zNervatura], [PIANO.x, -NERVATURA.lato, zNervatura], SINISTRA, PIANO.x + 25),

    // Profondità del piano, a destra.
    quota('piano', [xDx, ySopra, P], [xDx, ySopra, mezzo], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piano', [xDx, ySopra, mezzo], [xDx, ySopra, 0], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piano', [xDx, ySopra, P], [xDx, ySopra, 0], DESTRA, 50, { alt: { dir: SOPRA, dist: 45 } }),
    // I due strati da 9.
    quota('piano', [xDx, 0, 0], [xDx, S, 0], DESTRA, 15, { spostaTesto: -9 }),
    quota('cornice-dx', [xDx, S, 0], [xDx, ySopra, 0], DESTRA, 15, { spostaTesto: 9 }),
    // Cornice.
    quota('cornice-sx', [PIANO.x, ySopra, P], [PIANO.x, ySopra, P - CORNICE], SINISTRA, 20, { staccoTesto: 9 }),
    quota('cornice-sx', [PIANO.x, ySopra, CORNICE], [PIANO.x, ySopra, 0], SINISTRA, 20, { staccoTesto: 9 }),

    // Le due tavole, misurate sulla faccia interna della V.
    quota('tavola-lunga', [L, 0, mezzo], [L, yBasso, zBasso], [0, -R2, -R2], 30),
    quota('tavola-corta', [xDx, 0, mezzo], [xDx, fineCorta[1], P - fineCorta[0]], [0, -R2, R2], 22),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'La culla si appoggia a cavallo di uno spigolo: le due tavole formano una V rovesciata a 90°, con la cima a metà profondità del piano.',
    `Non sono quotati, e sono quindi stimati dall'immagine: lo spessore delle due tavole (${SPESSORE} mm), la lunghezza della tavola corta, l'asola del piano e la finestra per la fresa.`,
    'Le quote 80 e 30 sono misurate lungo la faccia interna delle tavole, dalla cima della V.',
  ];

  return { pezzi, quote, note };
}
