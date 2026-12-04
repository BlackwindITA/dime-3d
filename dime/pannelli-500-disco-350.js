// Foglio 84, fascia in basso — tre pannelli 500 × 350 × 15 disegnati di piatto, uno accanto
// all'altro, tutti col centro a 250 mm dai fianchi e a 100 mm da un bordo lungo: il primo ha un
// foro Ø110; il secondo lo stesso foro e, sopra, un disco Ø350 con foro Ø110 che sporge dal bordo;
// il terzo ha un taglio tondo Ø300 che esce dal bordo.
//
// I pannelli sono sdraiati sul banco, in fila come sul foglio: «Sopra» è la vista del foglio.
// x da sinistra a destra, z in profondità (il bordo dietro a z = 0, quello davanti, vicino ai
// centri, a z = 350); il disco è appoggiato sul secondo pannello.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, quota, tavola, tondo } from './aiuti.js';

export const id = 'pannelli-500-disco-350';
export const foglio = '84';
export const nome = 'Pannelli 500 × 350 con foro Ø110, disco Ø350 e taglio tondo Ø300';
export const descrizione = 'Tre pannelli 500 × 350 × 15 col centro a 250 mm dai fianchi e a 100 mm dal bordo: uno con foro Ø110, uno con foro Ø110 e un disco Ø350 forato Ø110, uno con un taglio tondo Ø300 aperto sul bordo.';

export const opzioni = [];

const PANNELLO = { l: 500, p: 350, s: 15 };
const CENTRO = { x: 250, dalBordo: 100 };
const FORO = 110;
const DISCO = { d: 350, s: 15 }; // lo spessore non è quotato: stimato uguale a quello dei pannelli
const TAGLIO = 300;
const STACCO = 150; // tra un pannello e l'altro, in fila: non è una misura

