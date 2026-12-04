// Ciò che hanno in comune i quattro accessori del foglio 9-14 (blocco, blocco a 45°, blocco a V,
// piastrina con asola): sono lunghi 140 e profondi 40, con fori Ø9 e sede Ø20 a 60 mm l'uno
// dall'altro, come i due M8 sotto la barra dello stesso foglio.
import { DAVANTI, DESTRA, SINISTRA, SOTTO, quota } from './aiuti.js';

export const L = 140;
export const P = 40;
export const FORO = 9;
export const SEDE = 20;
export const X_FORI = [40, 100];

export const NOTA_SEDE =
  'Attorno a ogni foro Ø9 il disegno traccia un cerchio Ø20: è inteso come la sede per la testa della vite, sulla faccia inferiore (la vista coi fori sta sotto quella frontale). La profondità non è quotata né disegnata: qui è indicativa.';
export const NOTA_BARRA =
  'I fori distano 60 mm, come i due M8 sotto la barra con bullone M12 dello stesso foglio (che ha una pagina a parte, come gli altri accessori): con ogni probabilità l\'accessorio si avvita sotto la barra.';
export const NOTA_GRADINI =
  'I fori verticali attraversano un profilo estruso nel verso della lunghezza: il modello li rende a gradini, non perfettamente tondi.';

/**
 * Strati lungo x di un profilo estruso (visto da destra: u dal davanti, y in alto) attraversato
 * da fori verticali. Il motore estrude un profilo in una sola direzione: il foro tondo diventa
 * una serie di fette, ciascuna con un taglio rettangolare largo quanto la corda del cerchio.
 * @param lunghezza lunghezza dell'estrusione
 * @param fori [{ x, u, d, da, a }]: centro (x lungo l'estrusione, u nel profilo), diametro, tratto di y tolto
 */
export function stratiConForiVerticali(lunghezza, fori, passi = 16) {
  const confini = new Set([0, lunghezza]);
  for (const f of fori) {
    for (let k = 0; k <= passi; k++) {
      confini.add(Math.round((f.x - (f.d / 2) * Math.cos((k * Math.PI) / passi)) * 1e4) / 1e4);
    }
  }
  const x = [...confini].sort((m, n) => m - n);
  return x.slice(1).map((fine, i) => {
    const inizio = x[i];
    const centro = (inizio + fine) / 2;
    const tagli = fori
      .filter((f) => Math.abs(centro - f.x) < f.d / 2)
      .map((f) => {
        const mezzaCorda = Math.sqrt((f.d / 2) ** 2 - (centro - f.x) ** 2);
        return [[f.u - mezzaCorda, f.da], [f.u + mezzaCorda, f.da], [f.u + mezzaCorda, f.a], [f.u - mezzaCorda, f.a]];
      });
    return { s: fine - inizio, tagli };
  });
}

/** I due fori Ø9 con la loro sede Ø20 (dal basso fino a `ySede`), per `stratiConForiVerticali`. */
export function foriConSede(altezza, ySede) {
  return X_FORI.flatMap((x) => [
    { x, u: P / 2, d: FORO, da: -1, a: altezza + 1 },
    { x, u: P / 2, d: SEDE, da: -1, a: ySede },
  ]);
}

/**
 * Le quote che i quattro accessori hanno in comune: la catena dei centri lungo la lunghezza
 * (`centri`, da sinistra), i due diametri 20 e 9 (o le due larghezze, per l'asola: `prefisso` vuoto)
 * e la profondità 40. Sono sulla faccia inferiore (y = 0).
 */
export function quoteComuni(pezzo, centri = X_FORI, prefisso = 'Ø') {
  const mezzo = P / 2;
  const tappe = [[0, P], ...centri.map((x) => [x, mezzo]), [L, P]];
  // Nella vista dall'alto i richiami partono dai centri dei fori; di fronte, dallo spigolo.
  const catena = tappe.slice(1).map(([x, z], i) => {
    const [x0, z0] = tappe[i];
    return quota(pezzo, [x0, 0, z0], [x, 0, z], DAVANTI, P + 14 - Math.max(z0, z), { alt: { a: [x0, 0, P], b: [x, 0, P], dir: SOTTO, dist: 14 } });
  });
  const diametro = (d, dist) =>
    quota(pezzo, [centri[0], 0, mezzo - d / 2], [centri[0], 0, mezzo + d / 2], SINISTRA, centri[0] + dist, { prefisso });
  return [
    ...catena,
    diametro(SEDE, 34),
    diametro(FORO, 14),
    quota(pezzo, [L, 0, 0], [L, 0, P], SOTTO, 14, { alt: { dir: DESTRA, dist: 14 } }),
  ];
}
