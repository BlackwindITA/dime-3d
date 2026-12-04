// Foglio 95-100_4 — tre oggetti di legno disegnati separati. A sinistra un piano 200 × 200 × 15
// con un incavo a mezzo tondo largo 60 su un bordo e, sotto, due listelli 20 × 12 a 80 mm l'uno
// dall'altro, ciascuno con accanto un pezzetto grigio spesso 6 (dall'alto e di fronte). In alto a
// destra una squadra lunga 160: schienale alto 80, base profonda 65 e due nervature triangolari
// 65 × 65, tutto da 15 (da sinistra e di fronte). In basso a destra una base 400 × 180 × 30 con
// un incavo largo 80 e profondo 80 a metà di un bordo lungo e, sotto l'incavo, due fori da 9
// (dall'alto e di fronte).
//
// Tutti sono posati sul banco come nelle viste del foglio, lunghi lungo x: la base e il piano
// con l'incavo sul bordo dietro («Sopra» è la loro vista grande), la squadra con lo schienale
// dietro e la base verso chi guarda. Piano e squadra sono scalati in diagonale (più a destra e
// più avanti della base) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'base-400-piano-200-squadra-160';
export const foglio = '95-100_4';
export const nome = 'Base 400 × 180 con incavo da 80, piano 200 × 200 e squadra 160';
export const descrizione = 'Base di legno 400 × 180 × 30 con incavo 80 × 80 e due fori da 9; piano 200 × 200 × 15 con incavo a mezzo tondo da 60 e due listelli 20 × 12 a 80 mm; squadra lunga 160, alta 80 e profonda 80, con due nervature triangolari da 15.';

export const opzioni = [];

// --- Base ---
const BASE = { l: 400, p: 180, s: 30 };
const INCAVO = { l: 80, p: 80, raggio: 10 }; // il raggio degli angoli non è quotato
const FORI_9 = { d: 9, dallIncavo: 13, passo: 40, sede: 18, profondita: 10 }; // sede e profondità non sono quotate

// --- Piano con i listelli ---
const PIANO = { lato: 200, s: 15 };
const TONDO = 60; // larghezza dell'incavo a mezzo tondo
const LISTELLI = { l: 20, h: 12, x: [40, 140] };
const PIATTINE = { l: 13, s: 6 }; // i due pezzetti grigi: solo lo spessore è quotato

// --- Squadra ---
const S = 15; // spessore delle tavole della squadra
const SQUADRA = { l: 160, h: 80, p: 80 };
const NERVATURE = [20, 125]; // dal fianco sinistro

// Dove stanno piano e squadra rispetto alla base: non sono misure.
const POSTO = { piano: [500, 0, 240], squadra: [780, 0, 500] };

/** Arco di cerchio di centro (cx, cy) e raggio r, da `inizio` a `fine` gradi. */
function arco(cx, cy, r, inizio, fine, passi = 8) {
  return Array.from({ length: passi + 1 }, (_, i) => {
    const angolo = ((inizio + ((fine - inizio) * i) / passi) * Math.PI) / 180;
    return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
  });
}

