// I quattro fori con cui una piastra si avvita alla base della fresa.
//
// Nei disegni non sono quotati: dipendono dal modello di fresa. Dalle immagini risultano
// su un rettangolo di circa 55 × 45 mm, col centro spostato di circa 5 mm rispetto al foro grande.

export const INTERASSE_FORI_BASE = { x: 55, y: 45 };
export const DIAMETRO_FORI_BASE = 4.5;

export const NOTA_FORI_BASE =
  'I quattro fori piccoli servono ad avvitare la base della fresa: nel disegno non sono quotati e vanno presi dalla propria fresa. Qui sono indicativi (circa 55 × 45 mm, Ø4,5).';

/** Quattro fori attorno al punto (cx, cy), esclusi dall'elenco dei fori del pezzo. */
export function foriBaseFresa(cx, cy) {
  const { x, y } = INTERASSE_FORI_BASE;
  return [-1, 1].flatMap((sx) =>
    [-1, 1].map((sy) => ({ x: cx + (sx * x) / 2, y: cy + (sy * y) / 2, d: DIAMETRO_FORI_BASE, muto: true })),
  );
}
