// Foglio 15-23_5, oggetto di sinistra — piastrina 160 × 60 × 20 con due fori Ø9 a 35 mm l'uno
// dall'altro, vicino a un'estremità (vista dall'alto e frontale).
//
// La piastrina è sdraiata: lunga lungo x, spessa 20 in altezza, profonda 60 (il davanti a z = 60).
// I fori sono verticali, vicino all'estremità sinistra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'piastrina-fori-160';
export const foglio = '15-23_5';
export const nome = 'Piastrina 160 × 60 con due fori Ø9';
export const descrizione = 'Piastrina 160 × 60 × 20 con due fori Ø9 a 35 mm l\'uno dall\'altro, vicino a un\'estremità.';

export const opzioni = [];

const PIASTRINA = { l: 160, p: 60, s: 20 };
const FORI = { d: 9, passo: 35, x: 20 }; // x non quotata: letta dal disegno

export function costruisci() {
  const zFronte = PIASTRINA.p;
  const ySopra = PIASTRINA.s;
  const margine = (PIASTRINA.p - FORI.passo) / 2; // 12,5: i fori sono disegnati centrati nella larghezza
  const zFori = [zFronte - margine, margine];
  const margineTesto = String(margine).replace('.', ',');

  const pezzi = [
    {
      ...tavola({ id: 'piastrina', nome: 'Piastrina', l: PIASTRINA.l, h: PIASTRINA.p, s: PIASTRINA.s, piano: 'sopra', materiale: 'legno' }),
      misure: `${PIASTRINA.l} × ${PIASTRINA.p} × ${PIASTRINA.s} mm`,
      fori: [margine, margine + FORI.passo].map((y, i) => ({
        x: FORI.x,
        y,
        d: FORI.d,
        muto: i > 0,
        testo: `Due fori passanti Ø${FORI.d} a ${FORI.passo} mm l'uno dall'altro, a circa ${FORI.x} mm dall'estremità sinistra e a ${margineTesto} mm dai bordi lunghi (posizioni non quotate).`,
      })),
    },
  ];

  const quote = [
    quota('piastrina', [0, 0, zFronte], [PIASTRINA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 42 } }),
    quota('piastrina', [PIASTRINA.l, 0, zFronte], [PIASTRINA.l, ySopra, zFronte], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piastrina', [PIASTRINA.l, ySopra, 0], [PIASTRINA.l, ySopra, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piastrina', [FORI.x, ySopra, zFori[0]], [FORI.x, ySopra, zFori[1]], SINISTRA, FORI.x + 20),
    quota('piastrina', [FORI.x - FORI.d / 2, ySopra, zFori[1]], [FORI.x + FORI.d / 2, ySopra, zFori[1]], DIETRO, zFori[1] + 18, { prefisso: 'Ø' }),

    // Non quotata: letta dal disegno.
    quota('piastrina', [0, ySopra, zFori[0]], [FORI.x, ySopra, zFori[0]], DAVANTI, margine + 18, { testo: `≈${FORI.x}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `La posizione dei fori non è quotata: dal disegno sono a circa ${FORI.x} mm dall'estremità (in arancione) e centrati nella larghezza, quindi a ${margineTesto} mm dai bordi lunghi.`,
    'Le proporzioni del disegno non tornano del tutto con le quote: in scala con la larghezza di 60, la piastrina sarebbe lunga circa 180 e i fori distanti circa 40. Qui valgono le quote scritte (160 e 35).',
    'Sullo stesso foglio ci sono una mensola con asola e due squadrette, che hanno ciascuna una pagina a parte.',
  ];

  return { pezzi, quote, note };
}
