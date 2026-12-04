// Foglio 8, oggetto di sinistra — staffa a U 100 × 30 × 21: una base da 12 con un dente alto 9
// a sinistra e, a destra, una testata 12 × 21 fissata di testa con due viti M4
// (vista dall'alto, frontale e da destra).
//
// La staffa è appoggiata sul banco: lunga lungo x, profonda 30 (z da 0 a 30, il davanti a 30).
// La base col dente è un pezzo solo: il disegno non segna un giunto sotto il dente, lo segna
// invece tra la base e la testata di destra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'staffa-u-100';
export const foglio = '8';
export const nome = 'Staffa a U 100 × 30';
export const descrizione = 'Base 88 × 30 × 12 con dente alto 9 e testata 12 × 21 × 30 fissata con due viti M4: tra dente e testata restano 76 mm.';

export const opzioni = [];

const L = 100;
const P = 30;
const BASE = 12; // spessore della base
const DENTE = { l: 12, h: 9 };
const TESTATA = { l: 12, h: 21 };
const VITE = { d: 4, dalFianco: 6, dalBasso: 6, lunghezza: 30, testa: 9.5, altezzaTesta: 3 }; // lunghezza e testa: stimate
const FORO = { d: 3.5, svasatura: 7, profondita: 2.5, x: [25, 75] }; // fori sulla base: non quotati, stimati

