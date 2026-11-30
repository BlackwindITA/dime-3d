// Home: una scheda per ogni dima, con la sagoma frontale.
import { dime } from '../dime/indice.js';
import { sagomaFrontale } from './sagoma.js';

const elenco = document.querySelector('#elenco');

for (const dima of dime) {
  const predefinite = Object.fromEntries(dima.modulo.opzioni.map((o) => [o.id, o.predefinito]));
  const { pezzi } = dima.modulo.costruisci(predefinite);

  const scheda = document.createElement('li');
  const collegamento = document.createElement('a');
  collegamento.className = 'scheda';
  collegamento.href = `dima.html?d=${encodeURIComponent(dima.id)}`;

  const figura = document.createElement('div');
  figura.className = 'scheda__figura';
  // La sagoma è generata qui dai numeri della dima: non contiene testo esterno.
  figura.innerHTML = sagomaFrontale(pezzi);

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
