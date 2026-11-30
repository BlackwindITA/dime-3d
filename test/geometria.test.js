import test from 'node:test';
import assert from 'node:assert/strict';
import { creaGeometria, volume, ingombro } from '../src/geometria.js';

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

test('l\'ingombro copre tutti i pezzi', () => {
  const i = ingombro([pezzo(), pezzo({ l: 70, h: 200, pos: [50, 0, 9] })]);
  assert.deepEqual(i, { min: [0, 0, 0], max: [200, 200, 18] });
});
