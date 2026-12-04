// Foglio 95-100_2, fila in basso — tre oggetti di metallo grigio disegnati separati. Un angolare
// 65 × 65 lungo 65 (il profilo e una faccia, con due fori svasati). Due lamiere da 3 alte 135,
// una larga 100 e una larga 65 sovrapposta alla prima a filo di un fianco: la grande ha due asole
// aperte profonde 20 sul fianco libero, la piccola due fori «M4» (di fronte e da sotto). Un
// profilo a L 30 × 30 lungo 135 con le stesse due asole aperte su un'ala (di fronte e in sezione).
// La fila in alto dello stesso foglio è in `rullo-46-tubi-quadri-molla.js`.
//
// Tutti sono in piedi come nelle viste frontali del foglio. L'angolare ha l'ala coi fori davanti e
// l'altra in alto, verso dietro; la lamiera da 65 è davanti a quella da 100; il profilo a L ha
// l'ala con le asole dietro e l'altra a sinistra, verso chi guarda. Sono scalati in diagonale
// (ciascuno più a destra e più avanti del precedente) perché nessuna vista li sovrapponga.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'lamiere-135-asole-angolare-65';
export const foglio = '95-100_2';
export const nome = 'Lamiere 135 con asole, profilo a L 135 e angolare 65';
export const descrizione = 'Lamiera 100 × 135 × 3 con due asole aperte profonde 20 e sopra una lamiera 65 × 135 × 3 con due fori M4; profilo a L 30 × 30 lungo 135 con le stesse asole; angolare 65 × 65 lungo 65 con due fori svasati.';

export const opzioni = [];

// --- Angolare ---
const ANGOLARE = { lato: 65, l: 65, s: 8 }; // lo spessore non è quotato
const SVASATI = { d: 5, sede: 10, profondita: 2.5, y: [10, 46] }; // non quotati: letti dal disegno

// --- Lamiere ---
const LAMIERA = { l: 100, h: 135, s: 3 };
const COPERTA = { l: 65, s: 3 };
const ASOLE = { profonde: 20, larghezza: 8, dallAlto: 10, passo: 40 }; // la larghezza non è quotata
const M4 = { d: 4, sede: 8, dalFianco: 27, dalBasso: 20, passo: 30 }; // `sede` e `dalFianco` non sono quotati

// --- Profilo a L ---
const PROFILO = { lato: 30, h: 135, s: 3 }; // lo spessore non è quotato

// Dove stanno lamiere e profilo rispetto all'angolare: non sono misure.
const POSTO = { lamiere: [160, 0, 110], profilo: [370, 0, 170] };

