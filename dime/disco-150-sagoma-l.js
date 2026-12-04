// Foglio 15-23_2 — due oggetti: in alto un disco Ø150 × 15 su un albero Ø10 (vista di fianco e
// faccia del disco), in basso una sagoma a L 240 × 200 spessa 30 (vista di fianco e frontale).
//
// Il disco è visto di fianco, come sul foglio: l'albero corre lungo x e punta a sinistra, il disco
// sta nel piano y–z (lo si vede tondo dalla vista «Lato»). La sagoma a L è in piedi alla sua
// destra, vista di fronte: braccio basso lungo x, braccio alto a destra, spessore lungo z.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';

export const id = 'disco-150-sagoma-l';
export const foglio = '15-23_2';
export const nome = 'Disco Ø150 con albero e sagoma a L 240 × 200';
export const descrizione = 'Disco Ø150 × 15 su un albero Ø10 che sporge 70 mm (105 in tutto), e sagoma a L 240 × 200 × 30 con bracci da 60 e da 80.';

export const opzioni = [];

const DISCO = { d: 150, s: 15 };
const ALBERO = { d: 10, l: 70 };
const MOZZO = { l: 20, d: 14, flangia: { d: 30, s: 5 } }; // quotata solo la lunghezza complessiva
const VITE = { d: 5, testa: 2.5, dalCentro: 11 }; // teste delle viti della flangia: lette dal disegno
const STRATO = 3; // strato scuro sulla faccia del disco: non quotato
const ELLE = { l: 240, h: 200, s: 30, basso: 60, alto: 80, raggio: 8 }; // il raggio non è quotato
const X_ELLE = 180; // dove comincia la sagoma a L, a destra del disco

