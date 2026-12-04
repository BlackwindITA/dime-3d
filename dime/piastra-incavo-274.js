// Foglio 34 — piastra 274 × 46,5 × 9 con un incavo 168 × 12 su un bordo lungo e due fori Ø5
// svasati; sopra, un secondo strato da 9 fa una battuta a L: un listello 274 × 15 lungo il bordo
// opposto all'incavo e un blocchetto 15 × 31,5 su una testa (due viste di faccia e una di fianco).
//
// La dima è sdraiata sul banco: la piastra sotto (y da 0 a 9), la battuta sopra (y da 9 a 18).
// Lungo x i 274 mm; in profondità i 46,5 (z da 0 a 46,5): il listello è dietro, l'incavo davanti.
// La vista «Sopra» corrisponde alla vista in basso del foglio (la faccia con la battuta); quella
// in alto del foglio è la faccia opposta, ribaltata: lì si vedono le svasature dei due fori.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'piastra-incavo-274';
export const foglio = '34';
export const nome = 'Piastra 274 con incavo e battuta a L';
export const descrizione = 'Piastra 274 × 46,5 × 9 con incavo 168 × 12 su un bordo e due fori Ø5 svasati, e sopra una battuta a L da 9: listello 274 × 15 e blocchetto 15 × 31,5.';

export const opzioni = [];

const S = 9; // spessore dei due strati
const L = 274;
const P = 46.5;
const LISTELLO = 15; // larghezza del listello lungo il bordo dietro
const BLOCCHETTO = 15; // lunghezza del blocchetto sulla testa sinistra
const INCAVO = { da: 71, l: 168, p: 12, raggio: 10 }; // il raggio non è quotato: letto dal disegno
const FORI = { d: 5, svasatura: 9, profondita: 3, x: [80, 190], dalDietro: P / 2 }; // posizione e svasatura non quotate

/** Arco di cerchio come elenco di punti, da un angolo all'altro (gradi). */
function arco(cx, cy, r, da, a, passi = 12) {
  return Array.from({ length: passi + 1 }, (_, i) => {
    const angolo = ((da + ((a - da) * i) / passi) * Math.PI) / 180;
    return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
  });
}

