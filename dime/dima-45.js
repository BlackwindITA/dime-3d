// Dima a 45° — base orizzontale con braccio inclinato dietro (vista frontale + vista da sotto).
//
// La base sta davanti (z da 9 a 18), il braccio dietro (z da 0 a 9).
import { DAVANTI, DESTRA, SINISTRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'dima-45';
export const foglio = '68';
export const nome = 'Dima a 45°';
export const descrizione = 'Base 360 × 70 con braccio 250 × 70 inclinato a 45°, fori Ø30 e Ø20. Multistrato da 9 mm.';

export const opzioni = [{ id: 'asola', etichetta: 'Asola sul foro Ø20', predefinito: true }];

const S = 9;
const BASE = { l: 360, h: 70 };
const BRACCIO = { l: 250, h: 70 };
const R2 = Math.SQRT1_2;
const LARGHEZZA_ASOLA = 6; // non quotata: stimata dall'immagine
const DALLA_PUNTA = 42; // dal centro del foro Ø20 all'estremità alta del braccio: stimato

// Il braccio ha uno spigolo sull'angolo in basso a destra della base e sale verso sinistra.
// Nel suo sistema: x lungo il braccio (0 sull'angolo della base), y verso il bordo lungo inferiore.
const ORIGINE = [BASE.l, 0];
const lungo = [-R2, R2];
const traverso = [-R2, -R2];
const nelMondo = (x, y) => [ORIGINE[0] + lungo[0] * x + traverso[0] * y, ORIGINE[1] + lungo[1] * x + traverso[1] * y];
const nelBraccio = ([x, y]) => {
  const d = [x - ORIGINE[0], y - ORIGINE[1]];
  return [d[0] * lungo[0] + d[1] * lungo[1], d[0] * traverso[0] + d[1] * traverso[1]];
};

export function costruisci(opz = {}) {
  const conAsola = opz.asola ?? true;
  const zBase = S * 2;
  const zBraccio = S;

  // Foro Ø30: al centro dell'altezza della base, a 115 dal bordo destro. Passa anche nel braccio.
  const foroGrande = [BASE.l - 115, BASE.h / 2];
  // Foro Ø20: a 70 mm dal bordo lungo superiore misurati in orizzontale (cioè 70·sen45° in squadra).
  const foroPiccoloLocale = [BRACCIO.l - DALLA_PUNTA, 70 * R2];
  const foroPiccolo = nelMondo(...foroPiccoloLocale);
  const [gx, gy] = nelBraccio(foroGrande);

  const pezzi = [
    {
      ...tavola({ id: 'braccio', nome: 'Braccio', l: BRACCIO.l, h: BRACCIO.h, s: S }),
      rot: [0, 0, 135],
      pos: [...ORIGINE, 0],
      esploso: [0, 0, -0.5],
      fori: [
        {
          x: foroPiccoloLocale[0],
          y: foroPiccoloLocale[1],
          d: 20,
          testo: `Foro Ø20: a 49,5 mm dal bordo lungo superiore (70 mm misurati in orizzontale) e a circa ${DALLA_PUNTA} mm dall'estremità alta (stimato).`,
          ...(conAsola
            ? {
                asola: {
                  larghezza: LARGHEZZA_ASOLA,
                  verso: [R2, R2], // orizzontale nell'assieme, verso sinistra
                  testo: `Asola orizzontale larga circa ${LARGHEZZA_ASOLA} mm dal foro Ø20 al bordo (misura stimata).`,
                },
              }
            : {}),
        },
        { x: gx, y: gy, d: 30, testo: 'Foro Ø30 in comune con la base: conviene farlo a pezzi montati. Sul braccio esce di poco dal bordo.' },
      ],
      montaggio: 'Sta dietro alla base, a 45°, con uno spigolo sull\'angolo in basso a destra della base.',
    },
    {
      ...tavola({ id: 'base', nome: 'Base', l: BASE.l, h: BASE.h, s: S, a: [0, 0, S] }),
      esploso: [0, 0, 0.5],
      fori: [{ x: foroGrande[0], y: foroGrande[1], d: 30 }],
      montaggio: 'Sta davanti al braccio.',
    },
  ];

  const alto = nelMondo(BRACCIO.l, 0); // estremità alta, sul bordo lungo superiore
  const altoSinistra = nelMondo(BRACCIO.l, BRACCIO.h);
  const sulBordo = [foroPiccolo[0] + 70, foroPiccolo[1]];

  const quote = [
    quota('base', [0, 0, zBase], [BASE.l, 0, zBase], SOTTO, 80, { alt: { dir: DAVANTI, dist: 40 } }),
    quota('base', [...foroGrande, zBase], [BASE.l, 0, zBase], SOTTO, 58, {
      alt: { a: [foroGrande[0], 0, zBase], dir: DAVANTI, dist: 20 },
    }),
    quota('base', [0, 0, zBase], [0, BASE.h, zBase], SINISTRA, 25),
    quota('base', [foroGrande[0], foroGrande[1] - 15, zBase], [foroGrande[0], foroGrande[1] + 15, zBase], SINISTRA, 90, { prefisso: 'Ø' }),

    quota('braccio', [...ORIGINE, zBraccio], [...alto, zBraccio], [R2, R2, 0], 45),
    quota('braccio', [...alto, zBraccio], [...altoSinistra, zBraccio], [-R2, R2, 0], 30),
    quota('braccio', [foroPiccolo[0], foroPiccolo[1] - 10, zBraccio], [foroPiccolo[0], foroPiccolo[1] + 10, zBraccio], SINISTRA, 85, { prefisso: 'Ø' }),
    quota('braccio', [...foroPiccolo, zBraccio], [...sulBordo, zBraccio], SOTTO, 22),
    quota('braccio', [...foroPiccolo, zBraccio], [...alto, zBraccio], [R2, R2, 0], 16, {
      testo: `≈${DALLA_PUNTA}`,
      stimata: true,
    }),

    // Spessori: all'estremità destra, come nella vista da sotto del disegno.
    quota('base', [BASE.l, 0, zBraccio], [BASE.l, 0, zBase], DESTRA, 20, { staccoTesto: 8, alt: { dir: SOTTO, dist: 14 } }),
    quota('braccio', [BASE.l, 0, 0], [BASE.l, 0, zBraccio], DESTRA, 20, { staccoTesto: 8, alt: { dir: SOTTO, dist: 14 } }),
  ];

  if (conAsola) {
    // Dove l'asola esce dal bordo lungo inferiore del braccio.
    const uscita = foroPiccolo[0] - (70 * Math.SQRT2 - 70);
    quote.push(
      quota('braccio', [uscita, foroPiccolo[1] - LARGHEZZA_ASOLA / 2, zBraccio], [uscita, foroPiccolo[1] + LARGHEZZA_ASOLA / 2, zBraccio], SINISTRA, 18, {
        testo: `≈${LARGHEZZA_ASOLA}`,
        stimata: true,
        staccoTesto: 9,
      }),
    );
  }

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `La posizione del foro Ø20 lungo il braccio non è quotata: i ${DALLA_PUNTA} mm dall'estremità alta sono stimati dall'immagine (in arancione). È quotata solo la distanza orizzontale di 70 mm dal bordo.`,
    ...(conAsola ? [`Anche la larghezza dell'asola (${LARGHEZZA_ASOLA} mm) è stimata.`] : ['Il disegno originale mostra un\'asola dal foro Ø20 al bordo: qui è nascosta.']),
    'Il foro Ø30 è al centro dell\'altezza della base e attraversa anche il braccio.',
  ];

  return { pezzi, quote, note };
}