export function costruisci() {
  // Disco: l'asse è a metà altezza e a metà profondità.
  const centro = DISCO.d / 2; // 75, su y e su z
  const xMozzo = ALBERO.l; // 70
  const xFlangia = xMozzo + MOZZO.l - MOZZO.flangia.s; // 85
  const xDisco = xMozzo + MOZZO.l; // 90
  const xFaccia = xDisco + DISCO.s; // 105
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true, esploso: [-0.5, 0, 0] });
  const vite = (idPezzo, verso, extra = {}) =>
    ferro({
      ...tondo({ id: idPezzo, nome: '', d: VITE.d, lunghezza: VITE.testa, centro: [xFlangia - VITE.testa, centro + verso * VITE.dalCentro, centro], asse: 'x', materiale: 'acciaio' }),
      nascosto: true,
      ...extra,
    });

  // Sagoma a L vista di fronte, con l'angolo interno raccordato.
  const xAngolo = ELLE.l - ELLE.alto; // 160
  const raccordo = Array.from({ length: 9 }, (_, i) => {
    const angolo = (-i / 8) * (Math.PI / 2);
    return [xAngolo - ELLE.raggio + ELLE.raggio * Math.cos(angolo), ELLE.basso + ELLE.raggio + ELLE.raggio * Math.sin(angolo)];
  });
  const contornoElle = [[0, 0], [ELLE.l, 0], [ELLE.l, ELLE.h], [xAngolo, ELLE.h], ...raccordo, [0, ELLE.basso]];
  const dx = [X_ELLE, 0, 0];
  const zFronte = ELLE.s;

  const pezzi = [
    {
      ...tondo({ id: 'albero', nome: 'Albero Ø10', d: ALBERO.d, lunghezza: ALBERO.l, centro: [0, centro, centro], asse: 'x', materiale: 'acciaio' }),
      misure: `Ø${ALBERO.d}, ${ALBERO.l} mm fuori dal mozzo`,
      esploso: [-1, 0, 0],
      dettagli: ['Tondo grigio che esce dal mozzo: è la parte che si stringe nel mandrino. Quanto entra nel mozzo non è disegnato.'],
    },
    ferro({
      ...tondo({ id: 'mozzo', nome: 'Mozzo con flangia', d: MOZZO.d, lunghezza: MOZZO.l - MOZZO.flangia.s, centro: [xMozzo, centro, centro], asse: 'x', materiale: 'acciaio' }),
      misure: `lungo ${MOZZO.l} mm con la flangia; collare Ø${MOZZO.d} e flangia Ø${MOZZO.flangia.d} circa`,
      dettagli: [
        `Il disegno quota solo la lunghezza (${MOZZO.l} mm, collare più flangia). Diametri letti dal disegno: collare circa ${MOZZO.d} mm, flangia circa ${MOZZO.flangia.d} × ${MOZZO.flangia.s} mm.`,
        'Sul collare il disegno segna un forellino: è inteso come il grano che blocca l\'albero. Non è modellato.',
        'La flangia è avvitata al disco: di fianco si vedono due teste di vite, una sopra e una sotto l\'albero.',
      ],
    }),
    ferro({
      ...tondo({ id: 'flangia', nome: '', d: MOZZO.flangia.d, lunghezza: MOZZO.flangia.s, centro: [xFlangia, centro, centro], asse: 'x', materiale: 'acciaio' }),
      nascosto: true,
    }),
    vite('vite-su', 1),
    vite('vite-giu', -1),
    {
      ...tondo({ id: 'disco', nome: 'Disco Ø150', d: DISCO.d, lunghezza: DISCO.s, centro: [xDisco, centro, centro], asse: 'x' }),
      misure: `Ø${DISCO.d} × ${DISCO.s} mm`,
      montaggio: 'Avvitato alla flangia del mozzo, centrato sull\'albero.',
    },
    {
      ...tondo({ id: 'strato', nome: 'Strato scuro sulla faccia', d: DISCO.d, lunghezza: STRATO, centro: [xFaccia, centro, centro], asse: 'x', materiale: 'plastica' }),
      ferramenta: true,
      misure: `Ø${DISCO.d}, spessore circa ${STRATO} mm`,
      esploso: [0.6, 0, 0],
      dettagli: ['Di fianco il disegno mostra una striscia scura sulla faccia libera del disco, non quotata né spiegata: può essere il supporto per la carta abrasiva. Non rientra nei 105 mm.'],
    },
    sposta(
      {
        ...tavola({ id: 'sagoma-l', nome: 'Sagoma a L', l: ELLE.l, h: ELLE.h, s: ELLE.s, materiale: 'legno' }),
        contorno: contornoElle,
        misure: `${ELLE.l} × ${ELLE.h} × ${ELLE.s} mm`,
        dettagli: [
          `Braccio basso alto ${ELLE.basso} mm e lungo quanto tutta la sagoma; braccio alto largo ${ELLE.alto} mm, a destra.`,
          `L'angolo interno è raccordato: il raggio non è quotato, dal disegno è di circa ${ELLE.raggio} mm.`,
        ],
      },
      dx,
    ),
  ];

  const yAlbero = centro - ALBERO.d / 2; // 70: sotto l'albero
  const quote = [
    // Disco, di fianco: lunghezze lungo l'asse.
    quota('albero', [0, yAlbero, centro], [xMozzo, yAlbero, centro], SOTTO, yAlbero + 20),
    quota('mozzo', [xMozzo, yAlbero, centro], [xDisco, 0, centro], SOTTO, 20),
    quota('disco', [xDisco, 0, centro], [xFaccia, 0, centro], SOTTO, 20),
    quota('disco', [0, yAlbero, centro], [xFaccia, 0, centro], SOTTO, 45),
    quota('albero', [0, yAlbero, centro], [0, yAlbero + ALBERO.d, centro], SINISTRA, 20, { prefisso: 'Ø' }),
    quota('disco', [xFaccia, 0, centro], [xFaccia, DISCO.d, centro], DESTRA, STRATO + 22, {
      prefisso: 'Ø',
      alt: { a: [xFaccia, 0, 0], b: [xFaccia, 0, DISCO.d], dir: SOTTO, dist: 20 },
    }),

    // Sagoma a L.
    ...[
      quota('sagoma-l', [0, 0, zFronte], [xAngolo, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
      quota('sagoma-l', [xAngolo, 0, zFronte], [ELLE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
      quota('sagoma-l', [0, 0, zFronte], [ELLE.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),
      quota('sagoma-l', [ELLE.l, 0, zFronte], [ELLE.l, ELLE.basso, zFronte], DESTRA, 20),
      quota('sagoma-l', [ELLE.l, ELLE.basso, zFronte], [ELLE.l, ELLE.h, zFronte], DESTRA, 20),
      quota('sagoma-l', [ELLE.l, 0, zFronte], [ELLE.l, ELLE.h, zFronte], DESTRA, 45),
      quota('sagoma-l', [ELLE.l, ELLE.h, 0], [ELLE.l, ELLE.h, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    ].map((q) => sposta(q, dx)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio mostra due oggetti separati, qui affiancati: il disco con l\'albero e la sagoma a L. Come si usano insieme non è indicato.',
    `Del mozzo è quotata solo la lunghezza (${MOZZO.l} mm): i diametri del collare (${MOZZO.d}) e della flangia (${MOZZO.flangia.d} × ${MOZZO.flangia.s}), le due viti e il grano sono letti dal disegno, in forma semplificata.`,
    `Lo strato scuro sulla faccia del disco (circa ${STRATO} mm) non è quotato né spiegato; i 105 mm vanno dalla punta dell'albero alla faccia di legno.`,
    `Il raggio del raccordo nell'angolo interno della sagoma a L non è quotato: circa ${ELLE.raggio} mm.`,
    'La distanza tra i due oggetti non è una misura.',
  ];

  return { pezzi, quote, note };
}