export function costruisci() {
  const passo = PANNELLO.l + STACCO;
  const x0 = [0, passo, passo * 2]; // fianco sinistro dei tre pannelli
  const zFronte = PANNELLO.p; // bordo davanti
  const zCentro = zFronte - CENTRO.dalBordo; // 250
  const ySopra = PANNELLO.s;
  const sporge = DISCO.d / 2 - CENTRO.dalBordo; // 75: di quanto il disco esce dal bordo davanti
  const corda = 2 * Math.sqrt((TAGLIO / 2) ** 2 - CENTRO.dalBordo ** 2); // apertura del taglio sul bordo
  const foro = { x: CENTRO.x, y: CENTRO.dalBordo, d: FORO };

  // Il profilo di un pannello sdraiato si disegna visto dall'alto: x da sinistra, y dal bordo davanti.
  const pannello = (i, nomePezzo, extra) => ({
    ...tavola({ id: `pannello-${i + 1}`, nome: nomePezzo, l: PANNELLO.l, h: PANNELLO.p, s: PANNELLO.s, piano: 'sopra', a: [x0[i], 0, 0] }),
    ...extra,
  });

  const pezzi = [
    pannello(0, 'Pannello con foro Ø110', {
      fori: [{ ...foro, testo: `Foro passante Ø${FORO} a ${CENTRO.x} mm dai fianchi e a ${CENTRO.dalBordo} mm dal bordo davanti.` }],
    }),
    pannello(1, 'Pannello sotto il disco', {
      fori: [{ ...foro, testo: `Foro passante Ø${FORO} a ${CENTRO.x} mm dai fianchi e a ${CENTRO.dalBordo} mm dal bordo davanti, sotto quello del disco.` }],
      dettagli: ['Sotto il disco il pannello non si vede: dal foro del disco si vede bianco, quindi è forato anche lui, qui con lo stesso Ø110.'],
    }),
    {
      ...tondo({ id: 'disco', nome: 'Disco Ø350 con foro Ø110', d: DISCO.d, lunghezza: DISCO.s, centro: [x0[1] + CENTRO.x, ySopra, zCentro], asse: 'y' }),
      fori: [{ x: 0, y: 0, d: FORO, testo: `Foro passante Ø${FORO} al centro.` }],
      misure: `Ø${DISCO.d} × ${DISCO.s} mm (spessore stimato)`,
      esploso: [0, 1, 0],
      montaggio: `Sul secondo pannello, col foro sopra il foro: sporge di ${sporge} mm dal bordo davanti.`,
    },
    pannello(2, 'Pannello con taglio tondo Ø300', {
      fori: [{ ...foro, d: TAGLIO, testo: `Taglio tondo Ø${TAGLIO} col centro a ${CENTRO.x} mm dai fianchi e a ${CENTRO.dalBordo} mm dal bordo davanti: esce dal bordo, dove resta aperto per circa ${Math.round(corda)} mm.` }],
    }),
  ];

  const quote = [];
  x0.forEach((x, i) => {
    const pezzo = `pannello-${i + 1}`;
    const xCentro = x + CENTRO.x;
    const xFine = x + PANNELLO.l;
    const d = [FORO, FORO, TAGLIO][i];
    const oltre = i === 1 ? sporge : 0; // sotto il secondo pannello le quote scendono oltre il disco
    quote.push(
      // Dietro: il diametro del foro (o del taglio).
      quota(i === 1 ? 'disco' : pezzo, [xCentro - d / 2, i === 1 ? ySopra + DISCO.s : ySopra, zCentro], [xCentro + d / 2, i === 1 ? ySopra + DISCO.s : ySopra, zCentro], DIETRO, zCentro + 30, { prefisso: 'Ø' }),
      // Davanti: il centro dai due fianchi e la lunghezza.
      quota(pezzo, [x, ySopra, zFronte], [xCentro, ySopra, zCentro], DAVANTI, oltre + 30),
      quota(pezzo, [xCentro, ySopra, zCentro], [xFine, ySopra, zFronte], DAVANTI, oltre + 30),
      quota(pezzo, [x, ySopra, zFronte], [xFine, ySopra, zFronte], DAVANTI, oltre + 80, { alt: { dir: SOPRA, dist: 60 } }),
      // Lo spessore.
      quota(pezzo, [x, 0, zFronte], [x, ySopra, zFronte], SINISTRA, 30, { staccoTesto: 22 }),
    );
  });
  const xDisco = x0[1] + CENTRO.x;
  const xFine = x0[2] + PANNELLO.l;
  quote.push(
    // Il disco, dietro, e il suo spessore (stimato).
    quota('disco', [xDisco - DISCO.d / 2, ySopra + DISCO.s, zCentro], [xDisco + DISCO.d / 2, ySopra + DISCO.s, zCentro], DIETRO, zCentro + 80, { prefisso: 'Ø' }),
    quota('disco', [xDisco + DISCO.d / 2, ySopra, zCentro], [xDisco + DISCO.d / 2, ySopra + DISCO.s, zCentro], DESTRA, 30, { testo: `≈${DISCO.s}`, stimata: true, staccoTesto: 26 }),
    // A destra del terzo pannello: il centro dal bordo davanti e la profondità (valgono per tutti e tre).
    quota('pannello-3', [xFine, ySopra, zCentro], [xFine, ySopra, zFronte], DESTRA, 30, { alt: { dir: SOPRA, dist: 30 } }),
    quota('pannello-3', [xFine, ySopra, 0], [xFine, ySopra, zFronte], DESTRA, 80, { alt: { dir: SOPRA, dist: 75 } }),
  );

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio 84 è diviso da linee tratteggiate in tre fasce, senza dire se i pezzi vanno insieme: questa è la fascia in basso; le altre due hanno una pagina ciascuna, con la stessa sigla.',
    'I pannelli sono disegnati staccati: qui sono sdraiati sul banco, in fila come sul foglio, e la distanza tra loro non è una misura. Come si montano e a che cosa servono non è indicato.',
    `Il foglio quota la profondità (${PANNELLO.p}) e la distanza del centro dal bordo (${CENTRO.dalBordo}) una volta sola, a destra, con linee tratteggiate che attraversano i tre disegni: valgono per tutti e tre i pannelli.`,
    `Il secondo disegno mostra un pannello col disco Ø${DISCO.d} sopra: non è chiaro se sia un secondo pannello forato o lo stesso del primo disegno col disco montato. Qui i pannelli sono tre. Il disco copre il pannello: che questo sia forato Ø${FORO} come il disco è una lettura (dal foro si vede bianco).`,
    `Lo spessore del disco non è quotato: è stimato uguale a quello dei pannelli (${DISCO.s} mm, in arancione). Il disco sporge dal bordo del pannello di ${sporge} mm (${DISCO.d / 2} di raggio meno ${CENTRO.dalBordo}).`,
    `Il taglio Ø${TAGLIO} del terzo pannello ha il centro a ${CENTRO.dalBordo} mm dal bordo: esce dal bordo e lascia un'apertura di circa ${Math.round(corda)} mm (calcolata, non quotata).`,
  ];

  return { pezzi, quote, note };
}
