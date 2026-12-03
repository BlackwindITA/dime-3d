// Piastra in acrilico 260 × 130 con due pomelli (vista dall'alto + vista frontale).
//
// La piastra è coricata: 260 lungo x, 130 in profondità, 10 di spessore in altezza.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { foriBaseFresa, NOTA_FORI_BASE } from './fresa.js';

export const id = 'piastra-acrilico';
export const foglio = '78-82_1';
export const nome = 'Piastra in acrilico 260 × 130';
export const descrizione = 'Piastra trasparente 260 × 130 × 10 con foro Ø36, fori filettati M8 e M10 e due pomelli Ø30 × 90.';

export const opzioni = [];

const L = 260;
const P = 130; // profondità
const S = 10;
const POMELLO = { d: 30, lunghezza: 90 };

export function costruisci() {
  // Dal disegno in pianta (y misurata dal bordo davanti) alle coordinate dell'assieme.
  const inPianta = (x, y) => [x, S, P - y];
  const centro = [L / 2, P / 2];

  const filettato = (x, y, misura, d) => ({ x, y, d, muto: true, misura });
  const m8 = [15, L - 15].flatMap((x) => [15, P - 15].map((y) => filettato(x, y, 'M8', 6.8)));
  const m10 = [15, L - 15].map((x) => filettato(x, P / 2, 'M10', 8.5));

  const pomello = (idPomello, nomePomello, x, extra = {}) => ({
    ...tondo({ id: idPomello, nome: nomePomello, d: POMELLO.d, lunghezza: POMELLO.lunghezza, centro: [x, S, P / 2], asse: 'y', materiale: 'legnoScuro' }),
    esploso: [0, 1, 0],
    ...extra,
  });

  const pezzi = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra in acrilico', l: L, h: P, s: S, piano: 'sopra', materiale: 'acrilico' }),
      fori: [{ x: centro[0], y: centro[1], d: 36, testo: 'Foro Ø36 al centro della piastra.' }, ...foriBaseFresa(centro[0], centro[1] - 5), ...m8, ...m10],
      dettagli: [
        'Quattro fori filettati M8 negli angoli, a 15 mm dai bordi.',
        'Due fori filettati M10 a metà dei lati corti, a 15 mm dal bordo: ci si avvitano i pomelli.',
        NOTA_FORI_BASE,
      ],
    },
    pomello('pomello-sx', 'Pomelli Ø30 × 90 (2)', 15, { dettagli: ['Tondo di legno Ø30 lungo 90 mm, con un perno filettato M10 in fondo.'] }),
    pomello('pomello-dx', '', L - 15, { nascosto: true }),
  ];

  const xPomello = L - 15;
  const quote = [
    quota('piastra', inPianta(0, 0), inPianta(L, 0), DAVANTI, 40, { alt: { a: [0, 0, P], b: [L, 0, P], dir: SOTTO, dist: 30 } }),
    quota('piastra', inPianta(L, 0), inPianta(L, P), DESTRA, 45),
    quota('piastra', inPianta(0, P), inPianta(15, P - 15), DIETRO, 25, { staccoTesto: 10 }),
    quota('piastra', inPianta(L - 15, P - 15), inPianta(L, P), DIETRO, 25, { staccoTesto: 10 }),
    quota('piastra', inPianta(centro[0] - 18, centro[1]), inPianta(centro[0] + 18, centro[1]), DIETRO, P / 2 + 25, { prefisso: 'Ø' }),
    quota('piastra', inPianta(0, P), inPianta(15, P - 15), SINISTRA, 25, { staccoTesto: 10 }),
    quota('piastra', inPianta(15, 15), inPianta(0, 0), SINISTRA, 25, { staccoTesto: 10 }),
    quota('piastra', [L, 0, P], [L, S, P], DESTRA, 20, { staccoTesto: 9 }),

    quota('pomello-dx', [xPomello + 15, S, P / 2], [xPomello + 15, S + POMELLO.lunghezza, P / 2], DESTRA, 25),
    quota('pomello-dx', [xPomello - 15, S + POMELLO.lunghezza, P / 2], [xPomello + 15, S + POMELLO.lunghezza, P / 2], SOPRA, 18, { prefisso: 'Ø' }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'I fori M8 e M10 sono filettati: qui sono disegnati col diametro di preforo (6,8 e 8,5 mm).',
    'Il disegno mostra un solo pomello: qui ce ne sono due, uno per ciascun foro M10.',
    NOTA_FORI_BASE,
  ];

  return { pezzi, quote, note };
}
