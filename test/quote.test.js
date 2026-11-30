import test from 'node:test';
import assert from 'node:assert/strict';
import { calcolaQuota, formattaMisura } from '../src/quote.js';

test('misura la distanza tra due punti allineati', () => {
  const q = calcolaQuota({ a: [0, 0, 9], b: [200, 0, 9], dir: [0, -1, 0], dist: 60 });
  assert.equal(q.misura, 200);
  assert.equal(q.testo, '200');
});

test('la linea di misura sta alla distanza richiesta dal pezzo', () => {
  const q = calcolaQuota({ a: [0, 0, 9], b: [200, 0, 9], dir: [0, -1, 0], dist: 60 });
  assert.deepEqual(q.linea, [[0, -60, 9], [200, -60, 9]]);
  assert.deepEqual(q.etichetta, [100, -60, 9]);
});

test('con punti sfalsati misura solo la componente perpendicolare allo scostamento', () => {
  // Dal bordo destro del montante (in alto) al centro del foro Ø20 (più in basso).
  const q = calcolaQuota({ a: [120, 70, 9], b: [165, 52, 9], dir: [0, 1, 0], dist: 38 });
  assert.equal(q.misura, 45);
  // Gli estremi della linea sono allo stesso livello, oltre il punto più esterno.
  assert.deepEqual(q.linea, [[120, 108, 9], [165, 108, 9]]);
});

test('le linee di richiamo partono dai punti misurati e superano la linea di misura', () => {
  const q = calcolaQuota({ a: [0, 0, 0], b: [50, 0, 0], dir: [0, -1, 0], dist: 40 });
  assert.equal(q.richiami.length, 2);
  const [inizio, fine] = q.richiami[0];
  assert.equal(inizio[0], 0);
  assert.ok(inizio[1] < 0 && inizio[1] > -40, 'parte poco staccata dal pezzo');
  assert.ok(fine[1] < -40, 'supera la linea di misura');
});

test('ci sono due tacche, centrate sugli estremi della linea di misura', () => {
  const q = calcolaQuota({ a: [0, 0, 0], b: [50, 0, 0], dir: [0, -1, 0], dist: 40 });
  assert.equal(q.tacche.length, 2);
  q.tacche.forEach(([p, r], i) => {
    const centro = p.map((v, k) => (v + r[k]) / 2);
    centro.forEach((v, k) => assert.ok(Math.abs(v - q.linea[i][k]) < 1e-9));
  });
});

test('spostaTesto sposta l\'etichetta lungo la linea di misura', () => {
  const q = calcolaQuota({ a: [0, 70, 0], b: [0, 62, 0], dir: [-1, 0, 0], dist: 25, spostaTesto: -12 });
  assert.deepEqual(q.etichetta, [-25, 78, 0]);
});

test('staccoTesto porta l\'etichetta oltre la linea di misura, per le quote piccole', () => {
  const q = calcolaQuota({ a: [0, 0, 0], b: [0, 0, 9], dir: [-1, 0, 0], dist: 15, staccoTesto: 8 });
  assert.deepEqual(q.etichetta, [-23, 0, 4.5]);
});

test('testo e prefisso personalizzano l\'etichetta', () => {
  assert.equal(calcolaQuota({ a: [70, 0, 0], b: [100, 0, 0], dir: [0, -1, 0], dist: 5, prefisso: 'Ø' }).testo, 'Ø30');
  assert.equal(calcolaQuota({ a: [0, 0, 0], b: [6, 0, 0], dir: [0, 1, 0], dist: 5, testo: '≈6' }).testo, '≈6');
});

test('le misure si scrivono senza decimali inutili', () => {
  assert.equal(formattaMisura(200), '200');
  assert.equal(formattaMisura(12.5), '12,5');
  assert.equal(formattaMisura(8.0000001), '8');
});
