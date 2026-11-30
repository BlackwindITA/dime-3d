import test from 'node:test';
import assert from 'node:assert/strict';
import { creaGeometria, creaSpigoli, volume, ingombro } from '../src/geometria.js';

const vicino = (reale, atteso, tolleranza = 0.001) =>
  assert.ok(
    Math.abs(reale - atteso) <= Math.abs(atteso) * tolleranza,
    `atteso ${atteso}, ottenuto ${reale}`,
  );

const pezzo = (extra = {}) => ({
  id: 'p', nome: 'Pezzo', l: 200, h: 70, s: 9, pos: [0, 0, 0], esploso: [0, 0, 0], fori: [], ...extra,
});

test('un rettangolo pieno ha volume l·h·s', () => {
  vicino(volume(creaGeometria(pezzo())), 200 * 70 * 9, 1e-9);
});

test('un foro toglie il volume del cilindro', () => {
  const g = creaGeometria(pezzo({ fori: [{ x: 85, y: 47, d: 30 }] }));
  vicino(volume(g), (200 * 70 - Math.PI * 15 ** 2) * 9);
});

test('un\'asola toglie anche il tratto tra il foro e il bordo superiore', () => {
  const r = 10;
  const mezza = 3;
  const g = creaGeometria(pezzo({ fori: [{ x: 165, y: 52, d: 20, asola: { larghezza: 6 } }] }));
  // Area dell'asola sopra il cerchio: rettangolo dal centro al bordo, meno la parte già dentro il cerchio.
  const alfa = Math.asin(mezza / r);
  const dentroCerchio = r * r * alfa + mezza * Math.sqrt(r * r - mezza * mezza);
  const asola = 6 * (70 - 52) - dentroCerchio;
  vicino(volume(g), (200 * 70 - Math.PI * r * r - asola) * 9);
});

test('la geometria è traslata nella posizione del pezzo', () => {
  const g = creaGeometria(pezzo({ l: 70, h: 200, pos: [50, 0, 9] }));
  g.computeBoundingBox();
  assert.deepEqual(g.boundingBox.min.toArray(), [50, 0, 9]);
  assert.deepEqual(g.boundingBox.max.toArray(), [120, 200, 18]);
});

test('un\'asola chiusa toglie un rettangolo più due mezzi cerchi', () => {
  const g = creaGeometria(pezzo({ asole: [{ da: [30, 35], a: [150, 35], larghezza: 8 }] }));
  vicino(volume(g), (200 * 70 - (120 * 8 + Math.PI * 4 ** 2)) * 9);
});

test('un\'asola che esce dal bordo lo apre', () => {
  // Dal bordo superiore scende di 30 mm: resta dentro il pezzo solo mezza estremità tonda.
  const g = creaGeometria(pezzo({ asole: [{ da: [100, 40], a: [100, 90], larghezza: 10 }] }));
  vicino(volume(g), (200 * 70 - (30 * 10 + (Math.PI * 5 ** 2) / 2)) * 9);
});

test('un contorno libero sostituisce il rettangolo', () => {
  const g = creaGeometria(pezzo({ contorno: [[0, 0], [60, 0], [60, 60]], s: 10 }));
  vicino(volume(g), ((60 * 60) / 2) * 10, 1e-9);
});

test('una scanalatura toglie materiale solo per la sua profondità', () => {
  const scanalato = pezzo({
    l: 100, h: 50, s: 10,
    strati: [{ s: 3, tagli: [[[40, -1], [60, -1], [60, 51], [40, 51]]] }, { s: 7 }],
  });
  vicino(volume(creaGeometria(scanalato)), 100 * 50 * 10 - 20 * 50 * 3, 1e-9);
  // Tra i due strati restano solo gli spigoli del fondo della scanalatura, non tutto il contorno.
  const spigoli = creaSpigoli(scanalato);
  let sulGiunto = 0;
  for (let i = 0; i < spigoli.length; i += 6) {
    if (Math.abs(spigoli[i + 2] - 3) < 1e-6 && Math.abs(spigoli[i + 5] - 3) < 1e-6) sulGiunto += 1;
  }
  assert.equal(sulGiunto, 4);
});

test('la rotazione corica una tavola: lo spessore va in alto', () => {
  const g = creaGeometria(pezzo({ l: 320, h: 135, s: 9, rot: [-90, 0, 0], pos: [0, 100, 135] }));
  g.computeBoundingBox();
  const tondo = (v) => v.toArray().map((n) => Math.round(n * 1e6) / 1e6 + 0);
  assert.deepEqual(tondo(g.boundingBox.min), [0, 100, 0]);
  assert.deepEqual(tondo(g.boundingBox.max), [320, 109, 135]);
});

test('l\'ingombro copre tutti i pezzi', () => {
  const i = ingombro([pezzo(), pezzo({ l: 70, h: 200, pos: [50, 0, 9] })]);
  assert.deepEqual(i, { min: [0, 0, 0], max: [200, 200, 18] });
});
