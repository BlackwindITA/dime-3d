// Foglio 60 — blocco 100 × 140 × 80 fatto di una schiena da 20, due blocchi 100 × 40 × 50 in alto
// e in basso e, tra questi, un braccio 300 × 60 × 20 che esce a sinistra; davanti, due piastre
// 100 × 62 × 10 con asole da 7 (filetti M6) che lasciano una fessura da 16: sui due bordi della
// fessura sono avvitate due lame di seghetto, e dietro c'è un foro Ø40 (vista frontale, da destra
// e da sotto).
//
// Il blocco è in piedi: largo 100 lungo x (il braccio va da x = −200 a 100), alto 140, profondo 80
// con la schiena dietro (z da 0 a 20) e le piastre davanti (z da 70 a 80). «Fronte» è la vista
// grande del foglio.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'blocco-due-lame-300';
export const foglio = '60';
export const nome = 'Blocco a due lame con braccio 300';
export const descrizione = 'Blocco 100 × 140 × 80 con braccio 300 × 60 × 20, foro Ø40 e, davanti, due piastre 100 × 62 × 10 regolabili su asole da 7 (M6) che portano due lame di seghetto ai bordi di una fessura da 16.';

export const opzioni = [];

const CORPO = { l: 100, h: 140, p: 80 };
const SCHIENA = { s: 20 };
const BLOCCO = { h: 40, p: 50 };
const BRACCIO = { l: 300, h: 60, s: 20 };
const VANO = { p: 30 }; // tra il braccio e le piastre
const PIASTRA = { h: 62, s: 10 };
const ASOLA = { larghezza: 7, dalFianco: 15, lunghezza: 35 }; // la lunghezza è quotata solo nella piastra alta
const FILETTO = { dalBordo: 20, d: 8, foro: 5, lunghezza: 12 }; // dalBordo è quotato solo in basso; il resto è indicativo
const FORO = 40;
const LAMA = { l: 100, p: 9, s: 1.4, sporge: 2.5, sfalsata: 10 }; // non quotate: lette dal disegno
const VITI_LAMA = { x: [28, 72], d: 6, h: 2.2 }; // teste tonde: lette dal disegno

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const zBraccio = SCHIENA.s; // 20
  const zVano = zBraccio + BRACCIO.s; // 40
  const zPiastre = zBraccio + BLOCCO.p; // 70
  const zFronte = CORPO.p; // 80
  const yBraccio = BLOCCO.h; // 40
  const yBloccoAlto = CORPO.h - BLOCCO.h; // 100
  const yPiastraAlta = CORPO.h - PIASTRA.h; // 78
  const fessura = yPiastraAlta - PIASTRA.h; // 16
  const xBraccio = CORPO.l - BRACCIO.l; // −200
  const xCentro = CORPO.l / 2;
  const yCentro = CORPO.h / 2;
  const xAsole = [ASOLA.dalFianco, CORPO.l - ASOLA.dalFianco]; // 15 e 85
  const yFiletti = [FILETTO.dalBordo, CORPO.h - FILETTO.dalBordo]; // 20 e 120
  const zFiletti = zPiastre - FILETTO.lunghezza;
  const zLama = zFronte + LAMA.sporge - LAMA.p; // 73,5
  const zVitiLama = zPiastre + PIASTRA.s / 2;

  const blocco = (idPezzo, nomePezzo, y, yFiletto, extra) => ({
    // Due strati da dietro in avanti: pieno, poi le sedi dei filetti M6.
    ...tavola({
      id: idPezzo,
      nome: nomePezzo,
      l: CORPO.l,
      h: BLOCCO.h,
      a: [0, y, zBraccio],
      materiale: 'legno',
      strati: [
        { s: BLOCCO.p - FILETTO.lunghezza },
        {
          s: FILETTO.lunghezza,
          fori: xAsole.map((x, i) => ({
            x,
            y: yFiletto - y,
            d: FILETTO.d,
            ...(i ? { muto: true } : { testo: `Due sedi per i filetti M6 sulla faccia davanti, a ${ASOLA.dalFianco} mm dai fianchi e a metà altezza (diametro e profondità indicativi).` }),
          })),
        },
      ],
    }),
    misure: `${CORPO.l} × ${BLOCCO.h} × ${BLOCCO.p} mm`,
    ...extra,
  });

  const piastra = (idPezzo, nomePezzo, y, yPunta, verso, extra) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: CORPO.l, h: PIASTRA.h, s: PIASTRA.s, a: [0, y, zPiastre] }),
    fori: xAsole.map((x, i) => ({
      x,
      y: yPunta,
      d: ASOLA.larghezza,
      asola: { verso, larghezza: ASOLA.larghezza },
      ...(i ? { muto: true } : { testo: `Due asole larghe ${ASOLA.larghezza} mm, a ${ASOLA.dalFianco} mm dai fianchi, aperte sul bordo esterno e lunghe ${ASOLA.lunghezza} mm fino alla punta tonda.` }),
    })),
    esploso: [0, 0, 0.7],
    ...extra,
  });

  const lama = (idPezzo, x, y, extra) => ({
    ...tavola({ id: idPezzo, nome: 'Lame di seghetto (2)', l: LAMA.l, h: LAMA.p, s: LAMA.s, piano: 'sopra', a: [x, y, zLama], materiale: 'acciaio' }),
    ferramenta: true,
    misure: `circa ${LAMA.l} × ${LAMA.p} × ${virgola(LAMA.s)} mm`,
    esploso: [0, 0, 0.9],
    ...extra,
  });

  const yLame = [PIASTRA.h, yPiastraAlta - LAMA.s]; // la bassa sopra la piastra bassa, l'alta sotto la piastra alta
  const yTeste = [PIASTRA.h + LAMA.s, yPiastraAlta - LAMA.s - VITI_LAMA.h];

  const pezzi = [
    {
      ...tavola({ id: 'schiena', nome: 'Schiena', l: CORPO.l, h: CORPO.h, s: SCHIENA.s, materiale: 'legno' }),
      fori: [{ x: xCentro, y: yCentro, d: FORO, testo: `Foro Ø${FORO} al centro, in linea con quello del braccio e con la fessura tra le lame (lettura: vedi le note).` }],
      esploso: [0, 0, -0.6],
    },
    {
      ...tavola({ id: 'braccio', nome: 'Braccio', l: BRACCIO.l, h: BRACCIO.h, s: BRACCIO.s, a: [xBraccio, yBraccio, zBraccio], materiale: 'legno' }),
      fori: [{ x: xCentro - xBraccio, y: BRACCIO.h / 2, d: FORO, testo: `Foro Ø${FORO} a ${CORPO.l / 2} mm dalla testa destra, a metà altezza.` }],
      montaggio: `Contro la schiena, tra i due blocchi, a filo del fianco destro: esce a sinistra di ${BRACCIO.l - CORPO.l} mm.`,
    },
    blocco('blocco-alto', 'Blocco alto', yBloccoAlto, yFiletti[1], { esploso: [0, 0.5, 0] }),
    blocco('blocco-basso', 'Blocco basso', 0, yFiletti[0], { esploso: [0, -0.5, 0] }),
    piastra('piastra-alta', 'Piastra alta', yPiastraAlta, PIASTRA.h - ASOLA.lunghezza + ASOLA.larghezza / 2, [0, 1], {
      montaggio: `Davanti al blocco alto, fermata da due viti M6 nelle asole: scorre in altezza e regola la fessura (${fessura} mm nel disegno).`,
    }),
    piastra('piastra-bassa', 'Piastra bassa', 0, ASOLA.lunghezza - ASOLA.larghezza / 2, [0, -1], {
      montaggio: 'Davanti al blocco basso, come la piastra alta ma capovolta.',
    }),
    ...yFiletti.flatMap((y, riga) =>
      xAsole.map((x, colonna) => ({
        ...tondo({ id: `filetto-${riga * 2 + colonna + 1}`, nome: 'Inserti filettati M6 (4)', d: FILETTO.d, lunghezza: FILETTO.lunghezza, centro: [x, y, zFiletti], materiale: 'acciaio' }),
        fori: [{ x: 0, y: 0, d: FILETTO.foro, muto: true }],
        ferramenta: true,
        misure: 'M6',
        dettagli: ['Il foglio li segna con un cerchio grigio in fondo alle asole e la scritta «M6», senza testa: qui sono inserti filettati nei blocchi; viti e rondelle che stringono le piastre non sono disegnate.'],
        nascosto: riga + colonna > 0,
      })),
    ),
    lama('lama-bassa', LAMA.sfalsata, yLame[0], {
      dettagli: [
        `Di piatto sui due bordi della fessura, coi denti in avanti che sporgono di circa ${virgola(LAMA.sporge)} mm dalle piastre. Quella alta esce a sinistra di circa ${LAMA.sfalsata} mm, quella bassa a destra.`,
        'Misure non quotate, lette dal disegno; i denti non sono modellati.',
      ],
    }),
    lama('lama-alta', -LAMA.sfalsata, yLame[1], { nascosto: true }),
    ...yTeste.flatMap((y, riga) =>
      VITI_LAMA.x.map((x, colonna) => ({
        ...tondo({ id: `vite-lama-${riga * 2 + colonna + 1}`, nome: 'Viti a testa tonda delle lame (4)', d: VITI_LAMA.d, lunghezza: VITI_LAMA.h, centro: [x, y, zVitiLama], asse: 'y', materiale: 'acciaio' }),
        ferramenta: true,
        misure: `testa circa Ø${VITI_LAMA.d} mm`,
        esploso: [0, 0, 0.9],
        dettagli: [`Fermano ogni lama al bordo della sua piastra, a circa ${VITI_LAMA.x[0]} e ${VITI_LAMA.x[1]} mm dal fianco sinistro (posizioni lette dal disegno). Si vede solo la testa.`],
        nascosto: riga + colonna > 0,
      })),
    ),
  ];

  const xDestra = CORPO.l;
  const meta = ASOLA.larghezza / 2;
  const quote = [
    // Di fronte, in alto: le due asole e il foro.
    ...xAsole.map((x) => quota('piastra-alta', [x - meta, CORPO.h, zFronte], [x + meta, CORPO.h, zFronte], SOPRA, 15, { staccoTesto: 9 })),
    quota('braccio', [xCentro - FORO / 2, yCentro, zVano], [xCentro + FORO / 2, yCentro, zVano], SOPRA, CORPO.h - yCentro + 15, { prefisso: 'Ø' }),

    // Di fronte, a sinistra: lunghezza delle asole (in alto) e altezza dei filetti (in basso).
    quota('piastra-alta', [0, CORPO.h, zFronte], [xAsole[0], CORPO.h - ASOLA.lunghezza, zFronte], SINISTRA, 15),
    quota('piastra-bassa', [0, 0, zFronte], [xAsole[0], yFiletti[0], zFronte], SINISTRA, 15),

    // Di fronte, in basso: le asole dai fianchi e la larghezza.
    quota('piastra-bassa', [0, 0, zFronte], [xAsole[0], 0, zFronte], SOTTO, 15),
    quota('piastra-bassa', [xAsole[1], 0, zFronte], [xDestra, 0, zFronte], SOTTO, 15),
    quota('piastra-bassa', [0, 0, zFronte], [xDestra, 0, zFronte], SOTTO, 35, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('braccio', [xBraccio, yBraccio, zVano], [xDestra, yBraccio, zVano], DAVANTI, zFronte - zVano + 45, { alt: { dir: SOTTO, dist: yBraccio + 55 } }),

    // Altezze, a destra: le piastre, poi blocchi e braccio, poi il totale.
    quota('piastra-bassa', [xDestra, 0, zFronte], [xDestra, PIASTRA.h, zFronte], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('piastra-alta', [xDestra, yPiastraAlta, zFronte], [xDestra, CORPO.h, zFronte], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('blocco-basso', [xDestra, 0, 0], [xDestra, yBraccio, 0], DESTRA, 35, { alt: { dir: DIETRO, dist: 15 } }),
    quota('braccio', [xDestra, yBraccio, 0], [xDestra, yBloccoAlto, 0], DESTRA, 35, { alt: { dir: DIETRO, dist: 15 } }),
    quota('blocco-alto', [xDestra, yBloccoAlto, 0], [xDestra, CORPO.h, 0], DESTRA, 35, { alt: { dir: DIETRO, dist: 15 } }),
    quota('schiena', [xDestra, 0, 0], [xDestra, CORPO.h, 0], DESTRA, 55, { alt: { dir: DIETRO, dist: 35 } }),

    // Profondità, sul fianco destro: schiena, braccio, vano, piastre; poi i blocchi e il totale.
    quota('schiena', [xDestra, 0, 0], [xDestra, 0, zBraccio], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('braccio', [xDestra, 0, zBraccio], [xDestra, 0, zVano], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('blocco-basso', [xDestra, 0, zVano], [xDestra, 0, zPiastre], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('piastra-bassa', [xDestra, 0, zPiastre], [xDestra, 0, zFronte], SOTTO, 15, { staccoTesto: 9, alt: { dir: DESTRA, dist: 15, staccoTesto: 9 } }),
    quota('blocco-alto', [xDestra, CORPO.h, zBraccio], [xDestra, CORPO.h, zPiastre], DESTRA, 35),
    quota('schiena', [xDestra, 0, 0], [xDestra, 0, zFronte], SOTTO, 35, { alt: { dir: DESTRA, dist: 55 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Di fronte, nella fessura tra le lame, il foglio lascia bianca una zona larga ${FORO} mm coi fianchi curvi, quotata ${FORO}: è letta come un foro Ø${FORO} al centro, passante nel braccio e nella schiena. Le altre viste non lo mostrano: che attraversi tutti e due i pezzi è una lettura.`,
    `Le due lame di seghetto non sono quotate: dal disegno sono lunghe circa ${LAMA.l} mm, larghe circa ${LAMA.p} e spesse circa ${virgola(LAMA.s)}, stanno di piatto sui bordi della fessura coi denti in avanti (circa ${virgola(LAMA.sporge)} mm fuori dalle piastre) e sono sfalsate: quella alta esce a sinistra di circa ${LAMA.sfalsata} mm, quella bassa a destra. Ognuna è fermata da due viti a testa tonda, a circa ${VITI_LAMA.x[0]} e ${VITI_LAMA.x[1]} mm dal fianco sinistro. I denti non sono modellati.`,
    `Le asole sono aperte sul bordo esterno delle piastre. La lunghezza (${ASOLA.lunghezza}) è quotata solo in quella alta, la distanza dei filetti dal bordo (${FILETTO.dalBordo}) solo in basso: qui valgono per tutte e due, come nel disegno. Le piastre scorrono sulle asole: i ${PIASTRA.h} mm sono la loro altezza, la fessura da ${fessura} mm è quella della posizione disegnata (${CORPO.h} − 2 × ${PIASTRA.h}).`,
    'I quattro «M6» sono cerchi grigi senza testa di vite: sono resi come inserti filettati nei blocchi (diametro e profondità indicativi). Viti, pomelli e rondelle che stringono le piastre non sono nel disegno.',
    'Il disegno non indica come sono uniti schiena, blocchi e braccio (colla o viti) né a che cosa serva l\'insieme.',
  ];

  return { pezzi, quote, note };
}
