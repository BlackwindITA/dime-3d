# Dime 3D — visualizzatore web

## Scopo

Chi costruisce le dime per la fresa in multistrato deve capire come è fatto ogni pezzo e ricopiarne le misure. Il sito mostra ogni dima come modello 3D navigabile, con le quote in mm, senza installare software: si apre da un link, anche da telefono o iPad.

Il sito contiene i 60 fogli della serie «100 trucchi» (YASUHIRO TV), in 76 pagine: i fogli con più oggetti indipendenti sono divisi in più pagine con la stessa sigla. I primi dodici disegni ricevuti (fogli 67–83) erano quattordici pagine; gli altri 48 fogli sono descritti in `2026-12-03-cento-trucchi-design.md`.

## Vincoli

- Sito statico, senza passaggi di build, pubblicabile su GitHub Pages dalla radice del repository.
- Three.js e la libreria di ritaglio dei poligoni sono inclusi nel repository (`vendor/`), così il sito non dipende da CDN esterni.
- Interfaccia in italiano, usabile con mouse e con il dito.
- La registrazione della telefonata e le foto ricevute non entrano nel repository (`.gitignore`).

## Struttura

| File | Compito |
|---|---|
| `index.html` | Home: elenco delle dime, una scheda per ciascuna |
| `dima.html` | Pagina del visualizzatore; la dima si sceglie con `?d=<id>` |
| `dime/indice.js` | Elenco delle dime disponibili, nell'ordine dei fogli della serie, a gruppi |
| `dime/<id>.js` | Definizione di una dima: sigla del foglio, nome, opzioni e funzione che restituisce pezzi, quote e note |
| `dime/aiuti.js` | Direzioni, tavole orientate sui tre piani, tondi, quote, spostamento di parti |
| `dime/fresa.js` | I quattro fori per la base della fresa, comuni a più piastre |
| `dime/ferramenta.js` | Sagome e ferramenta che tornano in più dime: profili a L, maniglie, esagoni, guide a T, pomelli, morsetti a leva |
| `dime/accessori-barra.js` | Ciò che hanno in comune gli accessori del foglio 9-14; fori verticali a gradini in un profilo estruso |
| `src/geometria.js` | Da un pezzo (profilo, fori, asole, tagli, strati, rotazione) a geometria e spigoli |
| `src/quote.js` | Calcolo di una quota: linea di misura, linee di richiamo, tacche, etichetta |
| `src/visualizzatore.js` | Scena, materiali, camere, viste, esploso, evidenziazione, miniature |
| `src/pagina.js` | Collega il visualizzatore ai comandi della pagina, alla lista pezzi e alle note |
| `src/fogli.js` | Sigle dei fogli: etichetta, ordine, ricerca (senza DOM) |
| `src/home.js` | Costruisce le schede della home, con la sigla, il filtro e una miniatura 3D per dima, creata quando la scheda entra nello schermo |
| `stile.css` | Stile comune alle due pagine |
| `test/*.test.js` | Verifiche numeriche con `node --test` |
| `test/quote-del-disegno.js` | Per ogni dima, le quote scritte sul foglio: il modello deve riportarle tutte, una volta sola |
| `strumenti/` | `registra.mjs` aggiunge una dima all'indice e ai test; `anteprima.mjs` e `controlla.sh` ne disegnano le viste a fil di ferro, da confrontare col foglio |

## Formato di una dima

Ogni dima esporta `id`, `foglio` (la sigla del foglio da cui viene), `nome`, `descrizione`, `opzioni` (interruttori specifici, ad esempio "asola") e `costruisci(opzioni)`, che restituisce:

- `pezzi`: ciascuno è un profilo piano estruso. Il profilo è un rettangolo `l` × `h` o un `contorno` libero, a cui si tolgono `fori` (con eventuale `asola` verso il bordo o chiusa), `asole` e `tagli`. Lo spessore è `s`, oppure più `strati` sovrapposti quando una lavorazione toglie materiale solo per parte dello spessore (scanalature, finestre). `rot` e `pos` lo orientano e lo collocano; `esploso` è la direzione in cui si allontana.
- Altri campi del pezzo: `materiale` (multistrato, legno, legnoScuro, alluminio, acciaio, acrilico, plastica, rosso), `ferramenta` (va nell'elenco a parte), `nascosto` (doppione non elencato), `misure`, `dettagli` e `montaggio` (testi dell'elenco).
- `quote`: misure lineari tra due punti, con direzione e distanza di scostamento; il testo è la distanza calcolata, salvo indicazione diversa. Ogni quota è legata a un pezzo, che segue nella vista esplosa, e può avere uno scostamento alternativo (`alt`) per le viste in cui quello principale è di taglio. Le misure non scritte nel disegno sono marcate `stimata`.
- `note`: avvertenze mostrate in pagina (misure stimate, ipotesi fatte, punti del disegno non interpretati).

Unità: mm. Assi: x verso destra, y verso l'alto, z verso chi guarda.

## Dima a T (campione)

- Base 200×70×9. Montante 70×200×9, a 50 mm dal bordo sinistro della base. Spessore totale 18 mm dove si sovrappongono.
- Foro passante Ø30 con centro a x=85, y=47 (attraversa entrambi i pezzi).
- Foro Ø20 nella base con centro a x=165, y=52.
- Entrambi i fori hanno il bordo superiore 8 mm sotto il filo superiore della base.
- Asola dal filo superiore della base al foro Ø20: larghezza non quotata nel disegno, stimata 6 mm. Opzione "con asola / senza asola", attiva di default, con nota in pagina.
- Il montante sta davanti alla base: la vista laterale è in proiezione del terzo angolo, come confermano gli altri disegni della serie.

## Funzioni della pagina

- Rotazione, zoom e spostamento con mouse o dito.
- Viste: 3D (prospettica), Fronte, Lato, Sopra (ortogonali).
- Quote mostrate o nascoste con un interruttore.
- Cursore "esploso" che separa i pezzi lungo z.
- Lista pezzi con misure di taglio e posizione dei fori, e a parte la ferramenta; toccando un pezzo resta in vista solo quello, con le sue quote.
- Interruttori delle opzioni della dima.

## Errori

- `?d=` mancante o sconosciuto: messaggio con link alla home.
- WebGL non disponibile: messaggio al posto del modello; la lista pezzi resta leggibile.

## Verifica

- Test numerici del motore: volumi con fori, asole, contorni liberi e scanalature; rotazioni; ingombri.
- Per ogni dima: i pezzi si costruiscono, le quote puntano a pezzi esistenti e coincidono con quelle scritte sul disegno, ricopiate a mano in `test/dime.test.js`.
- Controllo a vista nel browser delle viste 3D, Fronte, Lato e Sopra, confrontate coi disegni.

## Fuori dallo scopo

- Esportazione STL/STEP, stampa 3D.
- Svasature, filettature e viti di fissaggio: sono descritte nei testi, non modellate.
