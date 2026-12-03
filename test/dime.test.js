// Verifiche comuni a tutte le dime: i pezzi si costruiscono e le quote sono quelle dei disegni.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dime } from '../dime/indice.js';
import { sceltePredefinite } from '../dime/aiuti.js';
import { creaGeometria, creaSpigoli, ingombro, volume } from '../src/geometria.js';
import { calcolaQuota } from '../src/quote.js';
import { confrontaFogli } from '../src/fogli.js';
import { INGOMBRO, QUOTE_DEL_DISEGNO } from './quote-del-disegno.js';

const ordina = (lista) => [...lista].sort((a, b) => a - b);

test('le dime sono in ordine di foglio', () => {
  const fogli = dime.map((d) => d.foglio);
  assert.deepEqual(fogli, [...fogli].sort(confrontaFogli));
});

for (const dima of dime) {
  const modello = dima.modulo.costruisci(sceltePredefinite(dima.modulo.opzioni));

  test(`${dima.id}: ha foglio, nome, descrizione e pezzi con id distinti`, () => {
    assert.match(dima.foglio, /^\d+(-\d+)?(_\d+)?$/);
    assert.ok(dima.nome && dima.descrizione);
    const ids = modello.pezzi.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  test(`${dima.id}: ogni pezzo diventa un solido con i suoi spigoli`, () => {
    for (const p of modello.pezzi) {
      const geometria = creaGeometria(p);
      assert.ok(volume(geometria) > 1, `${p.id} ha volume nullo`);
      // Il solido più semplice è il prisma a base triangolare: 9 spigoli, 6 numeri ciascuno.
      assert.ok(creaSpigoli(p).length >= 6 * 9, `${p.id} non ha spigoli`);
    }
  });

  test(`${dima.id}: le quote sono legate a pezzi esistenti`, () => {
    for (const q of modello.quote) {
      assert.ok(modello.pezzi.some((p) => p.id === q.pezzo), `pezzo ${q.pezzo}`);
    }
  });

  test(`${dima.id}: le quote sono esattamente quelle del disegno`, () => {
    assert.ok(QUOTE_DEL_DISEGNO[dima.id], 'mancano le quote attese per questa dima');
    const misure = modello.quote.filter((q) => !q.stimata).map((q) => calcolaQuota(q).misura);
    assert.deepEqual(ordina(misure), ordina(QUOTE_DEL_DISEGNO[dima.id]));
  });

  test(`${dima.id}: ogni quota ha un'alternativa calcolabile`, () => {
    for (const q of modello.quote) {
      if (q.alt) assert.equal(calcolaQuota({ ...q, ...q.alt }).misura, calcolaQuota(q).misura);
    }
  });

  if (INGOMBRO[dima.id]) {
    test(`${dima.id}: l'ingombro è quello del disegno`, () => {
      const { min, max } = ingombro(modello.pezzi);
      assert.deepEqual(max.map((v, i) => v - min[i]), INGOMBRO[dima.id]);
    });
  }

  for (const opzione of dima.modulo.opzioni) {
    test(`${dima.id}: si costruisce anche con «${opzione.etichetta}» al contrario`, () => {
      const scelte = { ...sceltePredefinite(dima.modulo.opzioni), [opzione.id]: !opzione.predefinito };
      const variante = dima.modulo.costruisci(scelte);
      for (const p of variante.pezzi) assert.ok(volume(creaGeometria(p)) > 1);
      const misure = variante.quote.filter((q) => !q.stimata).map((q) => calcolaQuota(q).misura);
      assert.deepEqual(ordina(misure), ordina(QUOTE_DEL_DISEGNO[dima.id]));
    });
  }
}
