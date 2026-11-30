import test from 'node:test';
import assert from 'node:assert/strict';
import * as dima from '../dime/dima-t.js';
import { dime } from '../dime/indice.js';
import { ingombro } from '../src/geometria.js';
import { calcolaQuota } from '../src/quote.js';

const predefinite = Object.fromEntries(dima.opzioni.map((o) => [o.id, o.predefinito]));
const pezzoPerId = (modello, id) => modello.pezzi.find((p) => p.id === id);

test('la dima a T è nell\'indice', () => {
  assert.ok(dime.some((d) => d.id === 'dima-t' && d.modulo === dima));
});

test('l\'ingombro è 200 × 200 × 18 mm', () => {
  const { min, max } = ingombro(dima.costruisci(predefinite).pezzi);
  assert.deepEqual(min, [0, 0, 0]);
  assert.deepEqual(max, [200, 200, 18]);
});

test('i pezzi hanno le misure del disegno', () => {
  const m = dima.costruisci(predefinite);
  const base = pezzoPerId(m, 'base');
  const montante = pezzoPerId(m, 'montante');
  assert.deepEqual([base.l, base.h, base.s], [200, 70, 9]);
  assert.deepEqual([montante.l, montante.h, montante.s], [70, 200, 9]);
  assert.equal(montante.pos[0], 50);
});

test('il foro Ø30 attraversa base e montante nello stesso punto', () => {
  const m = dima.costruisci(predefinite);
  const centri = m.pezzi.map((p) => {
    const f = p.fori.find((foro) => foro.d === 30);
    return [p.pos[0] + f.x, p.pos[1] + f.y];
  });
  assert.deepEqual(centri, [[85, 47], [85, 47]]);
});

test('il foro Ø20 è nella base a 165 da sinistra, col bordo 8 mm sotto il filo', () => {
  const base = pezzoPerId(dima.costruisci(predefinite), 'base');
  const f = base.fori.find((foro) => foro.d === 20);
  assert.equal(f.x, 165);
  assert.equal(base.h - (f.y + f.d / 2), 8);
});

test('ogni foro sta interamente dentro il proprio pezzo', () => {
  for (const p of dima.costruisci(predefinite).pezzi) {
    for (const f of p.fori) {
      const r = f.d / 2;
      assert.ok(f.x - r > 0 && f.x + r < p.l && f.y - r > 0 && f.y + r < p.h, `${p.id} Ø${f.d}`);
    }
  }
});

test('l\'opzione asola apre o chiude il foro Ø20', () => {
  const con = pezzoPerId(dima.costruisci({ asola: true }), 'base');
  const senza = pezzoPerId(dima.costruisci({ asola: false }), 'base');
  assert.equal(con.fori.filter((f) => f.asola).length, 1);
  assert.equal(senza.fori.filter((f) => f.asola).length, 0);
});

test('le quote sono esattamente quelle del disegno', () => {
  const ordina = (lista) => [...lista].sort((a, b) => a - b);
  for (const asola of [true, false]) {
    const { quote } = dima.costruisci({ asola });
    const misure = quote.filter((q) => !q.stimata).map((q) => calcolaQuota(q).misura);
    assert.deepEqual(ordina(misure), ordina([8, 45, 30, 20, 50, 70, 80, 200, 130, 70, 200, 9, 9]));
  }
});

test('la larghezza dell\'asola è segnata come stimata, solo se l\'asola c\'è', () => {
  assert.equal(dima.costruisci({ asola: true }).quote.filter((q) => q.stimata).length, 1);
  assert.equal(dima.costruisci({ asola: false }).quote.filter((q) => q.stimata).length, 0);
});

test('ogni quota è legata a un pezzo esistente', () => {
  const m = dima.costruisci(predefinite);
  for (const q of m.quote) assert.ok(pezzoPerId(m, q.pezzo), `pezzo ${q.pezzo}`);
});
