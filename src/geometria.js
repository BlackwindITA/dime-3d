// Da un pezzo descritto in mm (rettangolo, fori, asole) a una geometria Three.js.
import * as THREE from '../vendor/three.module.min.js';

// Three.js raddoppia questo valore per gli archi: 32 → 64 lati per cerchio.
const SEGMENTI_CURVA = 32;

/**
 * Contorno del pezzo nel suo sistema locale: origine nell'angolo in basso a sinistra.
 * I fori con asola entrano nel contorno esterno (il bordo superiore scende nell'asola
 * e gira attorno al foro); gli altri sono fori interni.
 */
export function creaForma(pezzo) {
  const { l, h, fori = [] } = pezzo;
  const conAsola = fori.filter((f) => f.asola).sort((p, q) => q.x - p.x);
  const chiusi = fori.filter((f) => !f.asola);

  const forma = new THREE.Shape();
  forma.moveTo(0, 0);
  forma.lineTo(l, 0);
  forma.lineTo(l, h);
  for (const f of conAsola) {
    const r = f.d / 2;
    const mezza = f.asola.larghezza / 2;
    const salita = Math.sqrt(r * r - mezza * mezza);
    const angolo = Math.atan2(salita, mezza);
    forma.lineTo(f.x + mezza, h);
    forma.lineTo(f.x + mezza, f.y + salita);
    forma.absarc(f.x, f.y, r, angolo, Math.PI - angolo, true);
    forma.lineTo(f.x - mezza, h);
  }
  forma.lineTo(0, h);
  forma.closePath();

  for (const f of chiusi) {
    const foro = new THREE.Path();
    foro.absarc(f.x, f.y, f.d / 2, 0, Math.PI * 2, false);
    forma.holes.push(foro);
  }
  return forma;
}

/** Geometria estrusa dello spessore del pezzo, già traslata nella sua posizione. */
export function creaGeometria(pezzo) {
  const geometria = new THREE.ExtrudeGeometry(creaForma(pezzo), {
    depth: pezzo.s,
    bevelEnabled: false,
    curveSegments: SEGMENTI_CURVA,
  });
  geometria.translate(...pezzo.pos);
  return geometria;
}

/** Volume in mm³ di una geometria chiusa, come somma dei tetraedri con vertice nell'origine. */
export function volume(geometria) {
  const pos = geometria.getAttribute('position');
  const indice = geometria.getIndex();
  const quanti = indice ? indice.count : pos.count;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  let somma = 0;
  for (let i = 0; i < quanti; i += 3) {
    const [ia, ib, ic] = indice
      ? [indice.getX(i), indice.getX(i + 1), indice.getX(i + 2)]
      : [i, i + 1, i + 2];
    a.fromBufferAttribute(pos, ia);
    b.fromBufferAttribute(pos, ib);
    c.fromBufferAttribute(pos, ic);
    somma += a.dot(b.cross(c));
  }
  return Math.abs(somma) / 6;
}

/** Parallelepipedo che contiene tutti i pezzi nella posizione di montaggio. */
export function ingombro(pezzi) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const p of pezzi) {
    const misure = [p.l, p.h, p.s];
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], p.pos[i]);
      max[i] = Math.max(max[i], p.pos[i] + misure[i]);
    }
  }
  return { min, max };
}
