// Foglio 42 — piano 800 × 182 con due guide da 30 (canale da 122), incernierato in cima a un
// montante e appoggiato su un secondo, sopra una base 700 × 122 × 30; i due montanti, a 400 mm
// l'uno dall'altro, portano boccole in asse a 50 mm dalla base (vista dall'alto, frontale, dai
// due fianchi e sezione A all'altezza dell'asse).
//
// x: lunghezza, con lo zero alla testa sinistra della base (il piano sporge a sinistra).
// y: 0 sotto la base. z: profondità, il dietro a 0: base e montanti vanno da 0 a 122, il piano
// e il traversino sporgono sul davanti. «Fronte» è la vista centrale del foglio.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'ponte-canale-800';
export const foglio = '42';
export const nome = 'Ponte a canale 800 su due montanti';
export const descrizione = 'Piano 800 × 182 con due guide da 30 (canale da 122) incernierato su due montanti 40 × 122 × 100 con boccole Ø22 a foro 10, a 400 mm l\'uno dall\'altro, su una base 700 × 122 × 30.';

export const opzioni = [];

const BASE = { l: 700, p: 122, s: 30 };
const MONTANTE = { l: 40, h: 100, x: [40, 480] }; // profondi quanto la base
const GUANCIA = 20; // il montante destro è in tre parti: due guance da 20 e un blocco centrale
const ASSE = { y: 50, z: 61 }; // dall'appoggio dei montanti e dal dietro
const BOCCOLA = { d: 22, foro: 10, lunghezza: 8 }; // la lunghezza non è quotata
const CANNA = 16; // foro tra le boccole: non quotato, stimato
const PIANO = { l: 800, p: 182, s: 15, sbalzo: 95 }; // lo sbalzo a sinistra è stimato
const GUIDA = { p: 30, s: 15 };
const TRAVERSINO = { l: 50, h: 20, p: 180, dalMontante: 95 }; // quotata solo la larghezza
const CERNIERA = { lunghezza: 51, ala: 14, s: 2, perno: 4 }; // non quotata: stimata
const VITE = { d: 8, lunghezza: 34, chiave: 13, testa: 6, rondella: 28 }; // M8, misure indicative
const TAGLIO = { daSinistra: 103, lunghezza: 608, profondita: 32 }; // linea rossa: letta dal disegno