export function costruisci() {
  const metallo = { materiale: 'alluminio' };
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });
  const rAsola = ASOLE.larghezza / 2;
  const yAsole = [LAMIERA.h - ASOLE.dallAlto, LAMIERA.h - ASOLE.dallAlto - ASOLE.passo]; // 125 e 85
  // Asola aperta sul fianco destro di un pezzo largo `l`: il colmo dell'arco è a `profonde` mm dal fianco.
  const asole = (l, testo) => yAsole.map((y, i) => ({
    x: l - ASOLE.profonde + rAsola,
    y,
    d: ASOLE.larghezza,
    asola: { verso: [1, 0], larghezza: ASOLE.larghezza },
    ...(i ? { muto: true } : { testo }),
  }));
  const testoAsole = `Due asole aperte sul fianco, profonde ${ASOLE.profonde} mm e larghe circa ${ASOLE.larghezza} (larghezza non quotata): gli assi sono a ${ASOLE.dallAlto} e ${ASOLE.dallAlto + ASOLE.passo} mm dall'alto.`;

  // --- Angolare: l'ala coi fori davanti (z da 57 a 65), l'altra in alto, verso dietro. ---
  const A = ANGOLARE.lato;
  const sotto = A - ANGOLARE.s; // 57
  const xFori = ANGOLARE.l / 2;
  const pezziAngolare = [
    {
      ...tavola({
        id: 'angolare',
        nome: 'Angolare 65 × 65 con due fori svasati',
        l: ANGOLARE.l,
        h: A,
        strati: [{ s: ANGOLARE.s - SVASATI.profondita }, { s: SVASATI.profondita, fori: SVASATI.y.map((y) => ({ x: xFori, y, d: SVASATI.sede })) }],
        a: [0, 0, sotto],
        ...metallo,
        tinta: 0,
      }),
      fori: SVASATI.y.map((y, i) => ({
        x: xFori,
        y,
        d: SVASATI.d,
        ...(i ? { muto: true } : { testo: `Due fori svasati di circa Ø${SVASATI.d} in mezzeria, a circa ${SVASATI.y[0]} e ${SVASATI.y[1]} mm dal bordo libero dell'ala (non quotati).` }),
      })),
      misure: `${A} × ${A} mm, lungo ${ANGOLARE.l} mm, spessore circa ${ANGOLARE.s} mm`,
      dettagli: ['Le svasature sono rese come sedi cilindriche; il raccordo tondo all\'interno dell\'angolo non è modellato.'],
    },
    muto(tavola({ id: 'angolare-ala', l: ANGOLARE.l, h: sotto, s: ANGOLARE.s, piano: 'sopra', a: [0, sotto, 0], ...metallo, tinta: 0 })),
  ];
  const quoteAngolare = [
    quota('angolare', [ANGOLARE.l, 0, A], [ANGOLARE.l, A, A], DESTRA, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('angolare', [0, 0, A], [ANGOLARE.l, 0, A], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    quota('angolare-ala', [ANGOLARE.l, A, 0], [ANGOLARE.l, A, A], SOPRA, 15, { alt: { dir: DESTRA, dist: 15 } }),
    quota('angolare-ala', [ANGOLARE.l, sotto, 0], [ANGOLARE.l, A, 0], DIETRO, 15, { stimata: true }),
  ];

  // --- Lamiere: quella da 100 dietro (z da 0 a 3), quella da 65 davanti, a filo a sinistra. ---
  const zGrande = LAMIERA.s; // 3
  const zFronte = LAMIERA.s + COPERTA.s; // 6
  const yM4 = [M4.dalBasso, M4.dalBasso + M4.passo]; // 20 e 50
  const pezziLamiere = [
    {
      ...tavola({ id: 'lamiera', nome: 'Lamiera 100 × 135 con due asole', l: LAMIERA.l, h: LAMIERA.h, s: LAMIERA.s, ...metallo, tinta: 1 }),
      fori: [...asole(LAMIERA.l, testoAsole), ...yM4.map((y) => ({ x: M4.dalFianco, y, d: M4.d, muto: true }))],
      dettagli: [`Due fori M4 in corrispondenza di quelli della lamiera da ${COPERTA.l}: il foglio li segna solo su quella.`],
    },
    {
      ...tavola({
        id: 'lamiera-65',
        nome: 'Lamiera 65 × 135 con due fori M4',
        l: COPERTA.l,
        h: LAMIERA.h,
        strati: [{ s: COPERTA.s / 2 }, { s: COPERTA.s / 2, fori: yM4.map((y) => ({ x: M4.dalFianco, y, d: M4.sede })) }],
        a: [0, 0, zGrande],
        ...metallo,
        tinta: 2,
      }),
      fori: yM4.map((y, i) => ({
        x: M4.dalFianco,
        y,
        d: M4.d,
        ...(i ? { muto: true } : { testo: `Due fori M4 a ${M4.dalBasso} e ${M4.dalBasso + M4.passo} mm dal basso, a circa ${M4.dalFianco} mm dal fianco (distanza non quotata). Il foglio li disegna con due cerchi: qui hanno una sede di circa Ø${M4.sede}.` }),
      })),
      esploso: [0, 0, 0.5],
      montaggio: `Sulla lamiera da ${LAMIERA.l}, a filo in alto, in basso e sul fianco opposto alle asole.`,
    },
  ];
  const yCatena = [LAMIERA.h, ...yAsole, 0]; // 135, 125, 85, 0
  // Le etichette dei due spessori sono vicine: si scalano lungo la linea di misura.
  const spessore = (verso) => ({ staccoTesto: 9, spostaTesto: verso * 4, alt: { dir: SOTTO, dist: 15, staccoTesto: 9, spostaTesto: verso * 4 } });
  const quoteLamiere = [
    // Di fronte: le asole, i fori M4, le misure d'ingombro.
    quota('lamiera', [LAMIERA.l - ASOLE.profonde, LAMIERA.h, zGrande], [LAMIERA.l, LAMIERA.h, zGrande], SOPRA, 15),
    ...yCatena.slice(1).map((y, i) => quota('lamiera', [LAMIERA.l, yCatena[i], zGrande], [LAMIERA.l, y, zGrande], DESTRA, 15)),
    quota('lamiera', [LAMIERA.l, 0, zGrande], [LAMIERA.l, LAMIERA.h, zGrande], DESTRA, 38),
    quota('lamiera-65', [0, 0, zFronte], [M4.dalFianco, yM4[0], zFronte], SINISTRA, 15),
    quota('lamiera-65', [M4.dalFianco, yM4[0], zFronte], [M4.dalFianco, yM4[1], zFronte], SINISTRA, M4.dalFianco + 15),
    quota('lamiera-65', [0, 0, zFronte], [COPERTA.l, 0, zFronte], SOTTO, 15),
    quota('lamiera', [0, 0, zGrande], [LAMIERA.l, 0, zGrande], SOTTO, 38, { alt: { dir: DAVANTI, dist: 30 } }),
    // Dall'alto: i due spessori.
    quota('lamiera', [LAMIERA.l, 0, 0], [LAMIERA.l, 0, zGrande], DESTRA, 15, spessore(-1)),
    quota('lamiera-65', [COPERTA.l, 0, zGrande], [COPERTA.l, 0, zFronte], DESTRA, LAMIERA.l - COPERTA.l + 15, spessore(1)),
  ];

  // --- Profilo a L: l'ala con le asole dietro (z da 0 a 3), l'altra a sinistra, verso chi guarda. ---
  const L = PROFILO.lato;
  const pezziProfilo = [
    {
      ...tavola({ id: 'profilo', nome: 'Profilo a L lungo 135 con due asole', l: L, h: PROFILO.h, s: PROFILO.s, ...metallo, tinta: 0 }),
      fori: asole(L, testoAsole),
      misure: `${L} × ${L} mm, lungo ${PROFILO.h} mm, spessore circa ${PROFILO.s} mm`,
      dettagli: ['Il raccordo tondo all\'interno dell\'angolo non è modellato.'],
    },
    muto(tavola({ id: 'profilo-ala', l: L - PROFILO.s, h: PROFILO.h, s: PROFILO.s, piano: 'lato', a: [0, 0, PROFILO.s], ...metallo, tinta: 0 })),
  ];
  const quoteProfilo = [
    quota('profilo', [L - ASOLE.profonde, PROFILO.h, PROFILO.s], [L, PROFILO.h, PROFILO.s], SOPRA, 15),
    ...yCatena.slice(1).map((y, i) => quota('profilo', [L, yCatena[i], PROFILO.s], [L, y, PROFILO.s], DESTRA, 15)),
    quota('profilo', [L, 0, PROFILO.s], [L, PROFILO.h, PROFILO.s], DESTRA, 38),
    quota('profilo', [0, 0, PROFILO.s], [L, 0, PROFILO.s], SOTTO, 15, { alt: { dir: DAVANTI, dist: L - PROFILO.s + 15 } }),
    quota('profilo-ala', [0, 0, 0], [0, 0, L], SINISTRA, 15, { alt: { dir: SOTTO, dist: 15 } }),
    quota('profilo', [L, PROFILO.h, 0], [L, PROFILO.h, PROFILO.s], DESTRA, 15, { stimata: true, staccoTesto: 9 }),
  ];

  const pezzi = [
    ...pezziAngolare,
    ...pezziLamiere.map((p) => sposta(p, POSTO.lamiere)),
    ...pezziProfilo.map((p) => sposta(p, POSTO.profilo)),
  ];
  const quote = [
    ...quoteAngolare,
    ...quoteLamiere.map((q) => sposta(q, POSTO.lamiere)),
    ...quoteProfilo.map((q) => sposta(q, POSTO.profilo)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il gruppo 95-100 è in quattro fogli (questo è il secondo): i pezzi sono disegnati staccati, senza dire come si montano. Il secondo foglio ha sette oggetti ed è diviso in due pagine: qui la fila in basso, nell\'altra la fila in alto (rullo, tubi quadri e molla). Gli oggetti sono in piedi come nel foglio e scalati in diagonale, così che nessuna vista li sovrapponga: le distanze tra loro non sono misure. Il grigio indica metallo: qui è reso come alluminio.',
    `Angolare: il foglio quota solo i tre ${A} (le due ali e la lunghezza). Lo spessore (circa ${ANGOLARE.s} mm) è stimato dal disegno, che per questo pezzo è in scala più piccola degli altri; i due fori svasati (circa Ø${SVASATI.d}, in mezzeria, a circa ${SVASATI.y[0]} e ${SVASATI.y[1]} mm dal bordo libero) non sono quotati. La faccia coi fori è disegnata senza la riga dell'altra ala: qui è la faccia esterna, con le svasature da fuori.`,
    `Lamiere: la vista da sotto mostra due spessori da ${LAMIERA.s}, uno lungo ${LAMIERA.l} e uno lungo ${COPERTA.l} dalla parte di chi guarda: sono lette come due lamiere sovrapposte, la piccola davanti. Come siano unite non è detto: i due fori «M4» (non è una quota) sono resi come fori Ø${M4.d} che passano tutte e due, con una sede di circa Ø${M4.sede} sulla lamiera davanti. La loro distanza dal fianco (circa ${M4.dalFianco} mm) è stimata.`,
    `Asole: le quote ${ASOLE.dallAlto}, ${ASOLE.passo} e ${LAMIERA.h - ASOLE.dallAlto - ASOLE.passo} arrivano agli assi delle due asole; ${ASOLE.profonde} è la profondità dal fianco al colmo dell'arco. La larghezza (circa ${ASOLE.larghezza} mm) non è quotata. Lamiera grande e profilo a L hanno le stesse asole.`,
    `Profilo a L: lo spessore (circa ${PROFILO.s} mm) non è quotato. Dalla sezione, messa sotto la vista frontale, si ricava che l'ala senza asole viene verso chi guarda dal fianco opposto alle asole; potrebbe essere il profilo speculare.`,
    `Lettura, non scritta sul foglio: il passo ${ASOLE.passo} delle asole è quello dei due fori da 9 del tubo quadro da 22 e dei due M8 del piatto del foglio 95-100_1; l'altezza ${LAMIERA.h} è la lunghezza del tubo da 22.`,
  ];

  return { pezzi, quote, note };
}
