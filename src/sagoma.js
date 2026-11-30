// Sagoma frontale di una dima in SVG, per le schede della home.
import { ingombro } from './geometria.js';

const MARGINE = 6;

/** I fori sono disegnati sopra tutti i pezzi: va bene finché i fori sono passanti. */
export function sagomaFrontale(pezzi) {
  const { min, max } = ingombro(pezzi);
  const larghezza = max[0] - min[0];
  const altezza = max[1] - min[1];
  // In SVG la y cresce verso il basso: si ribalta rispetto al disegno.
  const y = (valore) => max[1] - valore;
  const daDietro = [...pezzi].sort((p, q) => p.pos[2] - q.pos[2]);

  const tavole = daDietro
    .map((p) => `<rect class="sagoma__tavola" x="${p.pos[0]}" y="${y(p.pos[1] + p.h)}" width="${p.l}" height="${p.h}"/>`)
    .join('');
  const vuoti = daDietro
    .flatMap((p) =>
      p.fori.map((f) => {
        const cx = p.pos[0] + f.x;
        const cy = p.pos[1] + f.y;
        const cerchio = `<circle class="sagoma__vuoto" cx="${cx}" cy="${y(cy)}" r="${f.d / 2}"/>`;
        if (!f.asola) return cerchio;
        const alto = p.pos[1] + p.h;
        return `${cerchio}<rect class="sagoma__vuoto" x="${cx - f.asola.larghezza / 2}" y="${y(alto) - 0.5}" width="${f.asola.larghezza}" height="${alto - cy + 0.5}"/>`;
      }),
    )
    .join('');

  const vista = [min[0] - MARGINE, -MARGINE, larghezza + MARGINE * 2, altezza + MARGINE * 2].join(' ');
  return `<svg class="sagoma" viewBox="${vista}" role="img" aria-label="Sagoma frontale">${tavole}${vuoti}</svg>`;
}
