// Battuta a 45° — base 200 × 100 con un bordo smussato, piastra 260 × 60 inclinata a 45° con
// due asole e tre nervature triangolari (vista dall'alto, frontale e laterale).
//
// Il bordo smussato della base è davanti (z = 100); la piastra sale verso dietro.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'battuta-45';
export const foglio = '78-82_2';
export const nome = 'Battuta a 45°';
export const descrizione = 'Piastra 260 × 60 × 10 inclinata a 45° con due asole da 9, su una base 200 × 100 × 10 con foro M10 e tre nervature da 15.';

export const opzioni = [];

const R2 = Math.SQRT1_2;
const ASOLA = 9;
const NERVATURA = 15;
const D = { l: 260, lungo: 60, s: 10, base: 100 };

export function costruisci() {
  const xNervature = [30, D.l / 2 - NERVATURA / 2, D.l - 30 - NERVATURA];
  const zFronte = D.base;
  // Sezione vista di lato: u dal davanti, y in alto.
  const piede = [D.s, D.s]; // dove la faccia esterna della piastra tocca il piano della base
  const cima = [piede[0] + D.lungo * R2, piede[1] + D.lungo * R2]; // spigolo alto della faccia esterna
  const cimaInterna = [cima[0] + D.s * R2, cima[1] - D.s * R2];
  const piedeInterno = [piede[0] + D.s * Math.SQRT2, piede[1]];
  const versoZ = (dalDavanti) => zFronte - dalDavanti;

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Base', l: 200, h: D.base - D.s, s: D.s, piano: 'sopra', a: [30, 0, 0] }),
      misure: `200 × ${D.base} × ${D.s} mm`,
      tinta: 0,
      esploso: [0, -0.6, 0],
      fori: [{ x: 100, y: D.base - D.s - 15, d: 8.5, testo: 'Foro filettato M10 in mezzeria, a 15 mm dal bordo dietro (qui col diametro di preforo, 8,5 mm).' }],
      dettagli: ['Il bordo davanti è smussato a 45°, in linea con la faccia della piastra inclinata.'],
    },
    {
      // Lo smusso della base è un pezzo a sé solo per poterlo disegnare: fa parte della base.
      ...tavola({ id: 'smusso', nome: '', l: D.s, h: D.s, s: 200, piano: 'lato', a: [30, 0, D.base - D.s] }),
      contorno: [[0, 0], [D.s, 0], [D.s, D.s]],
      tinta: 0,
      bordoPieno: true,
      esploso: [0, -0.6, 0],
      nascosto: true,
    },
    ...xNervature.map((x, i) => ({
      ...tavola({ id: `nervatura-${i + 1}`, nome: 'Nervature (3)', l: D.base, h: cimaInterna[1], s: NERVATURA, piano: 'lato', a: [x, 0, 0] }),
      contorno: [piedeInterno, [cimaInterna[0], piedeInterno[1]], cimaInterna],
      misure: `triangolo 35 × 35, spessore ${NERVATURA} mm`,
      montaggio: 'Sulla base, dietro la piastra inclinata: due a filo con i lati della base, una al centro.',
      nascosto: i > 0,
    })),
    {
      ...tavola({ id: 'piastra', nome: 'Piastra inclinata', l: D.l, h: D.lungo, s: D.s }),
      // La faccia interna parte sotto il piano della base: la parte nascosta va tagliata a filo.
      rot: [-45, 0, 0],
      pos: [0, piede[1] - D.s * R2, versoZ(piede[0]) - D.s * R2],
      esploso: [0, 0.4, 0.4],
      asole: [15, D.l - 15].map((x) => ({ da: [x, 15], a: [x, D.lungo - 15], larghezza: ASOLA })),
      dettagli: [
        'Due asole larghe 9 mm, a 15 mm dalle estremità, lunghe circa 30 mm tra i centri (lunghezza stimata).',
        'Appoggia sulla base inclinata di 45°: il bordo basso va tagliato a 45° per sedersi in piano.',
      ],
    },
  ];

  const cimaY = cima[1];
  const cimaZ = versoZ(cima[0]);
  const zNervatura = versoZ(cimaInterna[0]);
  const xBase = D.l - 30; // bordo destro della base

  const quote = [
    // Vista da davanti.
    quota('piastra', [0, 0, zFronte], [D.l, 0, zFronte], SOTTO, 60, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('piastra', [0, 0, zFronte], [30, 0, zFronte], SOTTO, 35),
    quota('base', [30, 0, zFronte], [xBase, 0, zFronte], SOTTO, 35),
    quota('piastra', [xBase, 0, zFronte], [D.l, 0, zFronte], SOTTO, 35),
    ...xNervature.map((x, i) => quota(`nervatura-${i + 1}`, [x, 0, zFronte], [x + NERVATURA, 0, zFronte], SOTTO, 10, { staccoTesto: 9 })),

    // Asole, sul bordo alto della piastra.
    quota('piastra', [0, cimaY, cimaZ], [15, cimaY, cimaZ], SOPRA, 20, { staccoTesto: 9 }),
    quota('piastra', [D.l - 15, cimaY, cimaZ], [D.l, cimaY, cimaZ], SOPRA, 20, { staccoTesto: 9 }),
    quota('piastra', [15 - ASOLA / 2, cimaY, cimaZ], [15 + ASOLA / 2, cimaY, cimaZ], SOPRA, 42, { staccoTesto: 9 }),
    quota('piastra', [D.l - 15 - ASOLA / 2, cimaY, cimaZ], [D.l - 15 + ASOLA / 2, cimaY, cimaZ], SOPRA, 42, { staccoTesto: 9 }),

    // Di lato.
    quota('piastra', [D.l, piede[1], versoZ(piede[0])], [D.l, cimaY, cimaZ], [0, R2, R2], 20),
    quota('piastra', [D.l, cimaY, cimaZ], [D.l, cimaInterna[1], zNervatura], [0, R2, -R2], 15, { staccoTesto: 9 }),
    quota('base', [xBase, 0, zNervatura], [xBase, D.s, zNervatura], DESTRA, 50, { spostaTesto: -9 }),
    quota('nervatura-3', [xBase, D.s, zNervatura], [xBase, cimaInterna[1], zNervatura], DESTRA, 50, { testo: '35' }),
    quota('base', [xBase, 0, zFronte], [xBase, 0, 0], DESTRA, 75, { alt: { dir: SOTTO, dist: 20 } }),
    quota('base', [D.l / 2, D.s, 15], [30, D.s, 0], SINISTRA, 20, { staccoTesto: 9 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'La piastra è lunga 60 mm misurati sulla faccia esterna, dal piano della base alla cima; la base è smussata davanti in linea con quella faccia.',
    'Le nervature sono quotate 35 nel disegno; dalle altre quote (60 mm a 45°, spessore 10) risultano 35,4 mm.',
    'La lunghezza delle asole non è quotata: è presa uguale a quella della battuta a squadra (30 mm tra i centri).',
    'Nel disegno è sullo stesso foglio della battuta a squadra, del listello forato e della sagoma a punta: qui ognuno ha la sua pagina.',
  ];

  return { pezzi, quote, note };
}
