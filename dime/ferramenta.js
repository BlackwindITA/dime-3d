// Profili e ferramenta che tornano in più dime: sono contorni da estrudere, in mm.

/** Sezione di un profilo a L con l'angolo in (0, 0): un lato lungo `a` su x, l'altro `b` su y, spessore `s`. */
export function contornoL(a, b, s) {
  return [[0, 0], [a, 0], [a, s], [s, s], [s, b], [0, b]];
}

/** Specchia un contorno dentro il rettangolo l × h (su x, su y o su entrambi), tenendone il verso. */
export function specchia(contorno, { l, h }) {
  const punti = contorno.map(([x, y]) => [l === undefined ? x : l - x, h === undefined ? y : h - y]);
  return (l === undefined) === (h === undefined) ? punti : punti.reverse();
}

/**
 * Maniglia a ponte vista di fronte: lunga `l`, alta `h`, con due piedi larghi `piede`
 * e l'impugnatura spessa `spessore`. Le spalle sono smussate.
 */
export function contornoManiglia(l, h, piede = 24, spessore = 7) {
  const smusso = Math.min(8, h / 4);
  return [
    [0, 0], [piede, 0], [piede, h - spessore], [l - piede, h - spessore], [l - piede, 0], [l, 0],
    [l - smusso, h - smusso], [l - 2 * smusso, h], [2 * smusso, h], [smusso, h - smusso],
  ];
}

/** Esagono di una testa di vite o di un dado, centrato in (0, 0): `chiave` è la misura tra due facce opposte. */
export function contornoEsagono(chiave) {
  const raggio = chiave / Math.sqrt(3);
  return Array.from({ length: 6 }, (_, i) => {
    const angolo = Math.PI / 6 + (i * Math.PI) / 3;
    return [raggio * Math.cos(angolo), raggio * Math.sin(angolo)];
  });
}
