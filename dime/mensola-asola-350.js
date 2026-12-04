// Foglio 15-23_5, oggetto al centro — mensola a squadra: piano 350 × 70 × 20 con un'asola da 8
// lunga 220, su un montante 70 × 200 × 20 con due fori Ø12, irrigidita da una nervatura
// triangolare 330 × 200 spessa 20 (vista dall'alto, frontale e da destra).
//
// Il piano è in alto, lungo x; il montante è a sinistra, in piedi; il davanti è a z = 70.
// La nervatura è a filo davanti (z da 50 a 70) e lascia libera l'asola, che è in mezzeria.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'mensola-asola-350';
export const foglio = '15-23_5';
export const nome = 'Mensola 350 × 220 con asola';
export const descrizione = 'Piano 350 × 70 × 20 con asola da 8 lunga 220 su un montante alto 200 con due fori Ø12, e nervatura triangolare 330 × 200 spessa 20.';

export const opzioni = [];

const S = 20; // spessore di piano, montante e nervatura
const L = 350;
const P = 70;
const H = 220;
const ASOLA = { larghezza: 8, da: 90, lunghezza: 220 }; // tra i centri delle estremità tonde
const FORI = { d: 12, dallAlto: [50, 140] };

export function costruisci() {
  const zFronte = P;
  const mezzo = P / 2; // 35
  const yPiano = H - S; // 200
  const zNervatura = P - S; // 50
  const xAsola = [ASOLA.da, ASOLA.da + ASOLA.lunghezza]; // 90 e 310
  const yFori = FORI.dallAlto.map((d) => H - d); // 170 e 80

  const pezzi = [
    {
      ...tavola({ id: 'piano', nome: 'Piano con asola', l: L, h: P, s: S, piano: 'sopra', a: [0, yPiano, 0] }),
      misure: `${L} × ${P} × ${S} mm`,
      esploso: [0, 0.6, 0],
      asole: [{ da: [xAsola[0], mezzo], a: [xAsola[1], mezzo], larghezza: ASOLA.larghezza }],
      dettagli: [`Asola passante larga ${ASOLA.larghezza} mm in mezzeria: comincia a ${ASOLA.da} mm dal lato del montante ed è lunga ${ASOLA.lunghezza} mm tra i centri delle estremità tonde (ne restano ${L - xAsola[1]} dall'altro lato).`],
    },
    {
      // Vista da destra: i fori lo attraversano da un fianco all'altro.
      ...tavola({ id: 'montante', nome: 'Montante', l: P, h: yPiano, s: S, piano: 'lato' }),
      misure: `${P} × ${yPiano} × ${S} mm`,
      esploso: [-0.6, 0, 0],
      fori: yFori.map((y, i) => ({
        x: mezzo,
        y,
        d: FORI.d,
        muto: i > 0,
        testo: `Due fori passanti Ø${FORI.d} a ${FORI.dallAlto[0]} e ${FORI.dallAlto[1]} mm dal sopra del piano (${FORI.dallAlto[1] - FORI.dallAlto[0]} mm l'uno dall'altro), in mezzeria (posizione in larghezza non quotata).`,
      })),
      montaggio: 'In piedi sotto l\'estremità sinistra del piano.',
    },
    {
      ...tavola({ id: 'nervatura', nome: 'Nervatura', l: L, h: yPiano, s: S, a: [0, 0, zNervatura] }),
      contorno: [[S, 0], [L, yPiano], [S, yPiano]],
      misure: `triangolo ${L - S} × ${yPiano}, spessore ${S} mm`,
      esploso: [0, 0, 0.6],
      montaggio: 'Tra il montante e il sotto del piano, a filo davanti: l\'asola resta libera.',
    },
  ];

  const quote = [
    // Asola, dall'alto.
    quota('piano', [0, H, 0], [xAsola[0], H, mezzo], DIETRO, 20),
    quota('piano', [xAsola[0], H, mezzo], [xAsola[1], H, mezzo], DIETRO, mezzo + 20),
    quota('piano', [xAsola[1], H, mezzo], [L, H, 0], DIETRO, 20),
    quota('piano', [xAsola[0], H, mezzo - ASOLA.larghezza / 2], [xAsola[0], H, mezzo + ASOLA.larghezza / 2], SINISTRA, xAsola[0] + 20),
    quota('piano', [L, H, 0], [xAsola[1], H, mezzo], DESTRA, 20),
    quota('piano', [xAsola[1], H, mezzo], [L, H, zFronte], DESTRA, 20),
    quota('piano', [L, H, 0], [L, H, zFronte], DESTRA, 45, { alt: { dir: SOPRA, dist: 20 } }),

    // Di fronte.
    quota('montante', [0, 0, zFronte], [S, 0, zFronte], SOTTO, 20),
    quota('nervatura', [S, 0, zFronte], [L, yPiano, zFronte], SOTTO, 20),
    quota('piano', [0, 0, zFronte], [L, yPiano, zFronte], SOTTO, 45),
    quota('piano', [L, yPiano, zFronte], [L, H, zFronte], DESTRA, 20),
    quota('montante', [S, 0, zFronte], [L, yPiano, zFronte], DESTRA, 20),
    quota('piano', [S, 0, zFronte], [L, H, zFronte], DESTRA, 45),

    // Fori del montante, sul fianco sinistro.
    quota('montante', [0, H, zFronte], [0, yFori[0], mezzo], DAVANTI, 20),
    quota('montante', [0, yFori[0], mezzo], [0, yFori[1], mezzo], DAVANTI, mezzo + 20),
    quota('montante', [0, yFori[1], mezzo - FORI.d / 2], [0, yFori[1], mezzo + FORI.d / 2], SOTTO, 42, { prefisso: 'Ø' }),

    // Profondità: la nervatura e ciò che resta del montante.
    quota('nervatura', [0, 0, zFronte], [0, 0, zNervatura], SOTTO, 20, { alt: { dir: SINISTRA, dist: 42 } }),
    quota('montante', [0, 0, zNervatura], [0, 0, 0], SOTTO, 20, { alt: { dir: SINISTRA, dist: 42 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `La quota 12 è scritta sotto due richiami che passano per i due fori del montante: è intesa come il loro diametro, anche se i cerchi sono disegnati più piccoli (circa 9 mm).`,
    'I fori del montante sono disegnati in mezzeria: la loro posizione in larghezza non è quotata.',
    `Di fianco il disegno mostra, sotto il piano, due fasce da ${S} e da ${P - S} mm: sono intese come la nervatura (spessa ${S}, a filo davanti) e la parte di montante che resta scoperta.`,
    `Le quote ${ASOLA.da}, ${ASOLA.lunghezza} e ${L - xAsola[1]} dell'asola sono prese ai centri delle estremità tonde, come sul disegno.`,
    'Sullo stesso foglio ci sono una piastrina con due fori e due squadrette, che hanno ciascuna una pagina a parte.',
  ];

  return { pezzi, quote, note };
}
