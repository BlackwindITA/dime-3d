# I fogli dei «100 trucchi» — piano di implementazione

> **Per chi esegue:** usare superpowers:subagent-driven-development o superpowers:executing-plans, un compito alla volta. I passi hanno la casella `- [ ]`.

**Obiettivo:** aggiungere al sito i 48 fogli non ancora modellati e adattare la home a una settantina di schede.

**Architettura:** invariata. Ogni dima è un modulo in `dime/` che esporta `id`, `foglio`, `nome`, `descrizione`, `opzioni`, `costruisci`. Un modulo senza DOM (`src/fogli.js`) ordina e cerca le dime; la home lo usa per il filtro. Uno strumento da riga di comando disegna le viste a fil di ferro di una dima, per confrontarle col PDF.

**Stack:** HTML, CSS, moduli ES, Three.js in `vendor/`, test con `node --test`. Nessuna dipendenza nuova.

**Specifica:** `docs/superpowers/specs/2026-12-03-cento-trucchi-design.md`.

## Vincoli globali

- Sito statico senza build, interfaccia in italiano, niente CDN.
- I PDF restano fuori dal repository (`PDF/` è in `.gitignore`).
- Gli `id` delle quattordici dime attuali non cambiano.
- Le quote scritte sul foglio compaiono tutte nel modello, una volta sola anche se il foglio le ripete in più viste. Ciò che il foglio non quota è `stimata: true`, con una nota.
- Commit con l'identità già configurata nel repository (`BlackwindITA`, email noreply). Push su `main` dopo ogni blocco.

## Interfacce

```js
// dime/<id>.js — in più rispetto a oggi
export const foglio = '48-54_1'; // sigla del riquadro; più pagine dello stesso foglio la condividono

// dime/indice.js — ogni voce
{ id, foglio, nome, descrizione, modulo }

// src/fogli.js — senza DOM
etichettaFoglio('48-54_1')            // → '48-54 · 1';  '24' → '24'
confrontaFogli('9-14', '15-23_2')     // → negativo: ordina per primo numero, poi per parte
normalizza('Battuta a 45°  ')         // → 'battuta a 45°' (minuscole, senza accenti, spazi ridotti)
corrisponde(dima, 'guida 6')          // → true se ogni parola cercata è in sigla, etichetta, nome o descrizione

// test/quote-del-disegno.js
export const QUOTE_DEL_DISEGNO = { '<id>': [/* quote del foglio */] };
export const INGOMBRO = { '<id>': [larghezza, altezza, profondità] };
```

Strumento di controllo:

```
node strumenti/anteprima.mjs <cartella> <id> [<id> …]
```

Scrive `<cartella>/<id>.svg` con quattro riquadri (Fronte, Lato, Sopra, assonometria): gli spigoli di ogni pezzo e, in rosso, le quote con la loro misura. Per guardarlo: `qlmanage -t -s 1600 -o <cartella> <cartella>/<id>.svg` produce un PNG.

## Compiti

### 0. Sigle, home, strumenti

**File:** crea `src/fogli.js`, `test/fogli.test.js`, `test/quote-del-disegno.js`, `strumenti/anteprima.mjs`; modifica `dime/*.js` (le 14 attuali), `dime/indice.js`, `src/home.js`, `src/pagina.js`, `src/visualizzatore.js`, `index.html`, `dima.html`, `stile.css`, `test/dime.test.js`.

- [ ] Test di `src/fogli.js` (`test/fogli.test.js`): etichetta con e senza parte; ordine `1 < 2 < 8 < 9-14 < 15-23_1 < 15-23_2 < 24 < 95-100_4`; `normalizza` toglie accenti e maiuscole; `corrisponde` trova per sigla («48»), per nome, per più parole, e non trova una parola assente. Farlo fallire, poi scrivere il modulo.
- [ ] Aggiungere `foglio` alle 14 dime secondo la tabella della specifica; `indice.js` lo riporta in ogni voce.
- [ ] Spostare `QUOTE_DEL_DISEGNO` e `INGOMBRO` in `test/quote-del-disegno.js`. In `test/dime.test.js` aggiungere: ogni dima ha `foglio`; l'elenco è in ordine secondo `confrontaFogli`.
- [ ] In `dime/indice.js` e `test/quote-del-disegno.js` mettere un commento-àncora per gruppo di fogli (`// Fogli 1–23`, `24–33`, `34–41`, `42–54`, `55–66`, `67–83`, `84–91`, `92–100`) separato da una riga vuota, nel punto in cui il gruppo va inserito.
- [ ] Materiali `rosso` (`{ colori: [0xc44a44], ruvidezza: 0.7 }`) e `plastica` (`{ colori: [0x3d3a38], ruvidezza: 0.6 }`) in `MATERIALI` (`src/visualizzatore.js`).
- [ ] Home: sigla sulla scheda (`.scheda__foglio`), campo `#cerca` con `corrisponde`, messaggio `#nessuna`, modello e miniatura costruiti all'ingresso nello schermo con `IntersectionObserver` (margine 300 px; senza `IntersectionObserver`, tutti subito). Riga di credito in fondo.
- [ ] Pagina della dima: la sigla prima del titolo (`#foglio`) e in `document.title`.
- [ ] `strumenti/anteprima.mjs`: usa `creaSpigoli` e `calcolaQuota`; proiezioni Fronte (x, y), Lato (−z, y, visto da destra), Sopra (x, z), assonometria; ogni riquadro ha la sua scala.
- [ ] `node --test` verde. Controllo nel browser di home (filtro, miniature che compaiono scorrendo) e di una pagina. Commit e push.

