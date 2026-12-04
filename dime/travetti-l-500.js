// Foglio 30 — due travetti 90 × 90 a L rovesciata: uno lungo 500 messo di piatto sopra la testa
// di uno alto 200, con due fori sulla faccia superiore (vista dall'alto, frontale e da sinistra).
//
// La gamba è in piedi a sinistra (x da 0 a 90, y da 0 a 200); il travetto lungo le sta sopra
// (y da 200 a 290) e sporge a destra fino a x = 500. Tutti e due sono profondi 90 (z da 0 a 90,
// il davanti a 90).
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'travetti-l-500';
export const foglio = '30';
export const nome = 'Travetti a L 500 × 290';
export const descrizione = 'Travetto 500 × 90 × 90 appoggiato sulla testa di una gamba 90 × 90 alta 200, a filo da un lato: 290 mm in tutto, con due fori sopra la gamba.';

export const opzioni = [];

const TRAVETTO = { l: 500, h: 90, p: 90 };
const GAMBA = { l: 90, h: 200, p: 90 };
const FORI = { d: 15, dalBordo: 21 }; // non quotati: letti dal disegno

export function costruisci() {
  const zFronte = TRAVETTO.p; // 90
  const yGamba = GAMBA.h; // 200: dove il travetto appoggia sulla gamba
  const ySopra = GAMBA.h + TRAVETTO.h; // 290
  const lontano = GAMBA.l - FORI.dalBordo; // 69
  // Sulla faccia superiore, nel quadrato 90 × 90 sopra la gamba: uno vicino allo spigolo davanti
  // a sinistra, l'altro in diagonale. Nel profilo la y si conta dal bordo davanti.
  const foroDavanti = { x: FORI.dalBordo, y: FORI.dalBordo };
  const foroDietro = { x: lontano, y: lontano };
  const testoFori = `Due fori di circa Ø${FORI.d} sulla faccia superiore, sopra la gamba: uno a circa ${FORI.dalBordo} mm dalla testa e dal bordo davanti, l'altro a circa ${lontano} mm dalla testa e ${FORI.dalBordo} dal bordo dietro (misure non quotate).`;

  const pezzi = [
    {
      ...tavola({ id: 'travetto', nome: 'Travetto lungo', l: TRAVETTO.l, h: TRAVETTO.p, s: TRAVETTO.h, piano: 'sopra', a: [0, yGamba, 0], materiale: 'legno' }),
      misure: `${TRAVETTO.l} × ${TRAVETTO.h} × ${TRAVETTO.p} mm`,
      esploso: [0, 0.5, 0],
      fori: [
        { ...foroDavanti, d: FORI.d, testo: testoFori },
        { ...foroDietro, d: FORI.d, muto: true },
      ],
      dettagli: ['Il disegno non dice quanto sono profondi i fori: qui attraversano il travetto.'],
      montaggio: 'Di piatto sopra la testa della gamba, a filo a sinistra, davanti e dietro: sporge di 410 mm a destra.',
    },
    {
      ...tavola({ id: 'gamba', nome: 'Gamba', l: GAMBA.l, h: GAMBA.h, s: GAMBA.p, materiale: 'legno' }),
      misure: `${GAMBA.l} × ${GAMBA.p} × ${GAMBA.h} mm`,
      esploso: [0, -0.5, 0],
    },
  ];

  const quote = [
    // Di fronte: lunghezza e altezza del travetto, larghezza e altezza della gamba.
    quota('travetto', [0, yGamba, zFronte], [TRAVETTO.l, yGamba, zFronte], SOTTO, yGamba + 45, { alt: { dir: DAVANTI, dist: 50 } }),
    quota('travetto', [TRAVETTO.l, yGamba, zFronte], [TRAVETTO.l, ySopra, zFronte], DESTRA, 25, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('gamba', [GAMBA.l, 0, zFronte], [GAMBA.l, yGamba, zFronte], DESTRA, TRAVETTO.l - GAMBA.l + 25, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('gamba', [0, 0, zFronte], [GAMBA.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 30 } }),

    // Dall'alto: profondità del travetto. Di fianco: profondità della gamba.
    quota('travetto', [TRAVETTO.l, ySopra, 0], [TRAVETTO.l, ySopra, zFronte], DESTRA, 25, { alt: { dir: SOPRA, dist: 22 } }),
    quota('gamba', [0, 0, 0], [0, 0, zFronte], SOTTO, 20, { alt: { dir: SINISTRA, dist: 60 } }),

    // Non quotati: diametro e posizione dei fori, letti dal disegno.
    quota('travetto', [lontano - FORI.d / 2, ySopra, zFronte - lontano], [lontano + FORI.d / 2, ySopra, zFronte - lontano], DIETRO, FORI.dalBordo + 18, { testo: `≈Ø${FORI.d}`, stimata: true }),
    quota('travetto', [0, ySopra, zFronte - FORI.dalBordo], [FORI.dalBordo, ySopra, zFronte - FORI.dalBordo], DAVANTI, FORI.dalBordo + 10, { testo: `≈${FORI.dalBordo}`, stimata: true }),
    quota('travetto', [FORI.dalBordo, ySopra, zFronte - FORI.dalBordo], [FORI.dalBordo, ySopra, zFronte], SINISTRA, FORI.dalBordo + 22, { testo: `≈${FORI.dalBordo}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'I due pezzi sono disegnati 90 × 90, separati da una linea sia di fronte sia di fianco: sono modellati come due travetti pieni, quello lungo appoggiato sulla testa della gamba.',
    `I due fori sulla faccia superiore non sono quotati: diametro (circa ${FORI.d} mm) e posizione (a circa ${FORI.dalBordo} mm dai bordi, in diagonale nel quadrato sopra la gamba) sono letti dal disegno e segnati in arancione. Cadono sopra la gamba: con ogni probabilità sono le sedi delle viti che uniscono i due pezzi, ma il disegno non lo dice e non ne indica la profondità. Qui attraversano il travetto lungo e si fermano sulla gamba.`,
    'Le viste di fronte e di fianco non mostrano i fori, né viti o spine.',
  ];

  return { pezzi, quote, note };
}
