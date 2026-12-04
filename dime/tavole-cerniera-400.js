// Foglio 8, oggetto di destra — due tavole 200 × 80 × 15 unite di testa da una cerniera,
// con un blocchetto 15 × 15 sotto la tavola sinistra, lungo il giunto (vista dall'alto e frontale).
//
// Le tavole sono sdraiate: lunghe lungo x, spesse 15 in altezza (y da 15 a 30), profonde 80
// (z da 0 a 80, il davanti a 80). Il blocchetto sta sotto (y da 0 a 15), la cerniera sopra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'tavole-cerniera-400';
export const foglio = '8';
export const nome = 'Tavole a cerniera 200 + 200 × 80';
export const descrizione = 'Due tavole 200 × 80 × 15 unite da una cerniera, con blocchetto 15 × 15 sotto il giunto e un foro Ø15 a 15 mm da ciascuna estremità.';

export const opzioni = [];

const TAVOLA = { l: 200, p: 80, s: 15 };
const BLOCCHETTO = { l: 15, h: 15 }; // la profondità non è quotata
const FORO = { d: 15, dallaTesta: 15 };
const CIECO = 8; // profondità del foro di destra: non indicata
const CERNIERA = { ala: 20, lunghezza: 64, spessore: 2, perno: 6 }; // non quotata: letta dal disegno