export function costruisci() {
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });

  // --- Base: sdraiata, l'incavo sul bordo dietro (z = 0), a metà lunghezza. ---
  const zBase = BASE.p; // 180: il bordo davanti
  const xIncavo = [(BASE.l - INCAVO.l) / 2, (BASE.l + INCAVO.l) / 2]; // 160 e 240
  const xAsse = BASE.l / 2;
  const zFori = [INCAVO.p + FORI_9.dallIncavo, INCAVO.p + FORI_9.dallIncavo + FORI_9.passo]; // 93 e 133
  const dalDavanti = (z) => BASE.p - z; // nel profilo visto dall'alto, y parte dal bordo davanti
  const fondo = dalDavanti(INCAVO.p); // 100
  const rg = INCAVO.raggio;
  const incavo = [
    [xIncavo[0], BASE.p + 1],
    ...arco(xIncavo[0] + rg, fondo + rg, rg, 180, 270),
    ...arco(xIncavo[1] - rg, fondo + rg, rg, 270, 360),
    [xIncavo[1], BASE.p + 1],
  ];
  const pezziBase = [
    {
      ...tavola({
        id: 'base',
        nome: 'Base con incavo',
        l: BASE.l,
        h: BASE.p,
        strati: [{ s: BASE.s - FORI_9.profondita }, { s: FORI_9.profondita, fori: zFori.map((z) => ({ x: xAsse, y: dalDavanti(z), d: FORI_9.sede })) }],
        piano: 'sopra',
      }),
      tagli: [incavo],
      fori: zFori.map((z, i) => ({
        x: xAsse,
        y: dalDavanti(z),
        d: FORI_9.d,
        ...(i ? { muto: true } : { testo: `Due fori Ø${FORI_9.d} sull'asse dell'incavo, a ${FORI_9.dallIncavo} e ${FORI_9.dallIncavo + FORI_9.passo} mm dal suo fondo. Il foglio li disegna con un secondo cerchio di circa Ø${FORI_9.sede}: qui è una sede dall'alto, profonda ${FORI_9.profondita} mm (misure non quotate).` }),
      })),
      misure: `${BASE.l} × ${BASE.p} × ${BASE.s} mm`,
      dettagli: [`A metà di un bordo lungo, un incavo largo ${INCAVO.l} mm e profondo ${INCAVO.p}, con gli angoli di fondo tondi (raggio circa ${rg} mm, non quotato).`],
    },
  ];
  const ySopra = BASE.s;
  const xCatenaBase = [0, ...xIncavo, BASE.l]; // 0, 160, 240, 400
  const quoteBase = [
    // Dall'alto, dietro: l'incavo lungo la base.
    ...xCatenaBase.slice(1).map((x, i) => quota('base', [xCatenaBase[i], ySopra, 0], [x, ySopra, 0], DIETRO, 15)),
    // Dall'alto: il diametro dei fori (dentro l'incavo, come nel foglio) e le loro distanze.
    quota('base', [xAsse - FORI_9.d / 2, ySopra, zFori[0]], [xAsse + FORI_9.d / 2, ySopra, zFori[0]], DIETRO, 38, { prefisso: 'Ø' }),
    quota('base', [xAsse, ySopra, INCAVO.p], [xAsse, ySopra, zFori[0]], DESTRA, INCAVO.l / 2 + 15),
    quota('base', [xAsse, ySopra, zFori[0]], [xAsse, ySopra, zFori[1]], DESTRA, INCAVO.l / 2 + 15),
    // Dall'alto, a destra: la profondità dell'incavo, il resto, la profondità della base.
    quota('base', [BASE.l, ySopra, 0], [BASE.l, ySopra, INCAVO.p], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('base', [BASE.l, ySopra, INCAVO.p], [BASE.l, ySopra, zBase], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('base', [BASE.l, ySopra, 0], [BASE.l, ySopra, zBase], DESTRA, 42, { alt: { dir: SOPRA, dist: 38 } }),
    // Di fronte: lo spessore e la lunghezza.
    quota('base', [BASE.l, 0, zBase], [BASE.l, ySopra, zBase], DESTRA, 15),
    quota('base', [0, 0, zBase], [BASE.l, 0, zBase], SOTTO, 15, { alt: { dir: DAVANTI, dist: 20 } }),
  ];

  // --- Piano: i listelli sotto (y da 0 a 12), l'incavo a mezzo tondo sul bordo dietro. ---
  const lato = PIANO.lato;
  const yPiano = LISTELLI.h; // 12: sotto il piano
  const yCima = yPiano + PIANO.s; // 27
  const xTondo = lato / 2;
  const xPiattine = [LISTELLI.x[0] + LISTELLI.l, LISTELLI.x[1] - PIATTINE.l]; // 60 e 127
  const pezziPiano = [
    {
      ...tavola({ id: 'piano', nome: 'Piano con incavo a mezzo tondo', l: lato, h: lato, s: PIANO.s, piano: 'sopra', a: [0, yPiano, 0] }),
      fori: [{ x: xTondo, y: lato, d: TONDO, testo: `Incavo a mezzo tondo largo ${TONDO} mm (raggio ${TONDO / 2}) a metà di un bordo.` }],
      misure: `${lato} × ${lato} × ${PIANO.s} mm`,
      esploso: [0, 0.5, 0],
    },
    ...LISTELLI.x.map((x, i) => ({
      ...tavola({ id: `listello-${i + 1}`, nome: 'Listelli sotto il piano (2)', l: LISTELLI.l, h: lato, s: LISTELLI.h, piano: 'sopra', a: [x, 0, 0], materiale: 'legno' }),
      misure: `${LISTELLI.l} × ${LISTELLI.h} mm, lunghi ${lato} mm`,
      montaggio: `Sotto il piano, a ${LISTELLI.x[0]} mm dai fianchi: tra i due restano ${LISTELLI.x[1] - LISTELLI.x[0] - LISTELLI.l} mm. La lunghezza non si vede sul disegno: qui è quella del piano.`,
      nascosto: i === 1,
    })),
    ...xPiattine.map((x, i) => ({
      ...tavola({ id: `piattina-${i + 1}`, nome: 'Pezzi grigi accanto ai listelli (2)', l: PIATTINE.l, h: lato, s: PIATTINE.s, piano: 'sopra', a: [x, yPiano - PIATTINE.s, 0], materiale: 'alluminio' }),
      fori: [{ x: xTondo - x, y: lato, d: TONDO, muto: true }],
      misure: `spessore ${PIATTINE.s} mm, larghi circa ${PIATTINE.l} mm`,
      dettagli: [`Il foglio li mostra solo di fronte: due rettangoli grigi spessi ${PIATTINE.s} e larghi circa ${PIATTINE.l} mm sotto il piano, contro il fianco interno dei listelli. Non dice che cosa sono né quanto sono lunghi: qui sono due piattine lunghe quanto il piano, che seguono l'incavo tondo.`],
      nascosto: i === 1,
    })),
  ];
  const xCatenaPiano = [0, LISTELLI.x[0], LISTELLI.x[0] + LISTELLI.l, LISTELLI.x[1], LISTELLI.x[1] + LISTELLI.l, lato]; // 0, 40, 60, 140, 160, 200
  const quotePiano = [
    // Dall'alto: la larghezza dell'incavo tondo e la profondità del piano.
    quota('piano', [xTondo - TONDO / 2, yCima, 0], [xTondo + TONDO / 2, yCima, 0], DIETRO, 15),
    quota('piano', [lato, yCima, 0], [lato, yCima, lato], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    // Di fronte: gli spessori, i listelli, la larghezza.
    quota('piano', [lato, yPiano, lato], [lato, yCima, lato], DESTRA, 15),
    quota('piattina-2', [xPiattine[1] + PIATTINE.l, yPiano - PIATTINE.s, lato], [lato, yPiano, lato], DESTRA, 15, { staccoTesto: 10, spostaTesto: -5 }),
    quota('listello-1', [0, yPiano, lato], [LISTELLI.x[0], 0, lato], SINISTRA, 15),
    ...xCatenaPiano.slice(1).map((x, i) => quota(i % 2 ? `listello-${(i + 1) / 2}` : 'piano', [xCatenaPiano[i], 0, lato], [x, 0, lato], SOTTO, 15)),
    quota('piano', [0, 0, lato], [lato, 0, lato], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
  ];

  // --- Squadra: lo schienale dietro (z da 0 a 15), la base davanti a lui, le nervature sopra la base. ---
  const zSquadra = SQUADRA.p; // 80
  const cateto = SQUADRA.p - S; // 65
  const pezziSquadra = [
    {
      ...tavola({ id: 'schienale', nome: 'Schienale', l: SQUADRA.l, h: SQUADRA.h, s: S }),
      esploso: [0, 0, -0.5],
    },
    {
      ...tavola({ id: 'fondo', nome: 'Base della squadra', l: SQUADRA.l, h: cateto, s: S, piano: 'sopra', a: [0, 0, S] }),
      misure: `${SQUADRA.l} × ${cateto} × ${S} mm`,
      montaggio: 'Davanti allo schienale, a filo in basso e sui fianchi.',
    },
    ...NERVATURE.map((x, i) => ({
      // Vista da destra (il davanti a sinistra): l'angolo retto è in basso, contro lo schienale.
      ...tavola({ id: `nervatura-${i + 1}`, nome: 'Nervature triangolari (2)', l: cateto, h: cateto, s: S, piano: 'lato', a: [x, S, S] }),
      contorno: [[0, 0], [cateto, 0], [cateto, cateto]],
      misure: `triangolo ${cateto} × ${cateto}, spessore ${S} mm`,
      esploso: [0, 0.4, 0.4],
      montaggio: `Nell'angolo tra schienale e base, a ${NERVATURE[0]} mm dai fianchi.`,
      nascosto: i === 1,
    })),
  ];
  const xCatenaSquadra = [0, ...NERVATURE.flatMap((x) => [x, x + S]), SQUADRA.l]; // 0, 20, 35, 125, 140, 160
  const quoteSquadra = [
    // Di fronte, sopra: le nervature lungo la squadra. Le etichette dei 20 e dei 15 sono vicine: i 20 si scostano verso fuori.
    ...xCatenaSquadra.slice(1).map((x, i) => quota(i % 2 ? `nervatura-${(i + 1) / 2}` : 'schienale', [xCatenaSquadra[i], SQUADRA.h, S], [x, SQUADRA.h, S], SOPRA, 15, { spostaTesto: [-5, 0, 0, 0, 5][i] })),
    // Di fronte, a destra e sotto: lo spessore della base, il resto, l'altezza, la lunghezza.
    quota('fondo', [SQUADRA.l, 0, zSquadra], [SQUADRA.l, S, zSquadra], DESTRA, 15),
    quota('schienale', [SQUADRA.l, S, zSquadra], [SQUADRA.l, SQUADRA.h, zSquadra], DESTRA, 15),
    quota('schienale', [SQUADRA.l, 0, zSquadra], [SQUADRA.l, SQUADRA.h, zSquadra], DESTRA, 38),
    quota('fondo', [0, 0, zSquadra], [SQUADRA.l, 0, zSquadra], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    // Di lato: lo spessore dello schienale, la base, la profondità.
    quota('schienale', [SQUADRA.l, 0, 0], [SQUADRA.l, 0, S], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('fondo', [SQUADRA.l, 0, S], [SQUADRA.l, 0, zSquadra], SOTTO, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('fondo', [SQUADRA.l, 0, 0], [SQUADRA.l, 0, zSquadra], SOTTO, 38, { alt: { dir: DESTRA, dist: 38 } }),
  ];

  const pezzi = [
    ...pezziBase,
    ...pezziPiano.map((p) => sposta(p, POSTO.piano)),
    ...pezziSquadra.map((p) => sposta(p, POSTO.squadra)),
  ];
  const quote = [
    ...quoteBase,
    ...quotePiano.map((q) => sposta(q, POSTO.piano)),
    ...quoteSquadra.map((q) => sposta(q, POSTO.squadra)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 95-100 è in quattro fogli (questo è il quarto): i pezzi sono disegnati staccati, senza dire come si montano né che attrezzo formano. Qui piano e squadra sono scalati in diagonale rispetto alla base, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure.',
    `Base: l'incavo è largo ${INCAVO.l} e profondo ${INCAVO.p}, a ${xIncavo[0]} mm dalle due teste; gli angoli di fondo sono disegnati tondi (raggio circa ${rg} mm, stimato). La quota ${FORI_9.d}, scritta sopra due richiami che scendono ai due fori, è il loro diametro; ${FORI_9.dallIncavo} e ${FORI_9.passo} sono le distanze dal fondo dell'incavo al primo foro e tra i due. Attorno a ogni foro c'è un secondo cerchio di circa ${FORI_9.sede} mm, non quotato: è reso come una sede dall'alto profonda ${FORI_9.profondita} mm; potrebbe essere una rondella o una sede da sotto.`,
    `Piano: la quota ${TONDO} è la larghezza dell'incavo a mezzo tondo, disegnato a metà del bordo. Dei listelli il foglio dà sezione (${LISTELLI.l} × ${LISTELLI.h}) e posizione, non la lunghezza: qui corrono per tutto il piano.`,
    `Non interpretati: i due rettangoli grigi sotto il piano, contro il fianco interno dei listelli. La quota ${PIATTINE.s} ne dà lo spessore; la larghezza (circa ${PIATTINE.l} mm) è stimata dal disegno e la lunghezza non si vede. Il grigio indica metallo: qui sono due piattine lunghe quanto il piano, tagliate lungo l'incavo tondo. Potrebbero essere invece la sezione di un altro pezzo del gruppo.`,
    `Squadra: la vista di lato del foglio è quella da sinistra, con lo schienale dal lato opposto a chi guarda il fronte; qui «Lato» è visto da destra, quindi appare specchiata. Le quote ${S}, ${cateto} e ${SQUADRA.p} sotto quella vista sono lo spessore dello schienale, la profondità della base e il totale; ${cateto}, ${S} e ${SQUADRA.h} accanto alla vista frontale sono le altezze.`,
    `Lettura, non scritta sul foglio: l'incavo da ${INCAVO.l} della base e gli ${LISTELLI.x[1] - LISTELLI.x[0] - LISTELLI.l} mm tra i listelli del piano hanno la larghezza del piatto del foglio 95-100_1, e i due fori da ${FORI_9.d} hanno il passo ${FORI_9.passo} dei suoi M8; l'incavo tondo da ${TONDO} lascia passare il rullo Ø55 del foglio 95-100_3.`,
  ];

  return { pezzi, quote, note };
}
