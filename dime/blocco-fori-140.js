// Foglio 9-14, in alto al centro — blocco 140 × 40 × 30 con due fori Ø9 con sede Ø20
// (vista frontale, da destra e da sotto).
//
// Il blocco è sdraiato: lungo lungo x, alto 30, profondo 40 (z da 0 a 40, il davanti a 40).
// Le sedi Ø20 sono sulla faccia inferiore.
import { DESTRA, DIETRO, quota, tavola } from './aiuti.js';
import { FORO, L, NOTA_BARRA, NOTA_SEDE, P, SEDE, X_FORI, quoteComuni } from './accessori-barra.js';

export const id = 'blocco-fori-140';
export const foglio = '9-14';
export const nome = 'Blocco 140 × 40 × 30 a due fori';
export const descrizione = 'Blocco 140 × 40 × 30 con due fori Ø9 con sede Ø20 in mezzeria, a 40 mm dalle teste e a 60 mm l\'uno dall\'altro.';

export const opzioni = [];

const H = 30;
const PROFONDITA_SEDE = 10; // non quotata: indicativa

export function costruisci() {
  const mezzo = P / 2;

  const pezzi = [
    {
      // Vista dall'alto, in due strati dal basso: nel primo le sedi Ø20.
      ...tavola({
        id: 'blocco',
        nome: 'Blocco',
        l: L,
        h: P,
        strati: [{ s: PROFONDITA_SEDE, fori: X_FORI.map((x) => ({ x, y: mezzo, d: SEDE })) }, { s: H - PROFONDITA_SEDE }],
        piano: 'sopra',
        materiale: 'legno',
      }),
      misure: `${L} × ${P} × ${H} mm`,
      fori: X_FORI.map((x, i) => ({
        x,
        y: mezzo,
        d: FORO,
        muto: i > 0,
        testo: `Due fori passanti Ø${FORO} in mezzeria, a ${X_FORI[0]} mm da ciascuna testa, con sede Ø${SEDE} sulla faccia inferiore (profonda ${PROFONDITA_SEDE} mm: indicativa).`,
      })),
    },
  ];

  const quote = [
    ...quoteComuni('blocco'),
    quota('blocco', [L, 0, P], [L, H, P], DESTRA, 14, { alt: { a: [L, 0, 0], b: [L, H, 0], dir: DIETRO, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    NOTA_SEDE,
    NOTA_BARRA,
  ];

  return { pezzi, quote, note };
}
