// Foglio 92 — uno spezzone di profilo a L di metallo grigio, lungo 90 e spesso 3,5, disegnato in
// assonometria, dall'alto e di fronte. Vicino a una testa un'asola larga 9, a spigoli vivi, gira
// attorno allo spigolo: entra per 38 mm in ciascuna delle due ali. Verso l'altra testa, sull'ala
// verticale, un foro Ø10.
//
// Il profilo è posato come nelle viste del foglio: lungo lungo x, l'ala verticale davanti (z da
// 46,5 a 50) e quella orizzontale in alto, che da lei va verso dietro. «Fronte» è la vista in
// basso del foglio, «Sopra» quella in alto.
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'profilo-l-90-asola-spigolo';
export const foglio = '92';
export const nome = 'Profilo a L lungo 90 con asola sullo spigolo';
export const descrizione = 'Spezzone di profilo a L di metallo, lungo 90, ala 50 e spessore 3,5: un\'asola larga 9 a cavallo dello spigolo, lunga 38 su ciascuna ala, e un foro Ø10 sull\'ala verticale.';

export const opzioni = [];

const PROFILO = { l: 90, alta: 50, profonda: 50, s: 3.5 }; // `profonda` (l'ala orizzontale) non è quotata
const ASOLA = { larghezza: 9, dallaTesta: 13, lunghezza: 38 }; // lunghezza dallo spigolo esterno, su ciascuna ala
const FORO = { d: 10, dallaTesta: 20, dalBasso: 26 };

const virgola = (n) => String(n).replace('.', ',');

export function costruisci() {
  const zFronte = PROFILO.profonda; // 50
  const yAla = PROFILO.alta - PROFILO.s; // 46,5: sotto l'ala orizzontale
  const xAsola = [ASOLA.dallaTesta, ASOLA.dallaTesta + ASOLA.larghezza]; // 13 e 22
  const xForo = PROFILO.l - FORO.dallaTesta; // 70
  const yFondo = PROFILO.alta - ASOLA.lunghezza; // 12: dove finisce l'asola sull'ala verticale
  const zFondo = zFronte - ASOLA.lunghezza; // 12: dove finisce sull'ala orizzontale
  const finestra = (da, a) => [[xAsola[0], da], [xAsola[1], da], [xAsola[1], a], [xAsola[0], a]];

  const pezzi = [
    {
      // Vista dall'alto (il davanti in basso): l'asola parte dal bordo davanti.
      ...tavola({ id: 'profilo', nome: 'Profilo a L con asola', l: PROFILO.l, h: PROFILO.profonda, s: PROFILO.s, piano: 'sopra', a: [0, yAla, 0], materiale: 'alluminio', tinta: 0 }),
      tagli: [finestra(-1, ASOLA.lunghezza)],
      misure: `${PROFILO.alta} × ${PROFILO.profonda} × ${virgola(PROFILO.s)} mm, lungo ${PROFILO.l} mm`,
      dettagli: [
        `Un'asola larga ${ASOLA.larghezza} mm, a spigoli vivi, a ${ASOLA.dallaTesta} mm da una testa: taglia lo spigolo ed entra per ${ASOLA.lunghezza} mm in ciascuna ala, misurati dallo spigolo esterno.`,
        `Sull'ala verticale un foro Ø${FORO.d} a ${FORO.dallaTesta} mm dall'altra testa e a ${FORO.dalBasso} mm dal bordo libero.`,
      ],
    },
    {
      ...tavola({ id: 'profilo-ala', nome: '', l: PROFILO.l, h: yAla, s: PROFILO.s, a: [0, 0, zFronte - PROFILO.s], materiale: 'alluminio', tinta: 0 }),
      tagli: [finestra(yFondo, yAla + 1)],
      fori: [{ x: xForo, y: FORO.dalBasso, d: FORO.d, muto: true }],
      nascosto: true,
    },
  ];

  const quote = [
    // Di fronte, in alto: l'asola dalla testa, la sua larghezza, il diametro del foro.
    quota('profilo-ala', [0, PROFILO.alta, zFronte], [xAsola[0], PROFILO.alta, zFronte], SOPRA, 15),
    quota('profilo-ala', [xAsola[0], PROFILO.alta, zFronte], [xAsola[1], PROFILO.alta, zFronte], SOPRA, 15),
    quota('profilo-ala', [xForo - FORO.d / 2, FORO.dalBasso, zFronte], [xForo + FORO.d / 2, FORO.dalBasso, zFronte], SOPRA, PROFILO.alta - FORO.dalBasso + 15, { prefisso: 'Ø' }),
    // Di fronte, a sinistra: quanto scende l'asola sull'ala verticale.
    quota('profilo-ala', [xAsola[0], PROFILO.alta, zFronte], [xAsola[0], yFondo, zFronte], SINISTRA, xAsola[0] + 15),
    // Di fronte, a destra e sotto: il foro, l'altezza dell'ala, la lunghezza.
    quota('profilo-ala', [PROFILO.l, 0, zFronte], [xForo, FORO.dalBasso, zFronte], DESTRA, 15),
    quota('profilo-ala', [PROFILO.l, 0, zFronte], [PROFILO.l, PROFILO.alta, zFronte], DESTRA, 38),
    quota('profilo-ala', [xForo, FORO.dalBasso, zFronte], [PROFILO.l, 0, zFronte], SOTTO, 15),
    quota('profilo', [0, 0, zFronte], [PROFILO.l, 0, zFronte], SOTTO, 38, { alt: { dir: DAVANTI, dist: 20 } }),
    // Dall'alto: quanto entra l'asola nell'ala orizzontale, e la profondità dell'ala (non quotata).
    quota('profilo', [xAsola[0], PROFILO.alta, zFondo], [xAsola[0], PROFILO.alta, zFronte], SINISTRA, xAsola[0] + 15),
    quota('profilo', [PROFILO.l, PROFILO.alta, 0], [PROFILO.l, PROFILO.alta, zFronte], DESTRA, 15, { stimata: true, alt: { dir: SOPRA, dist: 15 } }),
    // Di testa: lo spessore.
    quota('profilo-ala', [PROFILO.l, 0, zFronte - PROFILO.s], [PROFILO.l, 0, zFronte], SOTTO, 15, { staccoTesto: 9 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il grigio del disegno indica metallo: qui è reso come alluminio. Il foglio non dice a che cosa serve il pezzo.',
    `Il foglio quota ${PROFILO.alta} solo l'ala verticale; l'ala orizzontale è disegnata uguale (circa ${PROFILO.profonda} mm, misura stimata dal disegno). Lo spessore ${virgola(PROFILO.s)} è quotato nell'assonometria su un'ala sola: qui vale per tutte e due.`,
    `Le due quote ${ASOLA.lunghezza} sono la lunghezza dell'asola sulle due ali, ciascuna misurata dallo spigolo esterno del profilo: tolto lo spessore, l'asola entra per ${virgola(ASOLA.lunghezza - PROFILO.s)} mm in ogni ala.`,
    `La quota ${FORO.d}, scritta sopra due richiami che scendono ai fianchi del cerchio, è il diametro del foro.`,
    'Il raccordo tondo all\'interno del profilo, se c\'è, non è disegnato e non è modellato.',
  ];

  return { pezzi, quote, note };
}
