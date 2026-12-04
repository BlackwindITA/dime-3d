// Registra una dima nell'indice e nelle quote attese, in coda al gruppo del suo foglio.
//
//   node strumenti/registra.mjs <gruppo> <id> "<quote del foglio>"
//   node strumenti/registra.mjs 24–33 squadra-t-280 "[280, 80, 57, 30, 9, 9]"
//
// Il gruppo è quello dei commenti «// Fogli 24–33» in dime/indice.js e test/quote-del-disegno.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [gruppo, id, quote] = process.argv.slice(2);
if (!gruppo || !id || !quote) {
  console.error('Uso: node strumenti/registra.mjs <gruppo> <id> "<quote del foglio>"');
  process.exit(1);
}

const percorso = (relativo) => fileURLToPath(new URL(`../${relativo}`, import.meta.url));
const camello = id.replace(/-(\w)/g, (_, lettera) => lettera.toUpperCase());
const variabile = /^\d/.test(camello) ? `d${camello}` : camello;

function inserisci(testo, ancora, riga) {
  const inizio = testo.indexOf(ancora);
  if (inizio < 0) throw new Error(`Gruppo non trovato: ${ancora.trim()}`);
  // Il gruppo finisce alla riga vuota che lo segue o, per l'ultimo, alla parentesi che chiude l'elenco.
  const dopo = testo.slice(inizio).search(/\n(?=\n|\]|\})/);
  if (dopo < 0) throw new Error(`Fine del gruppo non trovata: ${ancora.trim()}`);
  const fine = inizio + dopo;
  return `${testo.slice(0, fine)}\n${riga}${testo.slice(fine)}`;
}

const indice = percorso('dime/indice.js');
let testo = readFileSync(indice, 'utf8');
if (testo.includes(`'./${id}.js'`)) {
  console.error(`${id} è già registrata.`);
  process.exit(1);
}
testo = inserisci(testo, `// Fogli ${gruppo}\n`, `import * as ${variabile} from './${id}.js';`);
testo = inserisci(testo, `  // ${gruppo}\n`, `  ${variabile},`);
writeFileSync(indice, testo);

const attese = percorso('test/quote-del-disegno.js');
writeFileSync(attese, inserisci(readFileSync(attese, 'utf8'), `  // Fogli ${gruppo}\n`, `  '${id}': ${quote},`));
console.log(`Registrata ${id} nel gruppo ${gruppo}.`);
