# Dime 3D — visualizzatore web

## Scopo

Chi costruisce le dime per la fresa in multistrato deve capire come è fatto ogni pezzo e ricopiarne le misure. Il sito mostra ogni dima come modello 3D navigabile, con le quote in mm, senza installare software: si apre da un link, anche da telefono o iPad.

Si parte da una sola dima (la "dima a T" del disegno campione). Le altre si aggiungono quando arrivano i disegni originali.

## Vincoli

- Sito statico, senza passaggi di build, pubblicabile su GitHub Pages dalla radice del repository.
- Three.js incluso nel repository (`vendor/`), così il sito non dipende da CDN esterni.
- Interfaccia in italiano, usabile con mouse e con il dito.
- La registrazione della telefonata e le foto ricevute non entrano nel repository (`.gitignore`).

## Struttura

| File | Compito |
|---|---|
| `index.html` | Home: elenco delle dime, una scheda per ciascuna |
| `dima.html` | Pagina del visualizzatore; la dima si sceglie con `?d=<id>` |
| `dime/indice.js` | Elenco delle dime disponibili (id, nome, descrizione) |
| `dime/<id>.js` | Definizione di una dima: opzioni e funzione che restituisce pezzi e quote |
| `src/geometria.js` | Da un pezzo (rettangolo, fori, asole) a una geometria Three.js estrusa |
| `src/quote.js` | Disegno delle quote: linee di richiamo, linea di misura, etichetta |
| `src/visualizzatore.js` | Scena, camere, controlli, viste, esploso, evidenziazione |
| `src/pagina.js` | Collega il visualizzatore ai comandi della pagina e alla lista pezzi |
| `src/sagoma.js` | Sagoma frontale in SVG di una dima, per le schede della home |
| `src/home.js` | Costruisce le schede della home dall'elenco delle dime |
| `stile.css` | Stile comune alle due pagine |
| `test/*.test.js` | Verifiche numeriche con `node --test` |

## Formato di una dima

Ogni dima esporta `opzioni` (interruttori specifici, ad esempio "asola") e `costruisci(opzioni)`, che restituisce:

- `pezzi`: ciascuno con nome, larghezza, altezza, spessore, posizione, fori (`x`, `y`, `d` rispetto all'angolo in basso a sinistra del pezzo), eventuali asole dal bordo superiore al foro, direzione di esploso.
- `quote`: misure lineari tra due punti con direzione e distanza di scostamento; il testo è la distanza calcolata, salvo indicazione diversa. Ogni quota può essere legata a un pezzo, così lo segue nella vista esplosa.
- `note`: avvertenze mostrate in pagina (misure non quotate, ipotesi fatte).

Unità: mm. Assi: x verso destra, y verso l'alto, z verso chi guarda.

## Dima a T (campione)

- Base 200×70×9. Montante 70×200×9, a 50 mm dal bordo sinistro della base. Spessore totale 18 mm dove si sovrappongono.
- Foro passante Ø30 con centro a x=85, y=47 (attraversa entrambi i pezzi).
- Foro Ø20 nella base con centro a x=165, y=52.
- Entrambi i fori hanno il bordo superiore 8 mm sotto il filo superiore della base.
- Asola dal filo superiore della base al foro Ø20: larghezza non quotata nel disegno, stimata 6 mm. Opzione "con asola / senza asola", attiva di default, con nota in pagina.
- Il montante sta davanti alla base: la vista laterale del disegno è letta in proiezione del terzo angolo (uso giapponese). È un'ipotesi, dichiarata nelle note.

## Funzioni della pagina

- Rotazione, zoom e spostamento con mouse o dito.
- Viste: 3D (prospettica), Fronte, Lato, Sopra (ortogonali).
- Quote mostrate o nascoste con un interruttore.
- Cursore "esploso" che separa i pezzi lungo z.
- Lista pezzi con misure di taglio e posizione dei fori; toccando un pezzo lo si evidenzia.
- Interruttori delle opzioni della dima.

## Errori

- `?d=` mancante o sconosciuto: messaggio con link alla home.
- WebGL non disponibile: messaggio al posto del modello; la lista pezzi resta leggibile.

## Verifica

- Test numerici: ingombro del modello (200×200×18), posizione e diametro dei fori, fori dentro i pezzi, testo di ogni quota uguale alla distanza tra i suoi punti.
- Controllo a vista nel browser, confrontando la vista Fronte e la vista Lato con il disegno campione.

## Fuori dallo scopo

- Esportazione STL/STEP, stampa 3D.
- La seconda dima della foto generata da ChatGPT (360×70 con braccio 250×70): manca il disegno originale.
- Pubblicazione su GitHub: si fa dopo, quando il risultato è approvato.
