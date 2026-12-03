// Home: una scheda per ogni dima, con la sigla del foglio e una miniatura 3D disegnata
// quando la scheda si avvicina allo schermo. Il campo di ricerca filtra le schede.
import { dime } from '../dime/indice.js';
import { corrisponde, etichettaFoglio } from './fogli.js';
import { creaMiniature } from './visualizzatore.js';

const elenco = document.querySelector('#elenco');
const cerca = document.querySelector('#cerca');
const nessuna = document.querySelector('#nessuna');

let miniatura = null;
try {
  miniatura = creaMiniature();
} catch (errore) {
  // Senza WebGL le schede restano utilizzabili, solo senza immagine.
  console.warn('Miniature non disponibili:', errore);
}

function disegna(figura, dima) {
  const predefinite = Object.fromEntries(dima.modulo.opzioni.map((o) => [o.id, o.predefinito]));
  const { pezzi } = dima.modulo.costruisci(predefinite);
  const immagine = document.createElement('img');
  immagine.src = miniatura(pezzi);
  immagine.alt = '';
  figura.append(immagine);
}

// Costruire settanta modelli all'apertura bloccherebbe la pagina: ciascuno aspetta il suo turno.
const inAttesa = new Map();
const osservatore =
  miniatura && 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (voci) => {
          for (const voce of voci) {
            if (!voce.isIntersecting) continue;
            osservatore.unobserve(voce.target);
            disegna(voce.target, inAttesa.get(voce.target));
            inAttesa.delete(voce.target);
          }
        },
        { rootMargin: '300px' },
      )
    : null;

const schede = dime.map((dima) => {
  const scheda = document.createElement('li');
  const collegamento = document.createElement('a');
  collegamento.className = 'scheda';
  collegamento.href = `dima.html?d=${encodeURIComponent(dima.id)}`;

  const figura = document.createElement('div');
  figura.className = 'scheda__figura';
  if (osservatore) {
    inAttesa.set(figura, dima);
    osservatore.observe(figura);
  } else if (miniatura) {
    disegna(figura, dima);
  }

  const foglio = document.createElement('span');
  foglio.className = 'foglio';
  foglio.textContent = etichettaFoglio(dima.foglio);
  const titolo = document.createElement('h2');
  titolo.append(foglio, ' ', dima.nome);
  const descrizione = document.createElement('p');
  descrizione.textContent = dima.descrizione;
  const invito = document.createElement('span');
  invito.className = 'scheda__invito';
  invito.textContent = 'Apri il modello 3D →';

  collegamento.append(figura, titolo, descrizione, invito);
  scheda.append(collegamento);
  elenco.append(scheda);
  return { dima, scheda };
});

function filtra() {
  let visibili = 0;
  for (const { dima, scheda } of schede) {
    scheda.hidden = !corrisponde(dima, cerca.value);
    if (!scheda.hidden) visibili += 1;
  }
  nessuna.hidden = visibili > 0;
}

cerca.addEventListener('input', filtra);
filtra();
