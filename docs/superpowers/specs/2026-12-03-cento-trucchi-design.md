# I fogli dei «100 trucchi» — estensione del sito

## Scopo

La cartella `PDF/Le 100 migliori trucchi…` contiene i 60 fogli della serie di YASUHIRO TV. Dodici (dal 67 all'83) sono già sul sito, in quattordici pagine. Questo lavoro aggiunge gli altri 48 e adatta la home a una settantina di schede.

Il formato delle dime, il motore e i vincoli restano quelli di `2026-11-30-dime-3d-design.md`.

## Fogli da modellare

| Blocco | Fogli |
|---|---|
| A | 1, 2, 8, 9-14, 15-23_1, 15-23_2, 15-23_3, 15-23_4, 15-23_5 |
| B | 24, 26, 27, 28, 30, 31, 32, 33 |
| C | 34, 35, 36, 37, 38, 39, 40, 41 |
| D | 42, 43, 44, 45, 46-47, 48-54_1, 48-54_2, 48-54_3 |
| E | 55-57, 60, 62-63, 65-66, 84, 86, 87-91_1, 87-91_2, 87-91_3 |
| F | 92, 93-94, 95-100_1, 95-100_2, 95-100_3, 95-100_4 |

Gli ultimi quattro file si chiamano `96-100_*` ma il riquadro sul foglio dice `95-100_*`: vale il riquadro.

## Pagine e nomi

- Una pagina per foglio. Gli oggetti che il foglio disegna separati stanno affiancati, spostati con `sposta` perché non si coprano.
- Un foglio si divide in più pagine quando contiene oggetti indipendenti e l'insieme non si legge. Sono già decisi il 9-14 (sei fermi) e l'84 (tre tavole); per gli altri si decide modellando.
- I fogli non hanno titoli. Il nome di ogni dima descrive la forma («Squadra a T 280»). La descrizione dice l'uso solo quando il disegno lo rende evidente.
- Ogni modulo esporta `foglio`, la sigla del riquadro (`'24'`, `'48-54_1'`). A schermo il trattino basso diventa « · »: «48-54 · 1». Più pagine dello stesso foglio hanno la stessa sigla.
- Le quattordici pagine attuali ricevono la loro sigla:

| Dima | Foglio |
|---|---|
| dima-t | 67 |
| dima-45 | 68 |
| guida-600 | 69 |
| supporto-cerniera | 70 |
| piastra-asola | 71-72 |
| tavola-400 | 73-75_1 |
| telaio-h | 73-75_2 |
| guida-700 | 76 |
| banchetto-320 | 77 |
| piastra-acrilico | 78-82_1 |
| battuta-squadra, battuta-45, listello-sagoma | 78-82_2 |
| culla-v | 83 |

- Gli `id` attuali non cambiano: i collegamenti già condivisi restano validi.
- `dime/indice.js` elenca le dime in ordine di foglio. Un test controlla che l'ordine sia rispettato.

## Home

- La scheda mostra la sigla del foglio prima del nome; la pagina della dima la mostra nel titolo.
- Campo di ricerca sopra l'elenco: filtra per sigla, nome e descrizione, senza distinguere maiuscole e accenti. Se non resta nessuna scheda compare «Nessuna dima trovata».
- Il modello e la miniatura di una scheda si costruiscono quando la scheda si avvicina allo schermo (`IntersectionObserver`), non tutti all'apertura.
- In fondo alla pagina: «Disegni originali: YASUHIRO TV, Le 100 migliori trucchi per utensili da falegnameria». Senza collegamento, finché non c'è l'indirizzo del video.

## Modelli

- Le quote scritte sul foglio compaiono tutte nel modello, una volta sola anche se il foglio le ripete in più viste.
- Ciò che il foglio non quota è `stimata`, con una nota in pagina.
- Ferramenta in forma semplificata, marcata `ferramenta`, con misure indicative: morsetti a leva, guide lineari, maniglie, cerniere, molle, viti, pomelli. I profili in alluminio quotati sono pezzi normali, in materiale `alluminio`.
- I pezzi che i disegni colorano di rosso usano un materiale nuovo, `rosso`; maniglie e pomelli scuri usano `plastica`. Sono le uniche aggiunte previste al visualizzatore. Le linee rosse di taglio non si modellano: le descrive una nota.
- Per il resto il motore non cambia. Se un foglio richiede una funzione nuova, la modifica è la più piccola possibile e ha il suo test.

## Verifica

- `test/dime.test.js` resta il controllo comune. Le quote attese passano in `test/quote-del-disegno.js`, una voce per dima.
- Per ogni blocco: `node --test` verde, poi controllo a vista nel browser delle viste 3D, Fronte, Lato e Sopra contro il PDF.
- Home: il filtro e l'ordine dei fogli hanno test sulla parte senza DOM (normalizzazione del testo, confronto delle sigle).

## Ordine dei lavori

1. Sigle dei fogli, home (ricerca, miniature differite, credito), spostamento delle quote attese. Commit e push.
2. Blocchi da A a F. Dopo ciascuno: test, controllo a vista, commit e push su `main`, che aggiorna il sito.

I PDF restano fuori dal repository (`.gitignore`).

## Fuori dallo scopo

- I numeri della serie che non hanno un foglio (3–7, 25, 29, 58–59, 61, 64, 85).
- Spiegare a cosa serve ogni trucco: lo mostra il video.
- Raggruppare la home per categorie.
