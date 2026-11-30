// Aiuti per descrivere le dime: direzioni, tavole orientate, tondi, quote.
//
// Assi dell'assieme: x verso destra, y verso l'alto, z verso chi guarda.
import { cerchio } from '../src/geometria.js';

export const DESTRA = [1, 0, 0];
export const SINISTRA = [-1, 0, 0];
export const SOPRA = [0, 1, 0];
export const SOTTO = [0, -1, 0];
export const DAVANTI = [0, 0, 1];
export const DIETRO = [0, 0, -1];

/**
 * Tavola l × h × s appoggiata su uno dei tre piani, con l'angolo minimo in `a`.
 * Il profilo (l × h, fori compresi) si disegna come lo si vede:
 * - 'fronte': guardando da davanti. l lungo x, h lungo y, spessore lungo z.
 * - 'sopra':  guardando dall'alto, col davanti in basso. l lungo x, h in profondità, spessore in alto.
 * - 'lato':   guardando da destra. l in profondità (il davanti a sinistra), h lungo y, spessore lungo x.
 */
export function tavola({ a = [0, 0, 0], piano = 'fronte', ...pezzo }) {
  const spessore = pezzo.strati ? pezzo.strati.reduce((somma, strato) => somma + strato.s, 0) : pezzo.s;
  const posa = {
    fronte: { rot: [0, 0, 0], pos: a },
    sopra: { rot: [-90, 0, 0], pos: [a[0], a[1], a[2] + pezzo.h] },
    lato: { rot: [0, 90, 0], pos: [a[0], a[1], a[2] + pezzo.l] },
  }[piano];
  return { fori: [], esploso: [0, 0, 0], ...pezzo, s: spessore, ...posa };
}

/** Tondo (perno, pomello, vite) di diametro d e lunghezza data, con la base centrata in `centro`. */
export function tondo({ d, lunghezza, centro = [0, 0, 0], asse = 'z', ...pezzo }) {
  const rot = { x: [0, 90, 0], y: [-90, 0, 0], z: [0, 0, 0] }[asse];
  return {
    fori: [],
    esploso: [0, 0, 0],
    misure: `Ø${d} × ${lunghezza} mm`,
    ...pezzo,
    l: d,
    h: d,
    s: lunghezza,
    contorno: cerchio(0, 0, d),
    rot,
    pos: centro,
  };
}

/** Quota lineare tra `a` e `b`, scostata di `dist` nella direzione `dir`, legata a un pezzo. */
export function quota(pezzo, a, b, dir, dist, extra = {}) {
  return { pezzo, a, b, dir, dist, ...extra };
}

/** Scelte predefinite di una dima, utili ai test e alle miniature. */
export function sceltePredefinite(opzioni) {
  return Object.fromEntries(opzioni.map((o) => [o.id, o.predefinito]));
}

/**
 * Sposta di `d` un pezzo (la sua posizione) o una quota (i suoi punti, anche quelli alternativi).
 * Serve a mettere di fianco le parti che un disegno mostra separate, senza che si coprano.
 */
export function sposta(elemento, d) {
  if (!d) return elemento;
  const piu = (p) => p.map((v, i) => v + d[i]);
  if (elemento.pos) return { ...elemento, pos: piu(elemento.pos) };
  const alt = elemento.alt && {
    ...elemento.alt,
    ...(elemento.alt.a ? { a: piu(elemento.alt.a) } : {}),
    ...(elemento.alt.b ? { b: piu(elemento.alt.b) } : {}),
  };
  return { ...elemento, a: piu(elemento.a), b: piu(elemento.b), ...(alt ? { alt } : {}) };
}
