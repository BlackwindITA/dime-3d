// Foglio 9-14, in basso al centro — blocco 140 × 40 × 30 con una gola a V profonda 15 sulla
// faccia inferiore e due fori Ø9 con sede Ø20 (vista frontale, da destra e da sotto).
//
// Il blocco è lungo lungo x, alto 30, profondo 40 (z da 0 a 40, il davanti a 40).
// La gola corre per tutta la lunghezza, aperta verso il basso; i fori sono sul suo fondo.
import { DAVANTI, DESTRA, DIETRO, SOTTO, quota, tavola } from './aiuti.js';
import { FORO, L, NOTA_BARRA, NOTA_GRADINI, NOTA_SEDE, P, SEDE, X_FORI, foriConSede, quoteComuni, stratiConForiVerticali } from './accessori-barra.js';

export const id = 'blocco-v-140';
export const foglio = '9-14';
export const nome = 'Blocco a V 140 × 40 × 30';
export const descrizione = 'Blocco 140 × 40 × 30 con gola a V profonda 15 sulla faccia inferiore e due fori Ø9 con sede Ø20 a 60 mm l\'uno dall\'altro.';

export const opzioni = [];

const H = 30;
const GOLA = { profondita: 15, larghezza: 30 }; // la larghezza non è quotata: letta dal disegno (V a 90°)
const Y_SEDE = 20; // fondo della sede, dal basso: non quotato, indicativo

export function costruisci() {
  const mezzo = P / 2;
  const bordo = (P - GOLA.larghezza) / 2; // 5

  const pezzi = [
    {
      // Sezione vista da destra (u dal davanti, y in alto), estrusa lungo x in fette: vedi `stratiConForiVerticali`.
      ...tavola({
        id: 'blocco',
        nome: 'Blocco a V',
        l: P,
        h: H,
        strati: stratiConForiVerticali(L, foriConSede(H, Y_SEDE)),
        contorno: [[0, 0], [bordo, 0], [mezzo, GOLA.profondita], [P - bordo, 0], [P, 0], [P, H], [0, H]],
        piano: 'lato',
        materiale: 'legno',
        bordoPieno: true,
      }),
      misure: `${L} × ${P} × ${H} mm`,
      dettagli: [
        `Gola a V sulla faccia inferiore, per tutta la lunghezza: profonda ${GOLA.profondita} mm e larga circa ${GOLA.larghezza} mm (larghezza stimata: restano ${bordo} mm per parte).`,
        `Due fori verticali passanti Ø${FORO} sul fondo della gola, a ${X_FORI[0]} mm da ciascuna testa, con sede Ø${SEDE} dal basso (qui arriva a ${Y_SEDE} mm dalla faccia inferiore: indicativo).`,
      ],
    },
  ];

  const quote = [
    ...quoteComuni('blocco'),
    quota('blocco', [0, 0, P], [L, 0, P], DAVANTI, 30, { alt: { dir: SOTTO, dist: 30 } }),
    quota('blocco', [L, 0, P], [L, H, P], DESTRA, 14, { alt: { a: [L, 0, 0], b: [L, H, 0], dir: DIETRO, dist: 28 } }),
    quota('blocco', [L, 0, 0], [L, GOLA.profondita, mezzo], DIETRO, 14),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Della gola il disegno quota solo la profondità (${GOLA.profondita} mm): la larghezza (circa ${GOLA.larghezza} mm, cioè una V a 90°) è stimata dalla vista di lato.`,
    'Nella vista da sotto il disegno segna solo la linea del fondo della gola, interrotta dalle sedi dei fori, e non i due spigoli della V: qui vale la vista di lato.',
    NOTA_SEDE,
    NOTA_BARRA,
    NOTA_GRADINI,
  ];

  return { pezzi, quote, note };
}
