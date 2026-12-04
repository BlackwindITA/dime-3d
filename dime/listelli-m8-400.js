// Foglio 15-23_1 — due listelli lunghi 400 disegnati affiancati in un'unica vista: uno largo 40
// con tre M8 in alto, uno largo 70 con una rondella Ø35 (foro Ø10) e due M8.
//
// I listelli sono visti di fronte, in piedi come sul foglio: larghezza lungo x, lunghezza lungo y,
// spessore lungo z (non quotato). Tra i due c'è lo stesso spazio che lascia il disegno.
import { DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'listelli-m8-400';
export const foglio = '15-23_1';
export const nome = 'Listelli 400 da 40 e da 70';
export const descrizione = 'Due listelli lunghi 400: uno largo 40 con tre M8 a 15, 50 e 85 mm dall\'alto, uno largo 70 con rondella Ø35 (foro Ø10) a 35 mm dall\'alto e due M8.';

export const opzioni = [];

const H = 400;
const SPESSORE = 15; // non quotato: il foglio ha una sola vista
const STRETTO = { l: 40, dallAlto: [15, 50, 85] };
const LARGO = { l: 70, x: 85, rondella: 35, m8: [185, 275] }; // x: spazio tra i listelli come nel disegno
const M8 = 11; // diametro dei tondi grigi con la scritta M8: letto dal disegno
const RONDELLA = { d: 35, foro: 10, s: 3 }; // lo spessore non è quotato

export function costruisci() {
  const zFronte = SPESSORE;
  const xStretto = STRETTO.l / 2;
  const xLargo = LARGO.x + LARGO.l / 2; // 120
  const xFine = LARGO.x + LARGO.l; // 155
  const yRondella = H - LARGO.rondella;
  const yStretto = STRETTO.dallAlto.map((d) => H - d);
  const yLargo = LARGO.m8.map((d) => H - d);

  const m8 = (idPezzo, x, y, extra = {}) => ({
    ...tondo({ id: idPezzo, nome: '', d: M8, lunghezza: SPESSORE, centro: [x, y, 0], materiale: 'acciaio' }),
    ferramenta: true,
    nascosto: true,
    misure: `Ø${M8} circa`,
    esploso: [0, 0, 0.8],
    ...extra,
  });

  const pezzi = [
    {
      ...tavola({ id: 'listello-40', nome: 'Listello da 40', l: STRETTO.l, h: H, s: SPESSORE }),
      misure: `${STRETTO.l} × ${H} mm, spessore circa ${SPESSORE} mm`,
      fori: STRETTO.dallAlto.map((d, i) => ({
        x: xStretto,
        y: H - d,
        d: M8,
        muto: i > 0,
        testo: `Tre M8 in mezzeria, a ${STRETTO.dallAlto.join(', ')} mm dall'alto.`,
      })),
    },
    {
      ...tavola({ id: 'listello-70', nome: 'Listello da 70', l: LARGO.l, h: H, s: SPESSORE, a: [LARGO.x, 0, 0] }),
      misure: `${LARGO.l} × ${H} mm, spessore circa ${SPESSORE} mm`,
      fori: [
        { x: LARGO.l / 2, y: yRondella, d: RONDELLA.foro, testo: `Foro Ø${RONDELLA.foro} in mezzeria, a ${LARGO.rondella} mm dall'alto, sotto la rondella.` },
        ...yLargo.map((y, i) => ({
          x: LARGO.l / 2,
          y,
          d: M8,
          muto: i > 0,
          testo: `Due M8 in mezzeria, a ${LARGO.m8.join(' e ')} mm dall'alto (${LARGO.m8[0] - LARGO.rondella} mm sotto la rondella, poi altri ${LARGO.m8[1] - LARGO.m8[0]}).`,
        })),
      ],
    },
    m8('m8-1', xStretto, yStretto[0], {
      nome: 'M8 (5)',
      nascosto: false,
      dettagli: ['Il disegno li mostra come tondi grigi pieni, di circa 11 mm, con la scritta M8: possono essere inserti filettati o viti viste di testa. Qui sono tondi a filo delle due facce.'],
    }),
    m8('m8-2', xStretto, yStretto[1]),
    m8('m8-3', xStretto, yStretto[2]),
    m8('m8-4', xLargo, yLargo[0]),
    m8('m8-5', xLargo, yLargo[1]),
    {
      ...tondo({ id: 'rondella', nome: 'Rondella Ø35', d: RONDELLA.d, lunghezza: RONDELLA.s, centro: [xLargo, yRondella, zFronte], materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: RONDELLA.foro, muto: true }],
      ferramenta: true,
      misure: `Ø${RONDELLA.d}, foro Ø${RONDELLA.foro}`,
      esploso: [0, 0, 0.8],
      dettagli: [`Disco grigio con foro al centro, appoggiato sulla faccia del listello. Lo spessore (${RONDELLA.s} mm) non è quotato.`],
    },
  ];

  const quote = [
    // Listello da 40: i tre M8, dall'alto.
    quota('listello-40', [0, H, zFronte], [xStretto, yStretto[0], zFronte], SINISTRA, 18),
    quota('listello-40', [xStretto, yStretto[0], zFronte], [xStretto, yStretto[1], zFronte], SINISTRA, xStretto + 18),
    quota('listello-40', [xStretto, yStretto[1], zFronte], [xStretto, yStretto[2], zFronte], SINISTRA, xStretto + 18),
    quota('listello-40', [0, 0, zFronte], [STRETTO.l, 0, zFronte], SOTTO, 22),

    // Listello da 70: mezzeria, rondella e M8.
    quota('listello-70', [LARGO.x, H, zFronte], [xLargo, yRondella, zFronte], SOPRA, 20),
    quota('listello-70', [xLargo, yRondella, zFronte], [xFine, H, zFronte], SOPRA, 20),
    quota('listello-70', [xFine, H, zFronte], [xLargo, yRondella, zFronte], DESTRA, 22),
    quota('listello-70', [xLargo, yRondella, zFronte], [xLargo, yLargo[0], zFronte], DESTRA, LARGO.l / 2 + 22),
    quota('listello-70', [xLargo, yLargo[0], zFronte], [xLargo, yLargo[1], zFronte], DESTRA, LARGO.l / 2 + 22),
    quota('listello-70', [xFine, H, zFronte], [xFine, 0, zFronte], DESTRA, 55),
    quota('rondella', [xLargo - RONDELLA.foro / 2, yRondella, zFronte], [xLargo + RONDELLA.foro / 2, yRondella, zFronte], SOTTO, 38, { prefisso: 'Ø', staccoTesto: 9 }),
    quota('rondella', [xLargo - RONDELLA.d / 2, yRondella, zFronte], [xLargo + RONDELLA.d / 2, yRondella, zFronte], SOTTO, 66, { prefisso: 'Ø' }),
    quota('listello-70', [LARGO.x, 0, zFronte], [xFine, 0, zFronte], SOTTO, 22),

    // Spessore: non quotato.
    quota('listello-40', [0, 0, 0], [0, 0, zFronte], SINISTRA, 18, { testo: `≈${SPESSORE}`, stimata: true, alt: { dir: SOTTO, dist: 22 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il foglio ha una sola vista: lo spessore dei listelli non è quotato né disegnato. Qui è di ${SPESSORE} mm (in arancione), indicativo.`,
    'La lunghezza 400 è quotata una volta sola, a destra, e vale per tutti e due i listelli: sono disegnati alla stessa altezza, uniti in alto da una linea.',
    'I cinque tondi grigi con la scritta M8 (circa 11 mm) non sono spiegati dal disegno: inserti filettati o viti. Qui sono tondi d\'acciaio a filo.',
    `Il disco grigio Ø${RONDELLA.d} con foro Ø${RONDELLA.foro} è inteso come una rondella appoggiata sul listello, con il foro che attraversa anche il legno: spessore e fissaggio non sono indicati.`,
    'La distanza tra i due listelli è quella del disegno (circa 45 mm) e non è una misura: il foglio non dice come si usano insieme.',
  ];

  return { pezzi, quote, note };
}