### Blocchi A–F: i fogli

Un compito per blocco; i fogli di ciascuno sono nella specifica. I blocchi sono indipendenti: toccano file diversi, più il proprio gruppo in `dime/indice.js` e in `test/quote-del-disegno.js`.

Per ogni foglio:

- [ ] Leggere il foglio a 150 dpi, ingrandendo le zone fitte. Elencare le quote scritte, vista per vista, togliendo le ripetizioni tra le viste.
- [ ] Scrivere `dime/<id>.js` sul modello di `dime/guida-boccola.js` (foglio 1), `dime/supporto-cerniera.js` (ferramenta e tondi), `dime/battuta-45.js` (pezzi inclinati), `dime/culla-v.js` (più parti affiancate). In testa al file, un commento dice che cosa mostra il foglio e come sono orientati i pezzi.
  - `nome`: la forma e la misura principale. `descrizione`: una frase con le misure che distinguono la dima.
  - Pezzi in legno: `tavola`. Tondi, viti, pomelli: `tondo`. Profili e sagome: `contorno`; quelli che tornano in più dime stanno in `dime/ferramenta.js` (`contornoL`, `specchia`, `contornoManiglia`).
  - Materiali: `multistrato` (predefinito), `legno`, `legnoScuro`, `alluminio`, `acciaio`, `acrilico`, `plastica`, `rosso`.
  - Ferramenta semplificata con `ferramenta: true` e misure indicative; i doppioni `nascosto: true`.
  - Parti che il foglio disegna separate: affiancate con `sposta`.
  - Una quota con `alt` deve dare la stessa misura nei due modi: i suoi due punti differiscono lungo un solo asse.
  - Note: che le misure vengono dal disegno; ogni misura stimata; ogni punto del disegno non interpretato.
- [ ] `node strumenti/registra.mjs <gruppo> <id> "<quote>"`: aggiunge la dima all'indice e le quote attese ai test.
- [ ] `strumenti/controlla.sh <cartella> <id>`: test verdi, poi confronto dell'anteprima PNG con il foglio: proporzioni, posizione di fori e asole, verso dei pezzi. Correggere finché coincidono.

A fine blocco: controllo nel browser delle pagine nuove (3D e, dove l'anteprima lasciava dubbi, le viste piane), commit con l'elenco dei fogli, push su `main`.

I blocchi B–F si possono affidare a un agente ciascuno; chi coordina rivede le anteprime, controlla nel browser e pubblica.

### Stato ed esecuzione notturna (3 dicembre 2026)

- Fatti: compito 0 (pubblicato) e foglio 1 (`guida-boccola`).
- Il foglio 2 è in bozza, fuori dal repository: `bozze/blocco-maniglia.js`. Va riportato in `dime/`, registrato nel gruppo `1–23` con `[70, 30, 3, 30, 30, 180, 30]` e controllato con l'anteprima.
- Su richiesta, il resto parte all'una di notte del 4 dicembre: tutti i fogli rimasti, in ordine di blocco, con push su `main` alla fine di ogni blocco senza chiedere conferma.
- Se il limite d'uso interrompe il lavoro, un richiamo orario lo fa ripartire: quali fogli mancano si legge da `dime/indice.js` (le sigle presenti) e da `git status` (lavoro non registrato).
- Le pagine dei fogli a 150 dpi stanno in una cartella temporanea della sessione. Se manca, si rifanno con `pdftoppm -r 150 -png "PDF/Le 100…/Combined 1-100 mm (A4).pdf" <cartella>/p`: la pagina N del combinato è l'N-esimo foglio in ordine di sigla.

### Esito (4 dicembre 2026)

- Tutti i 48 fogli sono modellati e pubblicati: 60 sigle distinte, 76 pagine, `node --test` verde (423 test).
- Fogli divisi in più pagine: 8, 9-14 (cinque oggetti), 15-23_3, 15-23_4, 15-23_5 (quattro), 48-54_3, 84 (tre), 95-100_2.
- `strumenti/registra.mjs` sbagliava sull'ultimo gruppo dell'elenco (nessuna riga vuota dopo): corretto.
- Le misure stimate e i punti non interpretati sono nelle `note` di ogni dima.

### Verifica finale

- [ ] `node --test` verde; `dime/indice.js` contiene 48 fogli nuovi (contare le sigle distinte: 60 in tutto).
- [ ] Home nel browser: tutte le miniature, filtro, credito. Sito pubblicato raggiungibile.
- [ ] Aggiornare `docs/superpowers/specs/2026-11-30-dime-3d-design.md` dove dice «dodici dime» e nella tabella dei file.
