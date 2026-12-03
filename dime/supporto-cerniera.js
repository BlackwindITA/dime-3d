// Supporto a cerniera — due montanti 15 × 30 × 160 incernierati in basso, con una piastra 90 × 90
// per la fresa (vista frontale, laterale e da sotto, più vite e pomello disegnati a parte).
//
// I montanti sono profondi 30 (z da 0 a 30); la piastra da 12 è a filo con la loro faccia dietro.
import { DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { foriBaseFresa, NOTA_FORI_BASE } from './fresa.js';

export const id = 'supporto-cerniera';
export const foglio = '70';
export const nome = 'Supporto a cerniera';
export const descrizione = 'Due montanti 15 × 30 × 160 incernierati in basso e stretti da una vite M6, con piastra 90 × 90 × 12 e foro Ø26.';

export const opzioni = [];

const MONTANTE = { l: 15, h: 160, s: 30 };
const PIASTRA = { l: 90, h: 90, s: 12 };
const VITE = { d: 6, lunghezza: 80 };
const POMELLO = { d: 25, lunghezza: 7 };
const Y_VITE = 145; // a 15 mm dall'alto: stimato dal disegno
const CERNIERA = { larghezza: 10, lunghezza: 25, spessore: 2 }; // non quotata: stimata

export function costruisci() {
  const zFronte = MONTANTE.s;
  const xPiastra = MONTANTE.l * 2; // 30
  const yPiastra = 40;
  const foroVite = { x: MONTANTE.s / 2, y: Y_VITE, d: 6.5, testo: 'Foro passante per la vite M6, a metà della profondità e a circa 15 mm dall\'alto (stimato).' };

  // I fori per la vite attraversano i montanti da un fianco all'altro: si disegnano visti di lato.
  const montante = (idPezzo, nomePezzo, x, extra) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: MONTANTE.s, h: MONTANTE.h, s: MONTANTE.l, piano: 'lato', a: [x, 0, 0], materiale: 'legno' }),
    misure: `${MONTANTE.l} × ${MONTANTE.s} × ${MONTANTE.h} mm`,
    fori: [foroVite],
    ...extra,
  });

  const foglia = (idPezzo, x, extra = {}) => ({
    ...tavola({
      id: idPezzo,
      nome: 'Cerniera da 25 mm',
      l: CERNIERA.larghezza,
      h: CERNIERA.lunghezza,
      s: CERNIERA.spessore,
      piano: 'sopra',
      a: [x, -CERNIERA.spessore, (MONTANTE.s - CERNIERA.lunghezza) / 2],
      materiale: 'acciaio',
    }),
    ferramenta: true,
    misure: 'circa 25 × 25 mm',
    esploso: [0, -0.5, 0],
    ...extra,
  });

  const pezzi = [
    montante('montante-sx', 'Montante sinistro', 0, { esploso: [-0.5, 0, 0], montaggio: 'Libero di aprirsi: è unito all\'altro solo dalla cerniera in basso e dalla vite in alto.' }),
    montante('montante-dx', 'Montante destro', MONTANTE.l, { montaggio: 'Porta la piastra sul fianco destro.' }),
    {
      ...tavola({ id: 'piastra', nome: 'Piastra', l: PIASTRA.l, h: PIASTRA.h, s: PIASTRA.s, a: [xPiastra, yPiastra, 0] }),
      esploso: [0.6, 0, 0],
      fori: [{ x: 45, y: 45, d: 26, testo: 'Foro Ø26 al centro della piastra.' }, ...foriBaseFresa(45, 40)],
      dettagli: [NOTA_FORI_BASE],
      montaggio: 'Sul fianco del montante destro, a 40 mm dal basso e 30 mm dall\'alto, a filo con la faccia dietro.',
    },
    foglia('cerniera-sx', MONTANTE.l - 1.5 - CERNIERA.larghezza, {
      dettagli: ['Sotto i due montanti, a cavallo della giunzione. Misure non quotate: indicative.'],
    }),
    foglia('cerniera-dx', MONTANTE.l + 1.5, { nascosto: true }),
    {
      ...tondo({ id: 'cerniera-perno', nome: '', d: 3.5, lunghezza: CERNIERA.lunghezza, centro: [MONTANTE.l, -CERNIERA.spessore, (MONTANTE.s - CERNIERA.lunghezza) / 2], materiale: 'acciaio' }),
      ferramenta: true,
      nascosto: true,
      esploso: [0, -0.5, 0],
    },
    {
      ...tondo({ id: 'vite', nome: 'Vite M6 × 80', d: VITE.d, lunghezza: VITE.lunghezza, centro: [xPiastra - VITE.lunghezza, Y_VITE, MONTANTE.s / 2], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      esploso: [0, 0.6, 0],
      dettagli: ['Attraversa i due montanti e li stringe. Come è montata non è nel disegno: qui la testa è a destra e il pomello a sinistra.'],
    },
    {
      ...tondo({ id: 'vite-testa', nome: '', d: 10, lunghezza: 5, centro: [xPiastra, Y_VITE, MONTANTE.s / 2], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      nascosto: true,
      esploso: [0, 0.6, 0],
    },
    {
      ...tondo({ id: 'pomello', nome: 'Pomello tondo', d: POMELLO.d, lunghezza: POMELLO.lunghezza, centro: [-POMELLO.lunghezza, Y_VITE, MONTANTE.s / 2], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      esploso: [-0.5, 0.6, 0],
      dettagli: ['Disco Ø25 spesso 7 mm con foro filettato M6 al centro.'],
    },
  ];

  const xDestra = xPiastra + PIASTRA.l; // 120
  const quote = [
    quota('piastra', [xPiastra + 45 - 13, yPiastra + 45, PIASTRA.s], [xPiastra + 45 + 13, yPiastra + 45, PIASTRA.s], SOPRA, 110, { prefisso: 'Ø' }),

    // Altezze, a destra.
    quota('montante-dx', [xPiastra, MONTANTE.h, PIASTRA.s], [xDestra, yPiastra + PIASTRA.h, PIASTRA.s], DESTRA, 25),
    quota('piastra', [xDestra, yPiastra + PIASTRA.h, PIASTRA.s], [xDestra, yPiastra, PIASTRA.s], DESTRA, 25),
    quota('montante-dx', [xDestra, yPiastra, PIASTRA.s], [xPiastra, 0, PIASTRA.s], DESTRA, 25),
    quota('montante-dx', [xPiastra, MONTANTE.h, zFronte], [xPiastra, 0, zFronte], DESTRA, 145),

    // Larghezze, sotto.
    quota('montante-sx', [0, 0, zFronte], [MONTANTE.l, 0, zFronte], SOTTO, 30),
    quota('montante-dx', [MONTANTE.l, 0, zFronte], [xPiastra, 0, zFronte], SOTTO, 30),
    quota('piastra', [xPiastra, yPiastra, PIASTRA.s], [xDestra, yPiastra, PIASTRA.s], SOTTO, yPiastra + 30),

    // Profondità dei montanti e spessore della piastra.
    quota('montante-sx', [0, 0, 0], [0, 0, zFronte], SINISTRA, 20, { staccoTesto: 9, alt: { dir: SOTTO, dist: 16 } }),
    quota('piastra', [xDestra, yPiastra, 0], [xDestra, yPiastra, PIASTRA.s], SOTTO, 12, { staccoTesto: 8, alt: { dir: DESTRA, dist: 12 } }),

    // Vite e pomello.
    quota('vite', [xPiastra - VITE.lunghezza, Y_VITE, MONTANTE.s / 2], [xPiastra, Y_VITE, MONTANTE.s / 2], SOPRA, 40),
    quota('pomello', [-POMELLO.lunghezza, Y_VITE - POMELLO.d / 2, MONTANTE.s / 2], [-POMELLO.lunghezza, Y_VITE + POMELLO.d / 2, MONTANTE.s / 2], SINISTRA, 55, { prefisso: 'Ø' }),
    quota('pomello', [-POMELLO.lunghezza, Y_VITE + POMELLO.d / 2, MONTANTE.s / 2], [0, Y_VITE + POMELLO.d / 2, MONTANTE.s / 2], SOPRA, 12, { staccoTesto: 9 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il disegno mostra vite M6 × 80 e pomello Ø25 a parte, senza dire come si montano: qui sono infilati nei montanti in modo indicativo.',
    'Non sono quotate, e sono quindi stimate: l\'altezza del foro per la vite (15 mm dall\'alto) e le misure della cerniera.',
    NOTA_FORI_BASE,
  ];

  return { pezzi, quote, note };
}
