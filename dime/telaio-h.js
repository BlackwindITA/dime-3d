// Telaio a H da 480 — traversa 40 × 40 con due testate 40 × 200 × 15, più una tavola
// 480 × 120 × 12 e due chiavette di legno duro disegnate a parte.
//
// Le testate stanno dietro (z da 0 a 15), la traversa davanti (z da 15 a 55).
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'telaio-h';
export const foglio = '73-75_2';
export const nome = 'Telaio a H da 480';
export const descrizione = 'Traversa 480 × 40 × 40 con due testate 40 × 200 × 15, una tavola 480 × 120 × 12 e due chiavette 30 × 12 × 6.';

export const opzioni = [];

const L = 480;
const TRAVERSA = 40;
const TESTATA = { l: 40, h: 200, s: 15 };
const TACCA = { larghezza: 6, profondita: 22 }; // non quotata: stimata (ci entra la chiavetta da 6)
const TAVOLA = { h: 120, s: 12 };
const CHIAVETTA = { l: 30, h: 12, s: 6 };

export function costruisci() {
  const zTestata = TESTATA.s;
  const zFronte = TESTATA.s + TRAVERSA;
  const yTraversa = 80;
  const yTavola = -220;
  const xChiavetta = -120;
  const yChiavette = [-130, -190];

  const testata = (idPezzo, nomePezzo, x) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: TESTATA.l, h: TESTATA.h, s: TESTATA.s, a: [x, 0, 0] }),
    esploso: [0, 0, -1],
    montaggio: 'Dietro la traversa, a filo con la sua estremità e centrata in altezza (80 mm sopra e 80 sotto).',
  });

  const chiavetta = (idPezzo, y, extra = {}) => ({
    ...tavola({ id: idPezzo, nome: 'Chiavette 30 × 12 × 6 (2)', l: CHIAVETTA.l, h: CHIAVETTA.h, s: CHIAVETTA.s, a: [xChiavetta, y, 0], materiale: 'legnoScuro' }),
    dettagli: ['Di legno duro, spesse 6 mm come la tacca della traversa.'],
    ...extra,
  });

  const pezzi = [
    testata('testata-sx', 'Testata sinistra', 0),
    testata('testata-dx', 'Testata destra', L - TESTATA.l),
    {
      // Vista dall'alto: 480 × 40, con la tacca che si apre verso le testate (dietro).
      ...tavola({ id: 'traversa', nome: 'Traversa', l: L, h: TRAVERSA, s: TRAVERSA, piano: 'sopra', a: [0, yTraversa, zTestata], materiale: 'legno' }),
      tagli: [
        [
          [L / 2 - TACCA.larghezza / 2, TRAVERSA - TACCA.profondita],
          [L / 2 + TACCA.larghezza / 2, TRAVERSA - TACCA.profondita],
          [L / 2 + TACCA.larghezza / 2, TRAVERSA + 1],
          [L / 2 - TACCA.larghezza / 2, TRAVERSA + 1],
        ],
      ],
      dettagli: [`Al centro, sulla faccia verso le testate, tacca larga circa ${TACCA.larghezza} mm e profonda circa ${TACCA.profondita} mm (stimata dal disegno).`],
    },
    {
      ...tavola({ id: 'tavola', nome: 'Tavola', l: L, h: TAVOLA.h, s: TAVOLA.s, a: [0, yTavola, 0] }),
      dettagli: ['Disegnata a parte: il disegno non mostra dove si monta.'],
    },
    chiavetta('chiavetta-1', yChiavette[0]),
    chiavetta('chiavetta-2', yChiavette[1], { nascosto: true }),
  ];

  const yAlto = yTraversa + TRAVERSA; // 120
  const quote = [
    // Telaio: larghezze sotto, altezze a destra.
    quota('testata-sx', [0, 0, zTestata], [TESTATA.l, 0, zTestata], SOTTO, 25),
    quota('testata-dx', [L - TESTATA.l, 0, zTestata], [L, 0, zTestata], SOTTO, 25),
    quota('traversa', [0, 0, zTestata], [L, 0, zTestata], SOTTO, 50, { alt: { a: [0, yTraversa, zFronte], b: [L, yTraversa, zFronte], dir: DAVANTI, dist: 40 } }),
    quota('testata-dx', [L, TESTATA.h, zTestata], [L, yAlto, zTestata], DESTRA, 25),
    quota('traversa', [L, yAlto, zTestata], [L, yTraversa, zTestata], DESTRA, 25),
    quota('testata-dx', [L, yTraversa, zTestata], [L, 0, zTestata], DESTRA, 25),
    quota('testata-dx', [L, TESTATA.h, zTestata], [L, 0, zTestata], DESTRA, 55),

    // Profondità della traversa e spessore delle testate.
    quota('traversa', [0, yAlto, zTestata], [0, yAlto, zFronte], SINISTRA, 20, { staccoTesto: 9, alt: { dir: SOPRA, dist: 14 } }),
    quota('testata-sx', [0, TESTATA.h, 0], [0, TESTATA.h, zTestata], SINISTRA, 20, { staccoTesto: 9, alt: { dir: SOPRA, dist: 14 } }),

    // Tacca (stimata).
    quota('traversa', [L / 2 - TACCA.larghezza / 2, yAlto, zTestata], [L / 2 + TACCA.larghezza / 2, yAlto, zTestata], DIETRO, 30, {
      testo: `≈${TACCA.larghezza}`,
      stimata: true,
      staccoTesto: 9,
    }),
    quota('traversa', [L / 2 + TACCA.larghezza / 2, yAlto, zTestata], [L / 2 + TACCA.larghezza / 2, yAlto, zTestata + TACCA.profondita], DESTRA, 30, {
      testo: `≈${TACCA.profondita}`,
      stimata: true,
      staccoTesto: 12,
    }),

    // Tavola.
    quota('tavola', [0, yTavola, TAVOLA.s], [L, yTavola, TAVOLA.s], SOTTO, 25, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('tavola', [L, yTavola, TAVOLA.s], [L, yTavola + TAVOLA.h, TAVOLA.s], DESTRA, 25),
    quota('tavola', [0, yTavola, 0], [0, yTavola, TAVOLA.s], SINISTRA, 20, { staccoTesto: 9, alt: { dir: SOTTO, dist: 14 } }),

    // Chiavette.
    ...['chiavetta-1', 'chiavetta-2'].flatMap((idPezzo, i) => {
      const y = yChiavette[i];
      return [
        quota(idPezzo, [xChiavetta, y, CHIAVETTA.s], [xChiavetta + CHIAVETTA.l, y, CHIAVETTA.s], SOTTO, 14),
        quota(idPezzo, [xChiavetta, y, CHIAVETTA.s], [xChiavetta, y + CHIAVETTA.h, CHIAVETTA.s], SINISTRA, 14, { staccoTesto: 9 }),
        quota(idPezzo, [xChiavetta + CHIAVETTA.l, y, 0], [xChiavetta + CHIAVETTA.l, y, CHIAVETTA.s], DESTRA, 12, { staccoTesto: 8, alt: { dir: SOTTO, dist: 12 } }),
      ];
    }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Telaio, tavola e chiavette sono disegnati separati, come nel disegno: non è indicato come si uniscono.',
    `La tacca al centro della traversa non è quotata: larghezza (${TACCA.larghezza} mm) e profondità (${TACCA.profondita} mm) sono stimate dall'immagine, in arancione. Qui attraversa tutta l'altezza della traversa.`,
    'Il telaio è simmetrico: visto dall\'altro lato è identico.',
  ];

  // Tavola e chiavette stanno sotto il telaio e più avanti, così non si coprono in nessuna vista.
  const aParte = new Set(['tavola', 'chiavetta-1', 'chiavetta-2']);
  const scarto = (idPezzo) => (aParte.has(idPezzo) ? [0, 0, 100] : null);

  return {
    pezzi: pezzi.map((p) => sposta(p, scarto(p.id))),
    quote: quote.map((q) => sposta(q, scarto(q.pezzo))),
    note,
  };
}
