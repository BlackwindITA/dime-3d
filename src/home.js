// Home: una scheda per ogni dima, con una miniatura 3D disegnata al momento.
import { dime } from '../dime/indice.js';
import { creaMiniature } from './visualizzatore.js';

const elenco = document.querySelector('#elenco');

let miniatura = null;
try {
  miniatura = creaMiniature();
} catch (errore) {
  // Senza WebGL le schede restano utilizzabili, solo senza immagine.
  console.warn('Miniature non disponibili:', errore);
}

for (const dima of dime) {
  const predefinite = Object.fromEntries(dima.modulo.opzioni.map((o) => [o.id, o.predefinito]));
  const { pezzi } = dima.modulo.costruisci(predefinite);

  const scheda = document.createElement('li');
  const collegamento = document.createElement('a');
  collegamento.className = 'scheda';
  collegamento.href = `dima.html?d=${encodeURIComponent(dima.id)}`;

  const figura = document.createElement('div');
  figura.className = 'scheda__figura';
  if (miniatura) {
    const immagine = document.createElement('img');
    immagine.src = miniatura(pezzi);
    immagine.alt = '';
    figura.append(immagine);
  }

  const titolo = document.createElement('h2');
  titolo.textContent = dima.nome;
  const descrizione = document.createElement('p');
  descrizione.textContent = dima.descrizione;
  const invito = document.createElement('span');
  invito.className = 'scheda__invito';
  invito.textContent = 'Apri il modello 3D →';

  collegamento.append(figura, titolo, descrizione, invito);
  scheda.append(collegamento);
  elenco.append(scheda);
}
