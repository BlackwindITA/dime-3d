// Foglio 36 — blocco 90 × 40 × 40 con una testa tagliata in obliquo (da 50 mm in alto a 90 in
// basso, cioè a 45°) e due viti con la testa Ø10 sulla faccia inclinata (vista dall'alto,
// frontale e di fianco).
//
// Il blocco è appoggiato sul banco: lungo x, alto 40 lungo y, profondo 40 (z da 0 a 40, il
// davanti a 40). La faccia inclinata è a destra e guarda in alto; le viti le sono perpendicolari.
import { DAVANTI, DESTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'blocco-45-90';
export const foglio = '36';
export const nome = 'Blocco 90 × 40 × 40 tagliato a 45° con due viti';
export const descrizione = 'Blocco 90 × 40 × 40 con una testa tagliata a 45° e due viti con testa Ø10 sulla faccia inclinata.';

export const opzioni = [];

const BLOCCO = { l: 90, h: 40, p: 40 };
const SOPRA_PIANO = 50; // lunghezza della faccia superiore: non quotata, letta dal disegno (ne viene un taglio a 45°)
const VITE = { testa: 10, altezzaTesta: 2, gambo: 4, lunghezza: 12, x: [60, 80] }; // solo il Ø10 è quotato
const R2 = Math.SQRT1_2;

export function costruisci() {
  const zFronte = BLOCCO.p;
  const mezzo = BLOCCO.p / 2; // 20
  // Punto della faccia inclinata sopra x: la faccia scende da (50, 40) a (90, 0).
  const ySmusso = (x) => ((BLOCCO.l - x) * BLOCCO.h) / (BLOCCO.l - SOPRA_PIANO);
  const yViti = VITE.x.map(ySmusso); // 30 e 10

  // Un tondo con l'asse perpendicolare alla faccia inclinata, verso l'esterno (in alto a destra).
  const inclinato = (pezzo, x, y, dentro) => ({
    ...tondo({ ...pezzo, centro: [x - dentro * R2, y - dentro * R2, mezzo], materiale: 'acciaio' }),
    rot: [0, 90, 45],
    ferramenta: true,
    esploso: [0.5, 0.5, 0],
  });

  const pezzi = [
    {
      ...tavola({ id: 'blocco', nome: 'Blocco', l: BLOCCO.l, h: BLOCCO.h, s: BLOCCO.p, materiale: 'legno' }),
      contorno: [[0, 0], [BLOCCO.l, 0], [SOPRA_PIANO, BLOCCO.h], [0, BLOCCO.h]],
      bordoPieno: true,
      misure: `${BLOCCO.l} × ${BLOCCO.h} × ${BLOCCO.p} mm`,
      dettagli: [
        `Una testa è tagliata in obliquo: la faccia superiore è lunga circa ${SOPRA_PIANO} mm, quella inferiore ${BLOCCO.l} (taglio a 45°, non quotato).`,
        `Due viti sulla faccia inclinata, in mezzeria: i fori, non disegnati, le sarebbero perpendicolari. Qui il blocco è pieno.`,
      ],
    },
    ...VITE.x.flatMap((x, i) => [
      {
        ...inclinato({ id: `vite-${i + 1}`, nome: 'Viti (2)', d: VITE.testa, lunghezza: VITE.altezzaTesta }, x, yViti[i], 0),
        misure: `testa Ø${VITE.testa}`,
        nascosto: i > 0,
        dettagli: [`Sulla faccia inclinata, in mezzeria, a ${yViti[0]} e ${yViti[1]} mm dal piano d'appoggio (posizione non quotata). Lunghezza e direzione non sono nel disegno: qui sono perpendicolari alla faccia, con un gambo corto.`],
      },
      {
        ...inclinato({ id: `vite-${i + 1}-gambo`, nome: '', d: VITE.gambo, lunghezza: VITE.lunghezza }, x, yViti[i], VITE.lunghezza),
        nascosto: true,
      },
    ]),
  ];

  const quote = [
    // Di fronte: lunghezza e altezza.
    quota('blocco', [0, 0, zFronte], [BLOCCO.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('blocco', [BLOCCO.l, 0, zFronte], [SOPRA_PIANO, BLOCCO.h, zFronte], DESTRA, 20),
    // Dall'alto e di fianco: profondità.
    quota('blocco', [BLOCCO.l, 0, 0], [BLOCCO.l, 0, zFronte], DESTRA, 20, { alt: { dir: SOTTO, dist: 20 } }),
    // Di fianco: la testa delle viti.
    quota('vite-1', [VITE.x[0], yViti[0], mezzo - VITE.testa / 2], [VITE.x[0], yViti[0], mezzo + VITE.testa / 2], SOPRA, BLOCCO.h - yViti[0] + 18, { prefisso: 'Ø' }),

    // Non quotata: la faccia superiore, letta dal disegno.
    quota('blocco', [0, BLOCCO.h, zFronte], [SOPRA_PIANO, BLOCCO.h, zFronte], SOPRA, 15, { testo: `≈${SOPRA_PIANO}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il taglio obliquo non è quotato: sul disegno la faccia superiore è lunga circa ${SOPRA_PIANO} mm (in arancione), quindi il taglio scende di ${BLOCCO.h} mm in ${BLOCCO.l - SOPRA_PIANO}: 45°.`,
    `Delle viti il foglio quota solo il Ø${VITE.testa} della testa. La posizione è letta dal disegno: in mezzeria, a ${VITE.x[0]} e ${VITE.x[1]} mm dalla testa dritta del blocco, cioè a ${yViti[0]} e ${yViti[1]} mm d'altezza sulla faccia inclinata. Lunghezza e direzione non sono disegnate: qui sono perpendicolari alla faccia, con un gambo corto e la testa sporgente; i fori nel blocco non sono modellati.`,
    'La vista dall\'alto mostra le teste delle viti schiacciate (stanno sul piano inclinato); quella di fianco, che sul foglio è a sinistra, le mostra invece tonde e guarda la faccia inclinata: è quindi la vista da destra, messa a sinistra.',
    'Con ogni probabilità il blocco si avvita a un piano attraverso la faccia inclinata, come un fermo o un cuneo: il foglio non lo dice.',
  ];

  return { pezzi, quote, note };
}
