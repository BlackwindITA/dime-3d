// Disegna una dima a fil di ferro, per confrontarla col foglio originale senza aprire il browser.
//
//   node strumenti/anteprima.mjs <cartella> <id> [<id> …]
//
// Scrive <cartella>/<id>.svg con quattro riquadri: Fronte, Lato (da destra), Sopra e assonometria.
// Ogni pezzo ha il suo colore (la legenda è in basso); le quote sono in rosso, quelle stimate
// in arancione. Nelle viste piane compaiono solo le quote che giacciono nel piano della vista.
// Su macOS, `qlmanage -t -s 1600 -o <cartella> <cartella>/<id>.svg` ne fa un PNG.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { sceltePredefinite } from '../dime/aiuti.js';
import { trovaDima } from '../dime/indice.js';
import { creaSpigoli } from '../src/geometria.js';
import { calcolaQuota } from '../src/quote.js';

const LATO = 800; // lato di un riquadro, in px
const MARGINE = 60;
const COLORI = ['#1b1b1b', '#1f6f8b', '#7a4a12', '#2e7d32', '#6a3fa0', '#8a6d00', '#b0306a', '#00695c'];

const R2 = Math.SQRT1_2;
const R6 = 1 / Math.sqrt(6);
const VISTE = [
  { nome: 'Fronte', normale: [0, 0, 1], proietta: ([x, y]) => [x, -y] },
  { nome: 'Lato (da destra)', normale: [1, 0, 0], proietta: ([, y, z]) => [-z, -y] },
  { nome: 'Sopra (il davanti in basso)', normale: [0, 1, 0], proietta: ([x, , z]) => [x, z] },
  { nome: 'Assonometria', normale: null, proietta: ([x, y, z]) => [(x - z) * R2, -(-x + 2 * y - z) * R6] },
];

const scalare = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const nelPiano = (q, normale) => {
  const modulo = Math.hypot(...q.dir);
  const calcolata = calcolaQuota(q);
  return Math.abs(scalare(q.dir, normale)) / modulo < 0.01 && Math.abs(scalare(calcolata.verso, normale)) < 0.01;
};

/** La quota come va disegnata in una vista: la principale, l'alternativa, o niente. */
function quotaPer(q, vista) {
  if (!vista.normale) return q;
  if (nelPiano(q, vista.normale)) return q;
  const alternativa = q.alt && { ...q, ...q.alt };
  return alternativa && nelPiano(alternativa, vista.normale) ? alternativa : null;
}

function riquadro(vista, modello, origine) {
  const linee = []; // { a, b, colore, spessore }
  const scritte = []; // { p, testo, colore }
  modello.pezzi.forEach((pezzo, i) => {
    const s = creaSpigoli(pezzo);
    for (let k = 0; k < s.length; k += 6) {
      linee.push({ a: vista.proietta(s.slice(k, k + 3)), b: vista.proietta(s.slice(k + 3, k + 6)), colore: COLORI[i % COLORI.length], spessore: 1.2 });
    }
  });
  for (const q of modello.quote) {
    const scelta = quotaPer(q, vista);
    if (!scelta) continue;
    const c = calcolaQuota(scelta);
    const colore = q.stimata ? '#d97706' : '#d11';
    for (const [a, b] of [c.linea, ...c.richiami, ...c.tacche]) {
      linee.push({ a: vista.proietta(a), b: vista.proietta(b), colore, spessore: 0.6 });
    }
    scritte.push({ p: vista.proietta(c.etichetta), testo: c.testo + (q.stimata ? '~' : ''), colore });
  }

  const punti = [...linee.flatMap((l) => [l.a, l.b]), ...scritte.map((s) => s.p)];
  const min = [0, 1].map((k) => Math.min(...punti.map((p) => p[k])));
  const max = [0, 1].map((k) => Math.max(...punti.map((p) => p[k])));
  const scala = Math.min(...[0, 1].map((k) => (LATO - 2 * MARGINE) / Math.max(max[k] - min[k], 1)));
  const porta = (p) => [0, 1].map((k) => origine[k] + LATO / 2 + (p[k] - (min[k] + max[k]) / 2) * scala);
  const n = (v) => v.toFixed(1);

  const svg = [
    `<rect x="${origine[0]}" y="${origine[1]}" width="${LATO}" height="${LATO}" fill="white" stroke="#bbb"/>`,
    `<text x="${origine[0] + 12}" y="${origine[1] + 24}" font-size="18" font-weight="bold">${vista.nome}</text>`,
  ];
  for (const l of linee) {
    const [a, b] = [porta(l.a), porta(l.b)];
    svg.push(`<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="${l.colore}" stroke-width="${l.spessore}"/>`);
  }
  for (const s of scritte) {
    const p = porta(s.p);
    svg.push(`<text x="${n(p[0])}" y="${n(p[1] + 5)}" font-size="14" text-anchor="middle" fill="${s.colore}" stroke="white" stroke-width="3" paint-order="stroke">${s.testo}</text>`);
  }
  return svg.join('\n');
}

function disegna(dima) {
  const modello = dima.modulo.costruisci(sceltePredefinite(dima.modulo.opzioni));
  const origini = [[0, 0], [LATO, 0], [0, LATO], [LATO, LATO]];
  const legenda = modello.pezzi.map(
    (p, i) => `<tspan fill="${COLORI[i % COLORI.length]}">■ ${p.id}${p.nascosto ? '*' : ''}</tspan>`,
  );
  // La legenda sta nel margine in basso, dentro il quadrato: le anteprime in PNG sono quadrate.
  const righe = [`<tspan font-weight="bold">${dima.foglio} — ${dima.nome} (${dima.id})</tspan>`];
  for (let i = 0; i < legenda.length; i += 12) righe.push(legenda.slice(i, i + 12).join('  '));
  const lato = LATO * 2;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${lato}" height="${lato}" viewBox="0 0 ${lato} ${lato}" font-family="Helvetica, Arial, sans-serif" fill="#111">`,
    `<rect width="${lato}" height="${lato}" fill="white"/>`,
    ...VISTE.map((vista, i) => riquadro(vista, modello, origini[i])),
    ...righe.map((riga, i) => `<text x="12" y="${lato - 8 - (righe.length - 1 - i) * 16}" font-size="12">${riga}</text>`),
    '</svg>',
  ].join('\n');
}

const [cartella, ...ids] = process.argv.slice(2);
if (!cartella || ids.length === 0) {
  console.error('Uso: node strumenti/anteprima.mjs <cartella> <id> [<id> …]');
  process.exit(1);
}
mkdirSync(cartella, { recursive: true });
for (const id of ids) {
  const dima = trovaDima(id);
  if (!dima) {
    console.error(`Dima sconosciuta: ${id}`);
    process.exitCode = 1;
    continue;
  }
  const file = join(cartella, `${id}.svg`);
  writeFileSync(file, disegna(dima));
  console.log(file);
}