export function costruisci() {
  const zFronte = P; // 46,5: il bordo con l'incavo
  const ySopra = 2 * S; // 18
  const x0 = INCAVO.da; // 71
  const x1 = INCAVO.da + INCAVO.l; // 239
  const zIncavo = zFronte - INCAVO.p; // 34,5: fondo dell'incavo
  const zFori = FORI.dalDietro; // 23,25: mezzeria della piastra
  const r = INCAVO.raggio;

  // Vista dall'alto, col davanti (l'incavo) in basso: i due angoli interni sono raccordati.
  const contornoPiastra = [
    [0, 0], [x0, 0],
    ...arco(x0 + r, INCAVO.p - r, r, 180, 90),
    ...arco(x1 - r, INCAVO.p - r, r, 90, 0),
    [x1, 0], [L, 0], [L, P], [0, P],
  ];

  const pezzi = [
    {
      ...tavola({
        id: 'piastra',
        nome: 'Piastra con incavo',
        l: L,
        h: P,
        // Dal basso: la svasatura dei fori è sulla faccia inferiore, quella senza battuta.
        strati: [{ s: FORI.profondita, fori: FORI.x.map((x) => ({ x, y: P - zFori, d: FORI.svasatura })) }, { s: S - FORI.profondita }],
        piano: 'sopra',
      }),
      contorno: contornoPiastra,
      misure: `${L} × 46,5 × ${S} mm`,
      esploso: [0, -0.6, 0],
      fori: FORI.x.map((x, i) => ({
        x,
        y: P - zFori,
        d: FORI.d,
        muto: i > 0,
        testo: `Due fori Ø${FORI.d}, svasati sulla faccia senza battuta, a circa ${FORI.x[0]} e ${FORI.x[1]} mm dalla testa col blocchetto, in mezzeria (posizione non quotata).`,
      })),
      dettagli: [`Incavo lungo ${INCAVO.l} mm e profondo ${INCAVO.p} mm sul bordo davanti, a ${INCAVO.da} mm dalla testa col blocchetto e a ${L - x1} dall'altra; gli angoli interni sono raccordati con un raggio di circa ${r} mm (non quotato).`],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello di battuta', l: L, h: LISTELLO, s: S, piano: 'sopra', a: [0, S, 0] }),
      misure: `${L} × ${LISTELLO} × ${S} mm`,
      esploso: [0, 0.6, 0],
      montaggio: 'Sopra la piastra, a filo col bordo opposto all\'incavo e con le due teste.',
    },
    {
      ...tavola({ id: 'blocchetto', nome: 'Blocchetto di testa', l: BLOCCHETTO, h: P - LISTELLO, s: S, piano: 'sopra', a: [0, S, LISTELLO] }),
      misure: `${BLOCCHETTO} × 31,5 × ${S} mm`,
      esploso: [0, 0.6, 0.4],
      montaggio: `Sopra la piastra, sulla testa sinistra, contro il listello: restano liberi ${L - BLOCCHETTO} mm di piastra.`,
    },
  ];

  const spessore = (sposta) => ({ staccoTesto: 10, spostaTesto: sposta, alt: { dir: DIETRO, dist: 8, staccoTesto: 5, spostaTesto: 0 } });
  const quote = [
    // Faccia con la battuta (sul foglio, la vista in basso): blocchetto, resto e lunghezza intera.
    quota('blocchetto', [0, ySopra, zFronte], [BLOCCHETTO, ySopra, zFronte], DAVANTI, 42, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [BLOCCHETTO, ySopra, zFronte], [L, ySopra, zFronte], DAVANTI, 42, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastra', [0, ySopra, zFronte], [L, ySopra, zFronte], DAVANTI, 64, { alt: { dir: SOPRA, dist: 42 } }),

    // L'incavo (sul foglio, la vista in alto).
    quota('piastra', [0, 0, zFronte], [x0, 0, zFronte], DAVANTI, 20, { alt: { dir: SOTTO, dist: 20 } }),
    quota('piastra', [x0, 0, zFronte], [x1, 0, zFronte], DAVANTI, 20, { alt: { dir: SOTTO, dist: 20 } }),
    quota('piastra', [x1, 0, zFronte], [L, 0, zFronte], DAVANTI, 20, { alt: { dir: SOTTO, dist: 20 } }),
    quota('piastra', [0, S, zFronte], [x0 + r, S, zIncavo], SINISTRA, 20),
    quota('piastra', [FORI.x[0] - FORI.d / 2, S, zFori], [FORI.x[0] + FORI.d / 2, S, zFori], DIETRO, zFori + 20, { prefisso: 'Ø' }),

    // Di fianco: larghezze e spessori.
    quota('listello', [L, ySopra, 0], [L, ySopra, LISTELLO], DESTRA, 20, { alt: { dir: SOPRA, dist: 8 } }),
    quota('piastra', [L, ySopra, LISTELLO], [L, ySopra, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 8 } }),
    quota('piastra', [L, ySopra, 0], [L, ySopra, zFronte], DESTRA, 45, { alt: { dir: SOPRA, dist: 18 } }),
    quota('piastra', [L, 0, 0], [L, S, 0], DESTRA, 20, spessore(-3)),
    quota('listello', [L, S, 0], [L, ySopra, 0], DESTRA, 20, spessore(3)),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio mostra le due facce (in alto quella con le svasature dei fori, ribaltata; in basso quella con la battuta) e il fianco destro. Qui la dima è sdraiata con la battuta in alto: la vista «Sopra» è quella in basso del foglio.',
    `Non sono quotati, e sono quindi letti dal disegno: il raggio dei raccordi dell'incavo (circa ${r} mm), la posizione dei due fori (a circa ${FORI.x[0]} e ${FORI.x[1]} mm dalla testa col blocchetto, in mezzeria) e la loro svasatura, resa come una sede cilindrica Ø${FORI.svasatura}.`,
    'I due fori cadono nella parte di piastra non coperta dalla battuta, con la svasatura sulla faccia opposta: con ogni probabilità servono ad avvitare la dima a qualcosa che sta dal lato della battuta. Il foglio non lo dice.',
    'Il disegno non indica come sono uniti piastra, listello e blocchetto (colla o viti).',
  ];

  return { pezzi, quote, note };
}
