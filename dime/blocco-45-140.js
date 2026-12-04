// Foglio 9-14, in alto a destra — blocco a sezione triangolare 140 × 40 × 40 (un listello tagliato
// a 45°) con due fori Ø9 con sede Ø20 (vista frontale, da destra e da sotto).
//
// Il blocco è lungo lungo x. La sezione, vista da destra, è un triangolo rettangolo: la faccia
// superiore è piana e profonda 40, quella davanti (z = 40) è verticale e alta 40, quella a 45°
// guarda in basso e indietro. I fori sono verticali, a metà profondità.
import { DESTRA, DIETRO, quota, tavola } from './aiuti.js';
import { FORO, L, NOTA_BARRA, NOTA_GRADINI, NOTA_SEDE, P, SEDE, X_FORI, foriConSede, quoteComuni, stratiConForiVerticali } from './accessori-barra.js';

export const id = 'blocco-45-140';
export const foglio = '9-14';
export const nome = 'Blocco a 45° 140 × 40 × 40';
export const descrizione = 'Blocco lungo 140 a sezione triangolare 40 × 40 (tagliato a 45°), con due fori Ø9 con sede Ø20 a 60 mm l\'uno dall\'altro.';

export const opzioni = [];

const H = 40;
const SOTTO_LA_FACCIA = 10; // legno lasciato sopra la sede: non quotato, indicativo

export function costruisci() {
  const ySede = H - SOTTO_LA_FACCIA;

  const pezzi = [
    {
      // Sezione vista da destra (u dal davanti, y in alto), estrusa lungo x in fette: vedi `stratiConForiVerticali`.
      ...tavola({
        id: 'blocco',
        nome: 'Blocco a 45°',
        l: P,
        h: H,
        strati: stratiConForiVerticali(L, foriConSede(H, ySede)),
        contorno: [[0, 0], [P, H], [0, H]],
        piano: 'lato',
        materiale: 'legno',
        bordoPieno: true,
      }),
      misure: `${L} mm, sezione triangolare ${P} × ${H} mm`,
      dettagli: [
        `Faccia superiore piana profonda ${P} mm, faccia davanti verticale alta ${H} mm, faccia inclinata a 45°.`,
        `Due fori verticali passanti Ø${FORO} a metà profondità, a ${X_FORI[0]} mm da ciascuna testa, con sede Ø${SEDE} dal lato inclinato (qui lascia ${SOTTO_LA_FACCIA} mm di legno sotto la faccia superiore: indicativo).`,
      ],
    },
  ];

  const quote = [
    ...quoteComuni('blocco'),
    quota('blocco', [L, 0, P], [L, H, P], DESTRA, 14, { alt: { a: [L, 0, 0], b: [L, H, 0], dir: DIETRO, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il disegno mostra i fori come cerchi nella vista da sotto, cioè sulla faccia inclinata: sono intesi come fori verticali, perpendicolari alla faccia superiore.',
    NOTA_SEDE,
    NOTA_BARRA,
    NOTA_GRADINI,
  ];

  return { pezzi, quote, note };
}
