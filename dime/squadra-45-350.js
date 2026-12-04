// Foglio 27 — squadra a 45°: una traversa 350 × 80 × 9 e, sopra, un listello 350 × 80 × 9 che la
// incrocia inclinato di 45° (vista dall'alto e, a destra, di fianco).
//
// La squadra è sdraiata sul banco: la traversa lungo x (y da 0 a 9, z da 0 a 80, il davanti a 80),
// il listello sopra (y da 9 a 18) che scende da dietro a sinistra verso il davanti a destra.
// Il bordo sinistro del listello passa per lo spigolo dietro a sinistra della traversa.
import { DESTRA, DIETRO, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'squadra-45-350';
export const foglio = '27';
export const nome = 'Squadra a 45° 350';
export const descrizione = 'Traversa 350 × 80 × 9 con sopra un listello 350 × 80 × 9 inclinato di 45°, che passa per uno spigolo della traversa a 70 mm dalla propria estremità.';

export const opzioni = [];

const R2 = Math.SQRT1_2;
const S = 9; // spessore di traversa e listello
const TRAVERSA = { l: 350, p: 80 };
const LISTELLO = { l: 350, p: 80, primaDelloSpigolo: 70 };
const TAGLIO = 90; // distanza della linea rossa dal bordo del listello: non quotata, letta dal disegno

export function costruisci() {
  const ySopra = 2 * S; // 18
  // Visto dall'alto: `lungo` è il verso del listello (verso destra e verso il davanti),
  // `largo` quello della sua larghezza (verso destra e verso dietro).
  const lungo = [R2, 0, R2];
  const largo = [R2, 0, -R2];
  const versoSinistra = [-R2, 0, R2];
  const versoDietro = [-R2, 0, -R2];
  const punto = (u, v, y) => [(u + v) * R2, y, (u - v) * R2]; // u lungo il listello dallo spigolo della traversa, v nella larghezza
  const inizio = -LISTELLO.primaDelloSpigolo; // -70
  const fine = LISTELLO.l - LISTELLO.primaDelloSpigolo; // 280
  const xBordoListello = LISTELLO.p / R2; // 113,1: dove il bordo destro del listello incontra il bordo dietro della traversa
  const xTaglio = xBordoListello + TAGLIO / R2; // 240,4

  const pezzi = [
    {
      ...tavola({ id: 'traversa', nome: 'Traversa', l: TRAVERSA.l, h: TRAVERSA.p, s: S, piano: 'sopra' }),
      misure: `${TRAVERSA.l} × ${TRAVERSA.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      dettagli: [`Il disegno la mostra già tagliata a 45° lungo una linea rossa parallela al listello, a circa ${TAGLIO} mm dal suo bordo: il taglio non è modellato.`],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello a 45°', l: LISTELLO.l, h: LISTELLO.p, s: S }),
      // Sdraiato e girato di 45° attorno alla verticale: l'origine del profilo è lo spigolo
      // dell'estremità dietro, sul bordo sinistro.
      rot: [-90, -45, 0],
      pos: punto(inizio, 0, S),
      esploso: [0, 0.6, 0],
      montaggio: `Sopra la traversa, a 45°: il suo bordo sinistro passa per lo spigolo dietro a sinistra della traversa, a ${LISTELLO.primaDelloSpigolo} mm dall'estremità del listello.`,
    },
  ];

  const spigoloDestro = punto(fine, LISTELLO.p, S); // lo spigolo del listello più a destra
  const quote = [
    // Traversa: lunghezza, larghezza, spessore.
    quota('traversa', [0, 0, 0], [TRAVERSA.l, 0, 0], DIETRO, -punto(inizio, LISTELLO.p, 0)[2] + 30, { alt: { dir: SOTTO, dist: 20 } }),
    quota('traversa', [TRAVERSA.l, 0, 0], [TRAVERSA.l, 0, TRAVERSA.p], DESTRA, 45, { alt: { dir: SOTTO, dist: 20 } }),
    quota('traversa', [TRAVERSA.l, 0, TRAVERSA.p], [TRAVERSA.l, S, TRAVERSA.p], DESTRA, 20, { staccoTesto: 9, spostaTesto: -3 }),

    // Listello: spessore, lunghezza, larghezza e tratto prima dello spigolo della traversa.
    quota('listello', spigoloDestro, [spigoloDestro[0], ySopra, spigoloDestro[2]], DESTRA, TRAVERSA.l - spigoloDestro[0] + 20, { staccoTesto: 9, spostaTesto: 3 }),
    quota('listello', punto(inizio, 0, ySopra), punto(fine, 0, ySopra), versoSinistra, TRAVERSA.p * R2 + 30),
    quota('listello', punto(inizio, 0, ySopra), punto(inizio, LISTELLO.p, ySopra), versoDietro, 20),
    quota('listello', punto(inizio, 0, ySopra), [0, ySopra, 0], versoSinistra, 22),

    // Non quotata: la linea rossa di taglio, parallela al listello, letta dal disegno.
    quota('traversa', [xBordoListello, S, 0], [xTaglio, S, 0], versoDietro, 25, { testo: `≈${TAGLIO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'L\'inclinazione del listello non è quotata: sul disegno è di 45°.',
    `La quota ${LISTELLO.primaDelloSpigolo} è misurata lungo il listello, dalla sua estremità allo spigolo della traversa per cui passa il suo bordo.`,
    `Il disegno mostra la traversa già tagliata a 45° lungo una linea rossa parallela al listello, a circa ${TAGLIO} mm dal suo bordo (distanza non quotata, letta dal disegno: in arancione): la linea va da circa 240 mm sul bordo dietro a circa 320 mm sul bordo davanti. È il punto dove l'utensile guidato dal listello rifila la traversa. Qui la traversa è intera, lunga ${TRAVERSA.l} come da quote.`,
    'Nella vista di fianco la testa tagliata della traversa è colorata di rosso; il listello è disegnato sopra la traversa.',
    'Il disegno non indica come sono uniti i due pezzi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