export function costruisci() {
  const zFronte = BASE.p; // 122
  const yMontanti = BASE.s; // 30
  const yAsse = yMontanti + ASSE.y; // 80
  const yPiano = yMontanti + MONTANTE.h; // 130
  const yGuide = yPiano + PIANO.s; // 145
  const ySopra = yGuide + GUIDA.s; // 160
  const xPiano = -PIANO.sbalzo; // -95
  const xPianoDx = xPiano + PIANO.l; // 705
  const [x1, x2] = MONTANTE.x;
  const x2Dx = x2 + MONTANTE.l; // 520
  const xVite = x2 + MONTANTE.l / 2;
  const xTraversino = x2Dx + TRAVERSINO.dalMontante; // 615
  const centrale = BASE.p - 2 * GUANCIA; // 82
  const canale = PIANO.p - 2 * GUIDA.p; // 122
  const zGuide = [0, PIANO.p - GUIDA.p];

  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ({ ...pezzo, nome: '', ferramenta: true, nascosto: true });

  // I montanti si disegnano visti di fianco, per poterli forare lungo x: u va dal davanti al dietro.
  const sede = (u) => ({ x: u, y: ASSE.y, d: BOCCOLA.d, muto: true });
  const canna = (u) => ({ x: u, y: ASSE.y, d: CANNA, muto: true });

  const boccola = (idPezzo, x, extra = {}) =>
    ferro({
      ...tondo({ id: idPezzo, nome: 'Boccole Ø22 con foro da 10 (3)', d: BOCCOLA.d, lunghezza: BOCCOLA.lunghezza, centro: [x, yAsse, ASSE.z], asse: 'x', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: BOCCOLA.foro, muto: true }],
      misure: `Ø${BOCCOLA.d} esterno, foro Ø${BOCCOLA.foro}, lunghe circa ${BOCCOLA.lunghezza} mm`,
      ...extra,
    });

  const cerniera = (n, z) => [
    {
      ...tavola({ id: `cerniera-${n}`, nome: 'Cerniere (2)', l: CERNIERA.lunghezza, h: CERNIERA.ala, s: CERNIERA.s, piano: 'lato', a: [x1 - CERNIERA.s, yPiano - CERNIERA.perno / 2 - CERNIERA.ala, z], materiale: 'acciaio' }),
      fori: [6, CERNIERA.lunghezza / 2, CERNIERA.lunghezza - 6].map((u) => ({ x: u, y: CERNIERA.ala / 2, d: 3, muto: true })),
      ferramenta: true,
      misure: `circa ${CERNIERA.lunghezza} mm, ali da ${CERNIERA.ala} mm`,
      montaggio: 'Un\'ala sulla faccia esterna del montante sinistro, in alto; l\'altra sotto il piano. Il perno è nello spigolo: il piano si alza ruotando attorno a esso.',
      nascosto: n > 1,
    },
    muto(tavola({ id: `cerniera-${n}-ala`, l: CERNIERA.ala, h: CERNIERA.lunghezza, s: CERNIERA.s, piano: 'sopra', a: [x1 - CERNIERA.perno - CERNIERA.ala, yPiano - CERNIERA.s, z], materiale: 'acciaio' })),
    muto(tondo({ id: `cerniera-${n}-perno`, d: CERNIERA.perno, lunghezza: CERNIERA.lunghezza, centro: [x1 - CERNIERA.perno / 2, yPiano - CERNIERA.perno / 2, z], asse: 'z', materiale: 'acciaio' })),
  ];

  // Vite M8 con rondella: `fuori` è la faccia della guancia da cui entra, `verso` +1 se entra verso il davanti.
  const vite = (n, fuori, verso) => {
    const z = (da, lungo) => (verso > 0 ? fuori + da : fuori - da - lungo);
    const pezzi = [
      ferro({
        ...tondo({ id: `vite-${n}`, nome: 'Viti M8 con rondella (2)', d: VITE.d, lunghezza: VITE.lunghezza, centro: [xVite, yAsse, z(0, VITE.lunghezza)], asse: 'z', materiale: 'acciaio' }),
        misure: `M8, circa ${VITE.lunghezza} mm sotto testa`,
        dettagli: ['Entrano dal dietro e dal davanti, attraversano le guance e si avvitano nel blocco centrale, dove la sezione A disegna attorno al gambo una sede conica (un inserto filettato, a quanto sembra).'],
        nascosto: n > 1,
      }),
      muto(tondo({ id: `vite-${n}-rondella`, d: VITE.rondella, lunghezza: 2, centro: [xVite, yAsse, z(-2, 2)], asse: 'z', materiale: 'acciaio' })),
      muto({
        ...tondo({ id: `vite-${n}-testa`, d: VITE.chiave, lunghezza: VITE.testa, centro: [xVite, yAsse, z(-2 - VITE.testa, VITE.testa)], asse: 'z', materiale: 'acciaio' }),
        contorno: contornoEsagono(VITE.chiave),
      }),
    ];
    return pezzi;
  };

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.p, s: BASE.s, piano: 'sopra' }),
      misure: `${BASE.l} × ${BASE.p} × ${BASE.s} mm`,
      esploso: [0, -0.5, 0],
    },
    {
      ...tavola({
        id: 'montante-sx',
        nome: 'Montante sinistro',
        l: BASE.p,
        h: MONTANTE.h,
        strati: [{ s: MONTANTE.l - BOCCOLA.lunghezza, fori: [canna(ASSE.z)] }, { s: BOCCOLA.lunghezza, fori: [sede(ASSE.z)] }],
        piano: 'lato',
        a: [x1, yMontanti, 0],
        materiale: 'legno',
      }),
      misure: `${MONTANTE.l} × ${BASE.p} × ${MONTANTE.h} mm`,
      montaggio: `Sulla base, a ${x1} mm dalla testa sinistra. Porta le cerniere del piano.`,
      dettagli: [`Foro in asse a ${ASSE.y} mm dalla base e a ${ASSE.z} mm dai fianchi: dalla faccia esterna è una canna da circa ${CANNA} mm (stimata), sulla faccia interna alloggia una boccola.`],
    },
    {
      ...tavola({
        id: 'montante-dx',
        nome: 'Montante destro: blocco centrale',
        l: centrale,
        h: MONTANTE.h,
        strati: [
          { s: BOCCOLA.lunghezza, fori: [sede(centrale / 2)] },
          { s: MONTANTE.l - 2 * BOCCOLA.lunghezza, fori: [canna(centrale / 2)] },
          { s: BOCCOLA.lunghezza, fori: [sede(centrale / 2)] },
        ],
        piano: 'lato',
        a: [x2, yMontanti, GUANCIA],
        materiale: 'legno',
      }),
      misure: `${MONTANTE.l} × ${centrale} × ${MONTANTE.h} mm`,
      montaggio: `Tra le due guance, a ${MONTANTE.x[1] - MONTANTE.x[0] - MONTANTE.l} mm di luce dal montante sinistro: lo tengono le due viti M8.`,
      dettagli: [`Una boccola per faccia, in asse con quella del montante sinistro; tra le due una canna da circa ${CANNA} mm (stimata).`],
    },
    ...[0, BASE.p - GUANCIA].map((z, i) => ({
      ...tavola({ id: `guancia-${i + 1}`, nome: 'Montante destro: guance (2)', l: MONTANTE.l, h: MONTANTE.h, s: GUANCIA, a: [x2, yMontanti, z], materiale: 'legno' }),
      fori: [{ x: MONTANTE.l / 2, y: ASSE.y, d: VITE.d + 0.5, testo: 'Foro passante per la vite M8, all\'altezza dell\'asse (posizione letta dal disegno).' }],
      misure: `${MONTANTE.l} × ${GUANCIA} × ${MONTANTE.h} mm`,
      esploso: [0, 0, i ? 0.5 : -0.5],
      nascosto: i > 0,
    })),
    boccola('boccola-1', x1 + MONTANTE.l - BOCCOLA.lunghezza, {
      dettagli: [
        'Anelli grigi con foro da 10 nelle facce dei montanti: una sulla faccia interna del sinistro, due sulle facce del destro. Possono essere boccole o cuscinetti: il foglio non lo dice.',
        'Nella sezione A sono disegnate larghe circa 26 mm, mentre la quota del diametro dice 22.',
      ],
    }),
    boccola('boccola-2', x2, { nome: '', nascosto: true }),
    boccola('boccola-3', x2Dx - BOCCOLA.lunghezza, { nome: '', nascosto: true }),
    ...vite(1, 0, 1),
    ...vite(2, zFronte, -1),
    {
      ...tavola({ id: 'traversino', nome: 'Traversino', l: TRAVERSINO.l, h: TRAVERSINO.p, s: TRAVERSINO.h, piano: 'sopra', a: [xTraversino, yMontanti, 0], materiale: 'legno' }),
      misure: `${TRAVERSINO.l} × ${TRAVERSINO.h} × ${TRAVERSINO.p} mm (altezza e lunghezza stimate)`,
      montaggio: `Sopra la base, a circa ${TRAVERSINO.dalMontante} mm dal montante destro (stimato), a filo dietro: sul davanti sporge di circa ${TRAVERSINO.p - BASE.p} mm.`,
    },
    {
      ...tavola({ id: 'piano', nome: 'Piano', l: PIANO.l, h: PIANO.p, s: PIANO.s, piano: 'sopra', a: [xPiano, yPiano, 0] }),
      misure: `${PIANO.l} × ${PIANO.p} × ${PIANO.s} mm`,
      esploso: [0, 0.5, 0],
      montaggio: `Sopra i due montanti, a filo dietro: sul davanti sporge di ${PIANO.p - BASE.p} mm. A sinistra sporge dalla base di circa ${PIANO.sbalzo} mm (stimato).`,
      dettagli: [`Linea rossa di taglio lungo l'asse dei montanti, a ${ASSE.z} mm dal bordo dietro: non è modellata.`],
    },
    ...zGuide.map((z, i) => ({
      ...tavola({ id: `guida-${i + 1}`, nome: 'Guide del canale (2)', l: PIANO.l, h: GUIDA.p, s: GUIDA.s, piano: 'sopra', a: [xPiano, yGuide, z] }),
      misure: `${PIANO.l} × ${GUIDA.p} × ${GUIDA.s} mm`,
      esploso: [0, 0.9, 0],
      montaggio: `Sopra il piano, a filo dei due bordi lunghi: tra l'una e l'altra resta un canale di ${canale} mm.`,
      nascosto: i > 0,
    })),
    ...cerniera(1, 0),
    ...cerniera(2, BASE.p - CERNIERA.lunghezza),
  ];

  const quote = [
    // Il piano: lunghezza, guide e canale.
    quota('piano', [xPiano, ySopra, 0], [xPianoDx, ySopra, 0], SOPRA, 20, { alt: { dir: DIETRO, dist: 25 } }),
    quota('guida-1', [xPianoDx, ySopra, 0], [xPianoDx, ySopra, GUIDA.p], DESTRA, 22, { alt: { dir: SOPRA, dist: 62 } }),
    quota('piano', [xPianoDx, ySopra, GUIDA.p], [xPianoDx, ySopra, zGuide[1]], DESTRA, 22, { alt: { dir: SOPRA, dist: 62 } }),
    quota('guida-2', [xPianoDx, ySopra, zGuide[1]], [xPianoDx, ySopra, PIANO.p], DESTRA, 22, { alt: { dir: SOPRA, dist: 62 } }),
    quota('piano', [xPianoDx, ySopra, 0], [xPianoDx, ySopra, PIANO.p], DESTRA, 75, { alt: { dir: SOPRA, dist: 86 } }),

    // Altezze, dal dietro (nel foglio stanno a destra della vista dal fianco destro).
    quota('guida-1', [xPianoDx, yGuide, 0], [xPianoDx, ySopra, 0], DIETRO, 25, { spostaTesto: 5, alt: { dir: DESTRA, dist: 25, spostaTesto: 5 } }),
    quota('piano', [xPianoDx, yPiano, 0], [xPianoDx, yGuide, 0], DIETRO, 25, { spostaTesto: -5, alt: { dir: DESTRA, dist: 25, spostaTesto: -5 } }),
    quota('montante-dx', [BASE.l, yAsse, 0], [BASE.l, yPiano, 0], DIETRO, 25, { alt: { dir: DESTRA, dist: 30 } }),
    quota('montante-dx', [BASE.l, yMontanti, 0], [BASE.l, yAsse, 0], DIETRO, 25, { alt: { dir: DESTRA, dist: 30 } }),
    quota('base', [BASE.l, 0, 0], [BASE.l, yMontanti, 0], DIETRO, 25, { alt: { dir: DESTRA, dist: 30 } }),

    // Boccola: diametro e foro, sulla faccia destra del montante destro.
    quota('boccola-3', [x2Dx, yAsse, ASSE.z - BOCCOLA.foro / 2], [x2Dx, yAsse, ASSE.z + BOCCOLA.foro / 2], SOPRA, ySopra - yAsse + 14, { prefisso: 'Ø' }),
    quota('boccola-3', [x2Dx, yAsse, ASSE.z - BOCCOLA.d / 2], [x2Dx, yAsse, ASSE.z + BOCCOLA.d / 2], SOPRA, ySopra - yAsse + 36, { prefisso: 'Ø' }),

    // Profondità: guance, asse e base.
    quota('guancia-1', [x2Dx, yMontanti, 0], [x2Dx, yMontanti, GUANCIA], SOTTO, yMontanti + 18),
    quota('guancia-2', [x2Dx, yMontanti, zFronte - GUANCIA], [x2Dx, yMontanti, zFronte], SOTTO, yMontanti + 18),
    quota('base', [BASE.l, 0, 0], [BASE.l, 0, ASSE.z], SOTTO, 42),
    quota('base', [BASE.l, 0, ASSE.z], [BASE.l, 0, zFronte], SOTTO, 42),
    quota('base', [BASE.l, 0, 0], [BASE.l, 0, zFronte], SOTTO, 66, { alt: { dir: SINISTRA, dist: PIANO.sbalzo + 25, a: [0, 0, 0], b: [0, 0, zFronte] } }),

    // Lungo la base: montanti e luce.
    quota('base', [0, 0, zFronte], [x1, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 95 } }),
    quota('montante-sx', [x1, 0, zFronte], [x1 + MONTANTE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 95 } }),
    quota('base', [x1 + MONTANTE.l, 0, zFronte], [x2, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 95 } }),
    quota('montante-dx', [x2, 0, zFronte], [x2Dx, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 95 } }),
    quota('base', [x2Dx, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 95 } }),
    quota('base', [0, 0, zFronte], [BASE.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 122 } }),
    quota('traversino', [xTraversino, yMontanti + TRAVERSINO.h, TRAVERSINO.p], [xTraversino + TRAVERSINO.l, yMontanti + TRAVERSINO.h, TRAVERSINO.p], SOPRA, 14, { alt: { dir: DAVANTI, dist: 14 } }),

    // Non quotati: posizione del traversino, sbalzo del piano, inizio della linea rossa.
    quota('traversino', [x2Dx, yMontanti, TRAVERSINO.p], [xTraversino, yMontanti, TRAVERSINO.p], SOPRA, TRAVERSINO.h + 14, { testo: `≈${TRAVERSINO.dalMontante}`, stimata: true }),
    quota('piano', [xPiano, yPiano, PIANO.p], [0, yPiano, PIANO.p], SOTTO, 16, { testo: `≈${PIANO.sbalzo}`, stimata: true }),
    quota('piano', [xPiano, ySopra, ASSE.z], [xPiano + TAGLIO.daSinistra, ySopra, ASSE.z], DIETRO, ASSE.z + 50, { testo: `≈${TAGLIO.daSinistra}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Sul piano, in asse con le boccole (a ${ASSE.z} mm dal bordo dietro), il disegno segna una linea rossa di taglio lunga circa ${TAGLIO.lunghezza} mm: comincia a circa ${TAGLIO.daSinistra} mm dalla testa sinistra del piano (distanza non quotata, in arancione) e finisce all'altezza del traversino. Nelle viste di fianco attraversa il piano e scende sotto di esso per circa ${TAGLIO.profondita} mm. Come le altre linee rosse non è modellata.`,
    'Lettura del foglio: tra i due montanti gira un pezzo tenuto da un albero da 10 mm infilato nelle boccole, e un utensile guidato nel canale del piano lo lavora dall\'alto lungo la linea rossa; il piano si alza sulle cerniere per montare il pezzo. Il foglio non ha testo e non disegna né l\'albero né l\'utensile: è una lettura.',
    'Il montante destro è in tre parti (due guance da 20 e un blocco centrale) strette da due viti M8 con rondella, una dal dietro e una dal davanti; il sinistro è un pezzo solo. Sotto la testa della vite davanti la vista frontale disegna una levetta bianca inclinata, che non so interpretare: non è modellata.',
    `Non sono quotati, e sono quindi stimati dal disegno: lo sbalzo del piano a sinistra della base (circa ${PIANO.sbalzo} mm, quindi circa ${PIANO.l - BASE.l - PIANO.sbalzo} a destra), la posizione del traversino (a circa ${TRAVERSINO.dalMontante} mm dal montante destro), la sua altezza (circa ${TRAVERSINO.h}) e la sua lunghezza (circa ${TRAVERSINO.p}), la lunghezza delle boccole (circa ${BOCCOLA.lunghezza}), la canna da ${CANNA} tra le boccole, le cerniere e le viti.`,
    'Nella sezione A le boccole sono disegnate larghe circa 26 mm, mentre la quota del diametro (nella vista dal fianco destro) dice 22: il modello segue la quota.',
    'Il disegno non indica come sono uniti base, montanti, guide e traversino (colla o viti).',
  ];

  return { pezzi, quote, note };
}
