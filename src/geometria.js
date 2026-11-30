// Da un pezzo descritto in mm a una geometria Three.js.
//
// Un pezzo è un profilo piano (rettangolo l × h, oppure `contorno`) a cui si tolgono
// fori, asole e tagli, estruso dello spessore `s` lungo la z locale, poi ruotato (`rot`,
// gradi attorno a x, poi y, poi z) e portato in `pos`.
// Con `strati` il pezzo è fatto di più estrusioni sovrapposte lungo z: serve per le
// scanalature, che tolgono materiale solo per una parte dello spessore.
import * as THREE from '../vendor/three.module.min.js';
import ritaglio from '../vendor/ritaglio/polygon-clipping.esm.js';

const LATI_CERCHIO = 64;
const ANGOLO_SPIGOLO = 25; // gradi: sotto questa piega tra due facce lo spigolo non si disegna

/** Poligono regolare che approssima un cerchio di diametro d. */
export function cerchio(cx, cy, d, lati = LATI_CERCHIO) {
  const r = d / 2;
  return Array.from({ length: lati }, (_, i) => {
    const a = (i / lati) * Math.PI * 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

/** Asola con le estremità tonde, tra i centri `da` e `a`. */
export function asolaTonda(da, a, larghezza, lati = LATI_CERCHIO / 2) {
  const r = larghezza / 2;
  const direzione = Math.atan2(a[1] - da[1], a[0] - da[0]);
  const arco = (centro, inizio) =>
    Array.from({ length: lati + 1 }, (_, i) => {
      const angolo = inizio + (i / lati) * Math.PI;
      return [centro[0] + r * Math.cos(angolo), centro[1] + r * Math.sin(angolo)];
    });
  return [...arco(a, direzione - Math.PI / 2), ...arco(da, direzione + Math.PI / 2)];
}

/** Striscia a spigoli vivi tra `da` e `a`. */
export function striscia(da, a, larghezza) {
  const lunghezza = Math.hypot(a[0] - da[0], a[1] - da[1]);
  const nx = (-(a[1] - da[1]) / lunghezza) * (larghezza / 2);
  const ny = ((a[0] - da[0]) / lunghezza) * (larghezza / 2);
  return [
    [da[0] + nx, da[1] + ny],
    [da[0] - nx, da[1] - ny],
    [a[0] - nx, a[1] - ny],
    [a[0] + nx, a[1] + ny],
  ];
}

function contornoDi(pezzo) {
  return pezzo.contorno ?? [[0, 0], [pezzo.l, 0], [pezzo.l, pezzo.h], [0, pezzo.h]];
}

/** Tutto ciò che va tolto dal profilo: ogni voce è un anello di punti. */
function tagliDi(pezzo, strato = {}) {
  const fuori = (pezzo.l + pezzo.h) * 2; // abbastanza per uscire dal pezzo da qualunque punto
  const anelli = [];
  for (const f of [...(pezzo.fori ?? []), ...(strato.fori ?? [])]) {
    anelli.push(cerchio(f.x, f.y, f.d));
    if (f.asola) {
      const [vx, vy] = f.asola.verso ?? [0, 1];
      const modulo = Math.hypot(vx, vy);
      const verso = [vx / modulo, vy / modulo];
      const fino = (distanza) => [f.x + verso[0] * distanza, f.y + verso[1] * distanza];
      // Con `lunghezza` l'asola è chiusa e tonda; senza, esce dal bordo del pezzo.
      anelli.push(
        f.asola.lunghezza
          ? asolaTonda([f.x, f.y], fino(f.asola.lunghezza), f.asola.larghezza)
          : striscia([f.x, f.y], fino(fuori), f.asola.larghezza),
      );
    }
  }
  for (const a of [...(pezzo.asole ?? []), ...(strato.asole ?? [])]) {
    anelli.push(asolaTonda(a.da, a.a, a.larghezza));
  }
  anelli.push(...(pezzo.tagli ?? []), ...(strato.tagli ?? []));
  return anelli;
}

/** Profilo del pezzo (o di un suo strato) come elenco di THREE.Shape. */
export function creaForme(pezzo, strato) {
  const tagli = tagliDi(pezzo, strato);
  const poligoni = tagli.length
    ? ritaglio.difference([contornoDi(pezzo)], ...tagli.map((anello) => [anello]))
    : [[contornoDi(pezzo)]];
  const senzaChiusura = (anello) => {
    const [primo, ultimo] = [anello[0], anello[anello.length - 1]];
    const chiuso = primo[0] === ultimo[0] && primo[1] === ultimo[1];
    return (chiuso ? anello.slice(0, -1) : anello).map(([x, y]) => new THREE.Vector2(x, y));
  };
  return poligoni.map(([esterno, ...buchi]) => {
    const forma = new THREE.Shape(senzaChiusura(esterno));
    forma.holes = buchi.map((b) => new THREE.Path(senzaChiusura(b)));
    return forma;
  });
}

function stratiDi(pezzo) {
  return pezzo.strati ?? [{ s: pezzo.s }];
}

function estrudi(pezzo, strato, z) {
  const geometria = new THREE.ExtrudeGeometry(creaForme(pezzo, strato), { depth: strato.s, bevelEnabled: false });
  geometria.translate(0, 0, z);
  return geometria;
}

/** Rotazione e posizione del pezzo nell'assieme. */
export function matriceDi(pezzo) {
  const [rx, ry, rz] = (pezzo.rot ?? [0, 0, 0]).map(THREE.MathUtils.degToRad);
  const matrice = new THREE.Matrix4().makeRotationX(rx);
  matrice.premultiply(new THREE.Matrix4().makeRotationY(ry));
  matrice.premultiply(new THREE.Matrix4().makeRotationZ(rz));
  matrice.premultiply(new THREE.Matrix4().makeTranslation(...(pezzo.pos ?? [0, 0, 0])));
  return matrice;
}

/** Unisce più estrusioni in una geometria sola, conservando i gruppi faccia/bordo. */
function unisci(geometrie) {
  if (geometrie.length === 1) return geometrie[0];
  const unita = new THREE.BufferGeometry();
  for (const nome of ['position', 'normal', 'uv']) {
    const misura = geometrie[0].getAttribute(nome).itemSize;
    const valori = new Float32Array(geometrie.reduce((n, g) => n + g.getAttribute(nome).array.length, 0));
    let scritti = 0;
    for (const g of geometrie) {
      valori.set(g.getAttribute(nome).array, scritti);
      scritti += g.getAttribute(nome).array.length;
    }
    unita.setAttribute(nome, new THREE.BufferAttribute(valori, misura));
  }
  let vertici = 0;
  for (const g of geometrie) {
    for (const gruppo of g.groups) unita.addGroup(vertici + gruppo.start, gruppo.count, gruppo.materialIndex);
    vertici += g.getAttribute('position').count;
    g.dispose();
  }
  return unita;
}

function estrusioniDi(pezzo) {
  let z = 0;
  return stratiDi(pezzo).map((strato) => {
    const geometria = estrudi(pezzo, strato, z);
    z += strato.s;
    return geometria;
  });
}

/** Geometria del pezzo, già ruotata e portata nella sua posizione. */
export function creaGeometria(pezzo) {
  const geometria = unisci(estrusioniDi(pezzo));
  geometria.applyMatrix4(matriceDi(pezzo));
  return geometria;
}

/**
 * Spigoli da disegnare, come coppie di punti [x, y, z, x, y, z, ...].
 * Tra due strati dello stesso pezzo il contorno comune non è uno spigolo vero: si scarta.
 */
export function creaSpigoli(pezzo) {
  // Gli spigoli si raggruppano per retta. Su ogni retta resta solo ciò che è coperto
  // un numero dispari di volte: i tratti doppi (il giunto tra due strati) si annullano.
  const rette = new Map();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const direzione = new THREE.Vector3();
  const piede = new THREE.Vector3();
  const tondo = (n, passo) => Math.round(n / passo) + 0;
  for (const geometria of estrusioniDi(pezzo)) {
    const spigoli = new THREE.EdgesGeometry(geometria, ANGOLO_SPIGOLO);
    const p = spigoli.getAttribute('position').array;
    for (let i = 0; i < p.length; i += 6) {
      a.set(p[i], p[i + 1], p[i + 2]);
      b.set(p[i + 3], p[i + 4], p[i + 5]);
      direzione.subVectors(b, a).normalize();
      // Verso canonico: la prima componente non nulla è positiva.
      const guida = [direzione.x, direzione.y, direzione.z].find((n) => Math.abs(n) > 1e-9);
      if (guida < 0) direzione.negate();
      piede.copy(a).addScaledVector(direzione, -a.dot(direzione));
      const nome = [...direzione.toArray().map((n) => tondo(n, 1e-4)), ...piede.toArray().map((n) => tondo(n, 1e-3))].join(',');
      if (!rette.has(nome)) rette.set(nome, { direzione: direzione.clone(), piede: piede.clone(), estremi: [] });
      const [t1, t2] = [a.dot(direzione), b.dot(direzione)].sort((m, n) => m - n);
      rette.get(nome).estremi.push([t1, 1], [t2, -1]);
    }
    spigoli.dispose();
    geometria.dispose();
  }

  const matrice = matriceDi(pezzo);
  const posizioni = [];
  const aggiungi = (retta, t1, t2) => {
    if (t2 - t1 < 1e-6) return;
    for (const t of [t1, t2]) {
      posizioni.push(...a.copy(retta.piede).addScaledVector(retta.direzione, t).applyMatrix4(matrice).toArray());
    }
  };
  for (const retta of rette.values()) {
    retta.estremi.sort((m, n) => m[0] - n[0]);
    let coperture = 0;
    let inizio = null;
    for (const [t, passo] of retta.estremi) {
      const dispariPrima = coperture % 2 === 1;
      coperture += passo;
      const dispariDopo = coperture % 2 === 1;
      if (!dispariPrima && dispariDopo) inizio = t;
      if (dispariPrima && !dispariDopo) aggiungi(retta, inizio, t);
    }
  }
  return posizioni;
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
  const scatola = new THREE.Box3();
  for (const p of pezzi) {
    const geometria = creaGeometria(p);
    geometria.computeBoundingBox();
    scatola.union(geometria.boundingBox);
    geometria.dispose();
  }
  const tondo = (v) => v.toArray().map((n) => Math.round(n * 1e6) / 1e6 + 0);
  return { min: tondo(scatola.min), max: tondo(scatola.max) };
}
