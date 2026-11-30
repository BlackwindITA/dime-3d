// Verifiche comuni a tutte le dime: i pezzi si costruiscono e le quote sono quelle dei disegni.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dime } from '../dime/indice.js';
import { sceltePredefinite } from '../dime/aiuti.js';
import { creaGeometria, creaSpigoli, ingombro, volume } from '../src/geometria.js';
import { calcolaQuota } from '../src/quote.js';

// Le quote scritte su ciascun disegno, ricopiate a mano: devono coincidere con quelle
// calcolate dal modello (escluse le misure stimate, che nel disegno non ci sono).
const QUOTE_DEL_DISEGNO = {
  'dima-t': [8, 45, 30, 20, 50, 70, 80, 200, 130, 70, 200, 9, 9],
  'dima-45': [70, 250, 20, 70, 70, 30, 115, 360, 9, 9],
  'guida-600': [9, 9, 9, 600, 70, 8, 20, 30, 80, 70, 50, 200],
  'piastra-asola': [
    ...[7, 20, 30, 190, 80, 300, 90, 10, 36], // piastra (7 sta per "6–8")
    ...[10, 30, 25, 5, 70, 4, 20, 3], // cursore col perno
    ...[10, 30, 20, 40, 100, 80, 20, 80, 180, 10, 3], // squadretta
  ],
  'tavola-400': [10, 30, 10, 80, 200, 200, 15, 15, 100, 200, 100, 20, 20, 400, 332, 400],
  'piastra-acrilico': [15, 36, 15, 15, 15, 130, 10, 260, 90, 30],
  // Nei disegni a più viste la stessa misura è ripetuta in ogni vista: qui compare una volta.
  'supporto-cerniera': [26, 30, 90, 40, 160, 15, 15, 90, 30, 12, 80, 25, 7],
  'telaio-h': [40, 15, 80, 40, 80, 200, 40, 40, 480, 480, 120, 12, 12, 30, 6, 12, 30, 6],
  'guida-700': [700, 70, 70, 45, 3, 90, 3, 30, 30, 240, 30, 30],
  'banchetto-320': [320, 15, 90, 30, 135, 9, 9, 30, 200, 30, 260, 110, 320, 35, 15, 45, 45, 30],
  // Le quattro parti del foglio delle battute hanno tre pagine separate.
  'battuta-squadra': [260, 30, 200, 30, 15, 15, 15, 10, 50, 15, 15, 9, 9, 15, 15, 60, 10],
  // La nervatura è quotata 35 ma dalle altre quote (60 e 10 a 45°) risulta 35,36.
  'battuta-45': [260, 30, 200, 30, 15, 15, 15, 15, 15, 9, 9, 60, 10, 10, 35.355339, 100, 15],
  'listello-sagoma': [...[200, 25, 15, 100, 30], ...[130, 60, 125, 100, 15, 15]],
  'culla-v': [400, 140, 120, 140, 15, 90, 15, 45, 100, 100, 200, 9, 9, 15, 15, 80, 30],
};

// Ingombro atteso (larghezza × altezza × profondità) dove il disegno lo dà senza ambiguità.
const INGOMBRO = {
  'dima-t': [200, 200, 18],
  'guida-600': [600, 200, 27],
  'tavola-400': [400, 400, 30],
  'guida-700': [700, 240, 60],
  'banchetto-320': [320, 338, 135],
};

const ordina = (lista) => [...lista].sort((a, b) => a - b);

for (const dima of dime) {
  const modello = dima.modulo.costruisci(sceltePredefinite(dima.modulo.opzioni));

  test(`${dima.id}: ha nome, descrizione e pezzi con id distinti`, () => {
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
