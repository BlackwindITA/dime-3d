// Sigle dei fogli: etichetta, ordine e ricerca nella home.
import test from 'node:test';
import assert from 'node:assert/strict';
import { confrontaFogli, corrisponde, etichettaFoglio, normalizza } from '../src/fogli.js';

test('etichettaFoglio: la parte del foglio è separata da un punto a mezza altezza', () => {
  assert.equal(etichettaFoglio('24'), '24');
  assert.equal(etichettaFoglio('9-14'), '9-14');
  assert.equal(etichettaFoglio('48-54_1'), '48-54 · 1');
});

test('confrontaFogli: ordina per primo numero, poi per parte', () => {
  const inOrdine = ['1', '2', '8', '9-14', '15-23_1', '15-23_2', '24', '95-100_4'];
  const mescolati = ['24', '15-23_2', '95-100_4', '1', '9-14', '8', '15-23_1', '2'];
  assert.deepEqual([...mescolati].sort(confrontaFogli), inOrdine);
  assert.equal(confrontaFogli('78-82_2', '78-82_2'), 0);
});

test('normalizza: minuscole, senza accenti, spazi ridotti', () => {
  assert.equal(normalizza('  Battuta  À 45°  '), 'battuta a 45°');
  assert.equal(normalizza('Profondità'), 'profondita');
});

test('corrisponde: cerca in sigla, nome e descrizione', () => {
  const dima = { foglio: '48-54_2', nome: 'Guida a L', descrizione: 'Profilo lungo 1200 con battuta in metà.' };
  assert.ok(corrisponde(dima, ''));
  assert.ok(corrisponde(dima, '48'));
  assert.ok(corrisponde(dima, '48-54 · 2'));
  assert.ok(corrisponde(dima, 'GUIDA'));
  assert.ok(corrisponde(dima, 'meta 1200'));
  assert.ok(corrisponde(dima, 'guida  battuta'));
  assert.ok(!corrisponde(dima, 'guida cerniera'));
});
