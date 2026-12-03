// Guida da 700 con due profili a L in alluminio (vista frontale + vista da destra).
//
// Da davanti a dietro: blocchetti di legno (z 33–60) stretti tra le ali orizzontali dei profili,
// ali verticali dei profili (z 30–33), gamba (z 0–30).
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'guida-700';
export const foglio = '76';
export const nome = 'Guida da 700 con profili a L';
export const descrizione = 'Due profili a L in alluminio 30 × 30 × 3 lunghi 700, tenuti da due blocchetti di legno 70 × 90, con una gamba 45 × 240 × 30.';

export const opzioni = [];

const L = 700;
const ALA = 30; // lato del profilo a L
const SPESSORE_PROFILO = 3;
const BLOCCO = { l: 70, h: 90 };
const GAMBA = { l: 45, h: 240, s: 30 };

export function costruisci() {
  const alto = GAMBA.h; // 240: la gamba e la guida sono a filo in alto
  const basso = alto - BLOCCO.h - SPESSORE_PROFILO * 2; // 144
  const zGamba = GAMBA.s; // 30
  const zFronte = zGamba + ALA; // 60
  const spessoreBlocco = ALA - SPESSORE_PROFILO; // 27: lo spazio che resta davanti all'ala verticale

  // Sezione del profilo vista da destra: x dal davanti verso dietro, y verso l'alto.
  const sezioneAlta = [[0, ALA - 3], [ALA - 3, ALA - 3], [ALA - 3, 0], [ALA, 0], [ALA, ALA], [0, ALA]];
  const sezioneBassa = [[0, 0], [ALA, 0], [ALA, ALA], [ALA - 3, ALA], [ALA - 3, 3], [0, 3]];
  const profilo = (idPezzo, nomePezzo, y, contorno) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: ALA, h: ALA, s: L, piano: 'lato', a: [0, y, zGamba], materiale: 'alluminio' }),
    contorno,
    ferramenta: true,
    misure: `L ${ALA} × ${ALA} × ${SPESSORE_PROFILO}, lungo ${L} mm`,
  });

  const blocco = (idPezzo, nomePezzo, x) => ({
    ...tavola({ id: idPezzo, nome: nomePezzo, l: BLOCCO.l, h: BLOCCO.h, s: spessoreBlocco, a: [x, basso + SPESSORE_PROFILO, zGamba + SPESSORE_PROFILO], materiale: 'legno' }),
    esploso: [0, 0, 1],
    montaggio: 'Tra le ali orizzontali dei due profili, a filo con l\'estremità.',
  });

  const pezzi = [
    {
      ...tavola({ id: 'gamba', nome: 'Gamba', l: GAMBA.l, h: GAMBA.h, s: GAMBA.s, a: [L - GAMBA.l, 0, 0], materiale: 'legno' }),
      esploso: [0, 0, -1],
      montaggio: 'Dietro la guida, a filo in alto e con l\'estremità destra.',
    },
    profilo('profilo-alto', 'Profilo a L superiore', alto - ALA, sezioneAlta),
    profilo('profilo-basso', 'Profilo a L inferiore', basso, sezioneBassa),
    blocco('blocco-sx', 'Blocchetto sinistro', 0),
    blocco('blocco-dx', 'Blocchetto destro', L - BLOCCO.l),
  ];

  const quote = [
    quota('profilo-alto', [0, alto, zFronte], [L, alto, zFronte], SOPRA, 55, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('blocco-sx', [0, alto, zFronte], [BLOCCO.l, alto, zFronte], SOPRA, 25, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocco-dx', [L - BLOCCO.l, alto, zFronte], [L, alto, zFronte], SOPRA, 25, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('gamba', [L - GAMBA.l, 0, zGamba], [L, 0, zGamba], SOTTO, 25),

    // A sinistra: spessore dell'alluminio e altezza dei blocchetti.
    quota('profilo-alto', [0, alto, zFronte], [0, alto - 3, zFronte], SINISTRA, 25, { spostaTesto: -10 }),
    quota('blocco-sx', [0, alto - 3, zFronte], [0, basso + 3, zFronte], SINISTRA, 25),
    quota('profilo-basso', [0, basso + 3, zFronte], [0, basso, zFronte], SINISTRA, 25, { spostaTesto: 10 }),

    // A destra: ali verticali dei profili e altezza della gamba.
    quota('profilo-alto', [L, alto, zGamba + 3], [L, alto - ALA, zGamba + 3], DESTRA, 25),
    quota('profilo-basso', [L, basso + ALA, zGamba + 3], [L, basso, zGamba + 3], DESTRA, 25),
    quota('gamba', [L, alto, zGamba], [L, 0, zGamba], DESTRA, 55),

    // Profondità.
    quota('gamba', [L, 0, 0], [L, 0, zGamba], SOTTO, 14, { staccoTesto: 8, alt: { dir: DESTRA, dist: 14 } }),
    quota('profilo-basso', [L, basso, zGamba], [L, basso, zFronte], SOTTO, 14, { staccoTesto: 8, alt: { dir: DESTRA, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Lo spessore dei blocchetti (${spessoreBlocco} mm) è ricavato: 30 mm di profondità meno i 3 dell'ala verticale del profilo.`,
    'I profili sono disegnati come L 30 × 30 × 3: il disegno quota l\'ala verticale (30) e lo spessore (3); l\'ala orizzontale copre i 30 mm di profondità.',
    'Nella vista laterale del disegno si vedono due viti a testa tonda che fissano la gamba: qui non sono disegnate.',
  ];

  return { pezzi, quote, note };
}
