// Dima a T — dal disegno campione (vista frontale + vista laterale, misure in mm).
//
// Assi dell'assieme: x verso destra, y verso l'alto, z verso chi guarda.
// La base occupa z da 0 a 9, il montante le sta davanti (z da 9 a 18).

export const id = 'dima-t';
export const nome = 'Dima a T';
export const descrizione = 'Base 200 × 70 con montante 70 × 200, due fori Ø30 e Ø20. Multistrato da 9 mm.';

export const opzioni = [
  { id: 'asola', etichetta: 'Asola sul foro Ø20', predefinito: true },
];

const SPESSORE = 9;
const BASE = { l: 200, h: 70 };
const MONTANTE = { l: 70, h: 200, x: 50 };
const BORDO_FORI = 8; // dal filo superiore della base al bordo superiore dei fori
const FORO_GRANDE = { d: 30, x: MONTANTE.x + MONTANTE.l / 2 }; // centrato sul montante
const FORO_PICCOLO = { d: 20, x: MONTANTE.x + MONTANTE.l + 45 }; // 45 dal bordo destro del montante
const LARGHEZZA_ASOLA = 6; // non quotata nel disegno: stimata dall'immagine

const yCentro = (foro) => BASE.h - BORDO_FORI - foro.d / 2;

export function costruisci(opz = {}) {
  const conAsola = opz.asola ?? true;
  const yGrande = yCentro(FORO_GRANDE); // 47
  const yPiccolo = yCentro(FORO_PICCOLO); // 52
  const zBase = SPESSORE; // faccia anteriore della base
  const zMontante = SPESSORE * 2; // faccia anteriore del montante
  const xDestraMontante = MONTANTE.x + MONTANTE.l;

  const pezzi = [
    {
      id: 'base',
      nome: 'Base',
      l: BASE.l,
      h: BASE.h,
      s: SPESSORE,
      pos: [0, 0, 0],
      esploso: [0, 0, -0.5],
      fori: [
        { x: FORO_GRANDE.x, y: yGrande, d: FORO_GRANDE.d },
        {
          x: FORO_PICCOLO.x,
          y: yPiccolo,
          d: FORO_PICCOLO.d,
          ...(conAsola ? { asola: { larghezza: LARGHEZZA_ASOLA, stimata: true } } : {}),
        },
      ],
      montaggio: 'Sta dietro al montante.',
    },
    {
      id: 'montante',
      nome: 'Montante',
      l: MONTANTE.l,
      h: MONTANTE.h,
      s: SPESSORE,
      pos: [MONTANTE.x, 0, SPESSORE],
      esploso: [0, 0, 0.5],
      fori: [{ x: FORO_GRANDE.x - MONTANTE.x, y: yGrande, d: FORO_GRANDE.d }],
      montaggio: `Si incolla davanti alla base, a ${MONTANTE.x} mm dal suo bordo sinistro e a filo in basso.`,
    },
  ];

  const SOTTO = [0, -1, 0];
  const SOPRA = [0, 1, 0];
  const DESTRA = [1, 0, 0];
  const SINISTRA = [-1, 0, 0];
  const DAVANTI = [0, 0, 1];
  const DIETRO = [0, 0, -1];

  // `alt` è lo scostamento da usare quando quello principale è di taglio rispetto a chi guarda
  // (vista da sopra per le larghezze, vista di lato per le altezze).
  const larghezza = (x1, x2, dist) => ({
    a: [x1, 0, zBase],
    b: [x2, 0, zBase],
    dir: SOTTO,
    dist,
    alt: { dir: DAVANTI, dist: dist - 11 },
    pezzo: 'base',
  });

  const quote = [
    // Fila sotto il pezzo: diametri, poi i tre tratti, poi il totale.
    { a: [FORO_GRANDE.x - 15, yGrande, zBase], b: [FORO_GRANDE.x + 15, yGrande, zBase], dir: SOTTO, dist: yGrande + 20, prefisso: 'Ø', pezzo: 'base' },
    { a: [FORO_PICCOLO.x - 10, yPiccolo, zBase], b: [FORO_PICCOLO.x + 10, yPiccolo, zBase], dir: SOTTO, dist: yPiccolo + 20, prefisso: 'Ø', pezzo: 'base' },
    larghezza(0, MONTANTE.x, 40),
    larghezza(MONTANTE.x, xDestraMontante, 40),
    larghezza(xDestraMontante, BASE.l, 40),
    larghezza(0, BASE.l, 60),

    // Dal bordo destro del montante al centro del foro Ø20.
    { a: [xDestraMontante, BASE.h, zBase], b: [FORO_PICCOLO.x, yPiccolo, zBase], dir: SOPRA, dist: 38, pezzo: 'base' },

    // Dal filo superiore della base al bordo superiore dei fori.
    { a: [0, BASE.h, zBase], b: [FORO_PICCOLO.x, BASE.h - BORDO_FORI, zBase], dir: SINISTRA, dist: 25, spostaTesto: -12, pezzo: 'base' },

    // Altezze, a destra.
    { a: [BASE.l, 0, zBase], b: [BASE.l, BASE.h, zBase], dir: DESTRA, dist: 25, alt: { dir: DIETRO, dist: zBase + 20 }, pezzo: 'base' },
    { a: [xDestraMontante, MONTANTE.h, zMontante], b: [xDestraMontante, BASE.h, zMontante], dir: DESTRA, dist: BASE.l - xDestraMontante + 25, alt: { dir: DIETRO, dist: zMontante + 20 }, pezzo: 'montante' },
    { a: [xDestraMontante, MONTANTE.h, zMontante], b: [xDestraMontante, 0, zMontante], dir: DESTRA, dist: BASE.l - xDestraMontante + 50, alt: { dir: DIETRO, dist: zMontante + 40 }, pezzo: 'montante' },

    // Spessori: sugli angoli a sinistra, dove non si confondono con le altre quote.
    // Nella vista di lato passano sotto i pezzi, come nel disegno.
    { a: [0, 0, 0], b: [0, 0, zBase], dir: SINISTRA, dist: 15, staccoTesto: 8, alt: { dir: SOTTO, dist: 14 }, pezzo: 'base' },
    {
      a: [MONTANTE.x, MONTANTE.h, zBase],
      b: [MONTANTE.x, MONTANTE.h, zMontante],
      dir: SINISTRA,
      dist: 15,
      staccoTesto: 8,
      alt: { a: [MONTANTE.x, 0, zBase], b: [MONTANTE.x, 0, zMontante], dir: SOTTO, dist: 14 },
      pezzo: 'montante',
    },
  ];

  if (conAsola) {
    quote.push({
      a: [FORO_PICCOLO.x - LARGHEZZA_ASOLA / 2, BASE.h, zBase],
      b: [FORO_PICCOLO.x + LARGHEZZA_ASOLA / 2, BASE.h, zBase],
      dir: SOPRA,
      dist: 14,
      spostaTesto: 14,
      testo: `≈${LARGHEZZA_ASOLA}`,
      stimata: true,
      pezzo: 'base',
    });
  }

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    ...(conAsola
      ? [`La larghezza dell'asola non è quotata nel disegno: i ${LARGHEZZA_ASOLA} mm sono stimati dall'immagine (in arancione sul modello).`]
      : ['Il disegno originale mostra un\'asola sopra il foro Ø20: qui è nascosta.']),
    'Il disegno non dice quale pezzo sta davanti: qui il montante è davanti alla base. Se fosse il contrario la dima sarebbe la stessa, specchiata, con le stesse misure.',
  ];

  return { pezzi, quote, note };
}