export function costruisci() {
  const xTestata = L - TESTATA.l; // 88
  const zFronte = P;
  const mezzo = P / 2;
  const sede = FORO.x.map((x) => ({ x, y: mezzo, d: FORO.svasatura }));
  const oltreIlDente = [[DENTE.l, -1], [xTestata + 1, -1], [xTestata + 1, P + 1], [DENTE.l, P + 1]];
  const zViti = [zFronte - VITE.dalFianco, VITE.dalFianco];

  const vite = (i, extra = {}) => [
    {
      ...tondo({ id: `vite-${i + 1}`, nome: 'Viti M4 (2)', d: VITE.d, lunghezza: VITE.lunghezza - VITE.altezzaTesta, centro: [L - VITE.lunghezza, VITE.dalBasso, zViti[i]], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      misure: `M4 × ${VITE.lunghezza} mm circa, testa a brugola`,
      esploso: [0.8, 0, 0],
      dettagli: ['Entrano dalla faccia di testa e stringono la testata contro la base. La lunghezza non è quotata; le teste sono disegnate solo nella vista di lato: qui sono incassate a filo.'],
      ...extra,
    },
    {
      ...tondo({ id: `vite-${i + 1}-testa`, nome: '', d: VITE.testa, lunghezza: VITE.altezzaTesta, centro: [L - VITE.altezzaTesta, VITE.dalBasso, zViti[i]], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      nascosto: true,
      esploso: [0.8, 0, 0],
    },
  ];

  const pezzi = [
    {
      // Vista dall'alto, in tre strati dal basso: la base (con la sede svasata dei fori) e il dente.
      ...tavola({
        id: 'base',
        nome: 'Base col dente',
        l: xTestata,
        h: P,
        strati: [
          { s: BASE - FORO.profondita },
          { s: FORO.profondita, fori: sede },
          { s: DENTE.h, tagli: [oltreIlDente] },
        ],
        piano: 'sopra',
        materiale: 'legno',
      }),
      misure: `${xTestata} × ${P} × ${BASE + DENTE.h} mm, ribassata a ${BASE} mm`,
      fori: FORO.x.map((x) => ({ x, y: mezzo, d: FORO.d, muto: true })),
      dettagli: [
        `Dente lungo ${DENTE.l} mm e alto ${DENTE.h} mm sull'estremità sinistra; il resto è spesso ${BASE} mm.`,
        `Due fori svasati dall'alto in mezzeria, a circa ${FORO.x[0]} e ${FORO.x[1]} mm dall'estremità sinistra (non quotati: posizione e diametro stimati).`,
      ],
    },
    {
      // Vista da destra, in due strati lungo x: nel secondo la sede per le teste delle viti.
      ...tavola({
        id: 'testata',
        nome: 'Testata',
        l: P,
        h: TESTATA.h,
        strati: [
          { s: TESTATA.l - VITE.altezzaTesta },
          { s: VITE.altezzaTesta, fori: zViti.map((z) => ({ x: zFronte - z, y: VITE.dalBasso, d: VITE.testa })) },
        ],
        piano: 'lato',
        a: [xTestata, 0, 0],
        materiale: 'legno',
      }),
      misure: `${TESTATA.l} × ${TESTATA.h} × ${P} mm`,
      fori: zViti.map((z) => ({ x: zFronte - z, y: VITE.dalBasso, d: VITE.d, muto: true })),
      esploso: [0.5, 0, 0],
      dettagli: [`Due fori per viti M4 a ${VITE.dalFianco} mm da ciascun fianco e a ${VITE.dalBasso} mm dal basso, cioè a metà dello spessore della base.`],
      montaggio: 'Contro la testa della base, a filo sotto e sui fianchi.',
    },
    ...vite(0),
    ...vite(1, { nome: '', nascosto: true }),
  ];

  const ySopra = TESTATA.h; // 21
  const quote = [
    // Lunghezze, sopra: dente, luce, testata.
    quota('base', [0, ySopra, zFronte], [DENTE.l, ySopra, zFronte], SOPRA, 12, { alt: { dir: DIETRO, dist: P + 12 } }),
    quota('base', [DENTE.l, ySopra, zFronte], [xTestata, ySopra, zFronte], SOPRA, 12, { alt: { dir: DIETRO, dist: P + 12 } }),
    quota('testata', [xTestata, ySopra, zFronte], [L, ySopra, zFronte], SOPRA, 12, { alt: { dir: DIETRO, dist: P + 12 } }),
    quota('base', [0, 0, zFronte], [L, 0, zFronte], SOTTO, 14, { alt: { dir: DAVANTI, dist: 26 } }),

    // Altezze, a sinistra: dente e base.
    quota('base', [0, BASE, zFronte], [0, ySopra, zFronte], SINISTRA, 12),
    quota('base', [0, 0, zFronte], [0, BASE, zFronte], SINISTRA, 12),
    quota('testata', [L, 0, 0], [L, ySopra, 0], DIETRO, 22, { alt: { dir: DESTRA, dist: 14 } }),

    // Profondità e viti, sulla faccia di testa.
    quota('testata', [L, 0, 0], [L, 0, zFronte], SOTTO, 14, { alt: { dir: DESTRA, dist: 30 } }),
    quota('vite-1', [L, ySopra, zFronte], [L, ySopra, zViti[0]], SOPRA, 10),
    quota('vite-2', [L, ySopra, zViti[1]], [L, ySopra, 0], SOPRA, 10),
    quota('vite-2', [L, 0, 0], [L, VITE.dalBasso, zViti[1]], DIETRO, 10),

    // Fori sulla base: non quotati.
    quota('base', [0, BASE, zFronte], [FORO.x[0], BASE, mezzo], DAVANTI, 10, { testo: `≈${FORO.x[0]}`, stimata: true }),
    quota('base', [FORO.x[1], BASE, mezzo], [L, BASE, zFronte], DAVANTI, 10, { testo: `≈${L - FORO.x[1]}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Sul foglio la staffa è disegnata accanto a due tavole unite da una cerniera, che hanno una pagina a parte con la stessa sigla.',
    'Il disegno non segna un giunto sotto il dente di sinistra: base e dente sono qui un pezzo solo, ribassato. La testata di destra è invece un pezzo separato, tenuto dalle due viti M4.',
    `I due fori sulla base non sono quotati: posizione (circa ${FORO.x[0]} mm da ciascuna estremità, in mezzeria, in arancione) e diametro (Ø${String(FORO.d).replace('.', ',')} con svasatura Ø${FORO.svasatura}) sono stimati dal disegno. La svasatura è resa come una sede cilindrica.`,
    `Delle viti M4 il disegno quota solo la posizione: lunghezza (${VITE.lunghezza} mm) e testa (Ø${String(VITE.testa).replace('.', ',')}) sono indicative. Le teste compaiono solo nella vista di lato: qui sono incassate a filo della testata.`,
  ];

  return { pezzi, quote, note };
}
