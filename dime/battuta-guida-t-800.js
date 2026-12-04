// Foglio 48-54_3, primo oggetto — battuta 800 × 120 × 30 con una guida a T in alluminio larga 19
// incassata a metà altezza della faccia davanti; sulla guida, due piatti d'alluminio con asola
// fermati da un pomello a stella (vista frontale e da destra).
//
// La battuta è in piedi: lunga 800 lungo x, alta 120, spessa 30 (z da 0 a 30, la guida sulla
// faccia davanti). «Fronte» è la vista grande del foglio. Gli altri due oggetti del foglio sono
// nella pagina «squadretta-140-blocco-v».
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { contornoGuidaT, contornoPomelloAStella } from './ferramenta.js';

export const id = 'battuta-guida-t-800';
export const foglio = '48-54_3';
export const nome = 'Battuta 800 × 120 con guida a T';
export const descrizione = 'Battuta 800 × 120 × 30 con una guida a T in alluminio larga 19 incassata a metà altezza (60 + 60) e due piatti d\'alluminio con asola fermati da pomelli a stella.';

export const opzioni = [];

const BATTUTA = { l: 800, h: 120, s: 30 };
const GUIDA = { larghezza: 19, asse: 60, profondita: 9, gola: 10 }; // profondità e gola: stimate
// Non quotati, letti dal disegno: i due piatti con asola e i pomelli.
const PIATTO = { l: 20, h: 100, s: 3, dalBasso: 3, x: [144, 329], asola: { larghezza: 6.5, da: 43, a: 88 } };
const POMELLO = { d: 26, h: 18, vite: 6 };

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const zFronte = BATTUTA.s; // 30
  const yGuida = [GUIDA.asse - GUIDA.larghezza / 2, GUIDA.asse + GUIDA.larghezza / 2]; // 50,5 e 69,5
  const zPiatto = zFronte + PIATTO.s; // 33
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ({ ...pezzo, nome: '', ferramenta: true, nascosto: true });

  // Sezione della guida vista da destra: la gola verso il davanti (u = 0), la larghezza in altezza.
  const sezioneGuida = contornoGuidaT(GUIDA.larghezza, GUIDA.profondita, { gola: GUIDA.gola }).map(([x, y]) => [GUIDA.profondita - y, x]);

  const pezzi = [
    {
      ...tavola({
        id: 'battuta',
        nome: 'Battuta',
        l: BATTUTA.l,
        h: BATTUTA.h,
        // Dietro lo strato pieno, davanti quello con la sede della guida.
        strati: [
          { s: BATTUTA.s - GUIDA.profondita },
          { s: GUIDA.profondita, tagli: [[[-1, yGuida[0]], [BATTUTA.l + 1, yGuida[0]], [BATTUTA.l + 1, yGuida[1]], [-1, yGuida[1]]]] },
        ],
        materiale: 'legno',
      }),
      misure: `${BATTUTA.l} × ${BATTUTA.h} × ${BATTUTA.s} mm`,
      dettagli: [`Sulla faccia davanti, a metà altezza, una sede larga ${GUIDA.larghezza} mm e profonda circa ${GUIDA.profondita} mm per tutta la lunghezza, per la guida a T (profondità stimata).`],
    },
    {
      ...tavola({ id: 'guida', nome: 'Guida a T in alluminio', l: GUIDA.profondita, h: GUIDA.larghezza, s: BATTUTA.l, piano: 'lato', a: [0, yGuida[0], zFronte - GUIDA.profondita], materiale: 'alluminio' }),
      contorno: sezioneGuida,
      bordoPieno: true,
      misure: `larga ${GUIDA.larghezza} mm, profonda circa ${GUIDA.profondita} mm, lunga ${BATTUTA.l} mm`,
      esploso: [0, 0, 0.6],
      montaggio: `Incassata nella faccia davanti, a filo, con l'asse a ${GUIDA.asse} mm dal basso e dall'alto.`,
    },
    ...PIATTO.x.flatMap((x, i) => [
      ferro({
        ...tavola({ id: `piatto-${i + 1}`, nome: 'Piatti d\'alluminio con asola (2)', l: PIATTO.l, h: PIATTO.h, s: PIATTO.s, a: [x - PIATTO.l / 2, PIATTO.dalBasso, zFronte], materiale: 'alluminio' }),
        asole: [{ da: [PIATTO.l / 2, PIATTO.asola.da], a: [PIATTO.l / 2, PIATTO.asola.a], larghezza: PIATTO.asola.larghezza }],
        misure: `circa ${PIATTO.l} × ${PIATTO.h} × ${PIATTO.s} mm, asola da ${virgola(PIATTO.asola.larghezza)} lunga circa ${virgola(PIATTO.asola.a - PIATTO.asola.da + PIATTO.asola.larghezza)} mm`,
        esploso: [0, 0, 1],
        montaggio: 'In piedi contro la faccia davanti, a cavallo della guida: l\'asola li lascia salire e scendere, la guida li lascia scorrere lungo la battuta.',
        nascosto: i > 0,
      }),
      ferro({
        ...tondo({ id: `pomello-${i + 1}`, nome: 'Pomelli a stella con vite per guida a T (2)', d: POMELLO.d, lunghezza: POMELLO.h, centro: [x, GUIDA.asse, zPiatto], materiale: 'plastica' }),
        contorno: contornoPomelloAStella(POMELLO.d),
        fori: [{ x: 0, y: 0, d: POMELLO.vite, muto: true }],
        misure: `Ø${POMELLO.d} circa (vite non quotata)`,
        esploso: [0, 0, 1.6],
        nascosto: i > 0,
      }),
      muto({
        ...tondo({ id: `pomello-${i + 1}-vite`, d: POMELLO.vite, lunghezza: zPiatto + POMELLO.h - (zFronte - GUIDA.profondita + 2.5), centro: [x, GUIDA.asse, zFronte - GUIDA.profondita + 2.5], materiale: 'acciaio' }),
        esploso: [0, 0, 1.6],
      }),
    ]),
  ];

  const quote = [
    quota('battuta', [0, 0, zFronte], [BATTUTA.l, 0, zFronte], SOTTO, 25, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('guida', [0, yGuida[0], zFronte], [0, yGuida[1], zFronte], SINISTRA, 25),

    // Altezza: l'asse della guida a metà.
    quota('battuta', [BATTUTA.l, 0, zFronte], [BATTUTA.l, GUIDA.asse, zFronte], DESTRA, 25, { alt: { a: [BATTUTA.l, 0, 0], b: [BATTUTA.l, GUIDA.asse, 0], dir: DIETRO, dist: 25 } }),
    quota('battuta', [BATTUTA.l, GUIDA.asse, zFronte], [BATTUTA.l, BATTUTA.h, zFronte], DESTRA, 25, { alt: { a: [BATTUTA.l, GUIDA.asse, 0], b: [BATTUTA.l, BATTUTA.h, 0], dir: DIETRO, dist: 25 } }),
    quota('battuta', [BATTUTA.l, 0, zFronte], [BATTUTA.l, BATTUTA.h, zFronte], DESTRA, 55, { alt: { a: [BATTUTA.l, 0, 0], b: [BATTUTA.l, BATTUTA.h, 0], dir: DIETRO, dist: 55 } }),

    // Spessore.
    quota('battuta', [BATTUTA.l, 0, 0], [BATTUTA.l, 0, zFronte], DESTRA, 25, { alt: { dir: SOTTO, dist: 25 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Della guida a T il foglio quota solo la larghezza (${GUIDA.larghezza} mm) e la posizione (asse a ${GUIDA.asse} mm): la profondità (circa ${GUIDA.profondita} mm) e la gola (circa ${GUIDA.gola} mm) sono lette dalla vista di fianco.`,
    `I due piatti grigi con asola e i pomelli neri a stella compaiono solo nella vista frontale e non sono quotati: sono resi come piatti d'alluminio di circa ${PIATTO.l} × ${PIATTO.h} mm, spessi ${PIATTO.s} mm (lo spessore non si vede), con il bordo basso a circa ${PIATTO.dalBasso} mm dal piede della battuta, a circa ${PIATTO.x[0]} e ${PIATTO.x[1]} mm dalla testa sinistra. Scorrono lungo la guida e, allentato il pomello, in altezza: la posizione è libera.`,
    'A che cosa servano i due piatti (fermi, pressori) non è nel disegno, né come è fissata la guida (di solito a viti).',
    'Il foglio contiene altri due oggetti, una squadretta triangolare e un blocco a V con la sua piastrina: sono nella pagina accanto, con la stessa sigla.',
  ];

  return { pezzi, quote, note };
}