export function costruisci() {
  const zFronte = TAVOLA.p;
  const mezzo = TAVOLA.p / 2;
  const ySotto = BLOCCHETTO.h; // 15: sotto delle tavole
  const ySopra = ySotto + TAVOLA.s; // 30
  const xGiunto = TAVOLA.l;
  const xFine = TAVOLA.l * 2;
  const zCerniera = (TAVOLA.p - CERNIERA.lunghezza) / 2;

  // Le tre viti di ogni ala, viste dall'alto: x dal bordo esterno dell'ala.
  const vitiAla = [[9, 7], [5, CERNIERA.lunghezza / 2], [9, CERNIERA.lunghezza - 7]];
  const ala = (idPezzo, x, versoGiunto, extra = {}) => ({
    ...tavola({ id: idPezzo, nome: 'Cerniera 40 × 64', l: CERNIERA.ala, h: CERNIERA.lunghezza, s: CERNIERA.spessore, piano: 'sopra', a: [x, ySopra, zCerniera], materiale: 'acciaio' }),
    fori: vitiAla.map(([dx, y]) => ({ x: versoGiunto > 0 ? dx : CERNIERA.ala - dx, y, d: 3.5, muto: true })),
    ferramenta: true,
    misure: `circa ${CERNIERA.ala * 2} × ${CERNIERA.lunghezza} mm aperta, sei viti`,
    esploso: [0, 0.8, 0],
    ...extra,
  });

  const pezzi = [
    {
      ...tavola({ id: 'tavola-sx', nome: 'Tavola sinistra', l: TAVOLA.l, h: TAVOLA.p, s: TAVOLA.s, piano: 'sopra', a: [0, ySotto, 0] }),
      fori: [{ x: FORO.dallaTesta, y: mezzo, d: FORO.d, testo: `Foro passante Ø${FORO.d} in mezzeria, a ${FORO.dallaTesta} mm dall'estremità sinistra. Il disegno lo indica con la scritta M8.` }],
      dettagli: ['Accanto al foro il disegno traccia un contorno ovale che si allunga verso il giunto fino a circa 28 mm dall\'estremità: non è interpretato né modellato.'],
    },
    {
      ...tavola({
        id: 'tavola-dx',
        nome: 'Tavola destra',
        l: TAVOLA.l,
        h: TAVOLA.p,
        strati: [{ s: TAVOLA.s - CIECO }, { s: CIECO, fori: [{ x: TAVOLA.l - FORO.dallaTesta, y: mezzo, d: FORO.d }] }],
        piano: 'sopra',
        a: [xGiunto, ySotto, 0],
      }),
      esploso: [0.4, 0, 0],
      dettagli: [
        `Cerchio Ø${FORO.d} in mezzeria, a ${FORO.dallaTesta} mm dall'estremità destra: il disegno lo traccia solo contornato, non bianco come il foro dell'altra tavola. Qui è un foro cieco dall'alto, profondo ${CIECO} mm (interpretazione: la profondità non è indicata).`,
      ],
    },
    {
      ...tavola({ id: 'blocchetto', nome: 'Blocchetto', l: BLOCCHETTO.l, h: TAVOLA.p, s: BLOCCHETTO.h, piano: 'sopra', a: [xGiunto - BLOCCHETTO.l, 0, 0], materiale: 'legno' }),
      misure: `${BLOCCHETTO.l} × ${BLOCCHETTO.h} mm, lungo ${TAVOLA.p} mm (lunghezza stimata)`,
      esploso: [0, -0.6, 0],
      montaggio: 'Sotto la tavola sinistra, a filo del giunto. Il disegno lo mostra solo di fronte: qui è lungo quanto la larghezza delle tavole.',
    },
    ala('cerniera-sx', xGiunto - CERNIERA.ala, 1, {
      dettagli: ['Sopra le due tavole, a cavallo del giunto e in mezzeria, col perno in alto. Non è quotata: misure lette dal disegno.'],
    }),
    ala('cerniera-dx', xGiunto, -1, { nome: '', nascosto: true }),
    {
      ...tondo({ id: 'cerniera-perno', nome: '', d: CERNIERA.perno, lunghezza: CERNIERA.lunghezza, centro: [xGiunto, ySopra + CERNIERA.spessore + CERNIERA.perno / 2, zCerniera], materiale: 'acciaio' }),
      ferramenta: true,
      nascosto: true,
      esploso: [0, 0.8, 0],
    },
  ];

  const quote = [
    // Fori, sulla faccia superiore.
    quota('tavola-sx', [0, ySopra, 0], [FORO.dallaTesta, ySopra, mezzo], DIETRO, 18, { staccoTesto: 9 }),
    quota('tavola-sx', [FORO.dallaTesta, ySopra, mezzo - FORO.d / 2], [FORO.dallaTesta, ySopra, mezzo + FORO.d / 2], SINISTRA, FORO.dallaTesta + 22, { prefisso: 'Ø' }),
    quota('tavola-dx', [xFine - FORO.dallaTesta, ySopra, mezzo], [xFine, ySopra, 0], DIETRO, 18, { staccoTesto: 9 }),

    // Larghezza e spessori, a destra.
    quota('tavola-dx', [xFine, ySopra, 0], [xFine, ySopra, zFronte], DESTRA, 25, { alt: { dir: SOPRA, dist: 30 } }),
    quota('tavola-dx', [xFine, ySotto, zFronte], [xFine, ySopra, zFronte], DESTRA, 25, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocchetto', [xGiunto, 0, zFronte], [xFine, ySotto, zFronte], DESTRA, 25, { alt: { a: [xGiunto, 0, zFronte], b: [xGiunto, ySotto, zFronte], dir: DAVANTI, dist: 20 } }),

    // Lunghezze, sotto.
    quota('blocchetto', [xGiunto - BLOCCHETTO.l, 0, zFronte], [xGiunto, 0, zFronte], SOTTO, 18, { staccoTesto: 9 }),
    quota('tavola-sx', [0, ySotto, zFronte], [xGiunto, ySotto, zFronte], SOTTO, ySotto + 40, { alt: { dir: DAVANTI, dist: 25 } }),
    quota('tavola-dx', [xGiunto, ySotto, zFronte], [xFine, ySotto, zFronte], SOTTO, ySotto + 40, { alt: { dir: DAVANTI, dist: 25 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Sul foglio le tavole sono disegnate accanto a una piccola staffa a U, che ha una pagina a parte con la stessa sigla.',
    'Il foro di sinistra ha la scritta M8 e, accanto, un contorno ovale che il disegno non spiega: qui c\'è solo il foro passante Ø15.',
    `Il cerchio Ø15 della tavola destra è solo contornato: qui è reso come foro cieco profondo ${CIECO} mm, ma il disegno non dice che cosa sia.`,
    `Non sono quotate, e sono quindi stimate dal disegno: la lunghezza del blocchetto (qui ${TAVOLA.p} mm, quanto la larghezza delle tavole) e la cerniera (circa ${CERNIERA.ala * 2} × ${CERNIERA.lunghezza} mm, in mezzeria).`,
  ];

  return { pezzi, quote, note };
}
