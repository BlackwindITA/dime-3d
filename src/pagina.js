// Pagina di una dima: collega il visualizzatore ai comandi, alla lista pezzi e alle note.
import { trovaDima } from '../dime/indice.js';
import { etichettaFoglio } from './fogli.js';
import { formattaMisura } from './quote.js';
import { creaVisualizzatore } from './visualizzatore.js';

const $ = (selettore) => document.querySelector(selettore);

function elemento(tag, attributi = {}, ...figli) {
  const e = document.createElement(tag);
  for (const [chiave, valore] of Object.entries(attributi)) {
    if (chiave === 'class') e.className = valore;
    else e.setAttribute(chiave, valore);
  }
  e.append(...figli);
  return e;
}

function mostraErrore(titolo, testo) {
  $('#banco').hidden = true;
  const avviso = $('#avviso');
  avviso.hidden = false;
  avviso.replaceChildren(
    elemento('h2', {}, titolo),
    elemento('p', {}, testo),
    elemento('a', { href: './', class: 'bottone' }, 'Vai all\'elenco delle dime'),
  );
}

const mm = (valore) => formattaMisura(valore);

function righeForo(foro) {
  if (foro.muto) return [];
  if (foro.testo) return [foro.testo];
  const righe = [`Foro Ø${mm(foro.d)}: centro a ${mm(foro.x)} mm da sinistra e ${mm(foro.y)} mm dal basso.`];
  if (foro.asola) {
    const circa = foro.asola.stimata ? 'circa ' : '';
    const stimata = foro.asola.stimata ? ' (misura stimata)' : '';
    righe.push(
      foro.asola.testo ??
        `Asola larga ${circa}${mm(foro.asola.larghezza)} mm dal foro Ø${mm(foro.d)} al bordo${stimata}.`,
    );
  }
  return righe;
}

function schedaPezzo(pezzo, suSelezione) {
  const righe = [
    ...(pezzo.fori ?? []).flatMap(righeForo),
    ...(pezzo.dettagli ?? []),
    ...(pezzo.montaggio ? [pezzo.montaggio] : []),
  ];
  const misure = pezzo.misure ?? `${mm(pezzo.l)} × ${mm(pezzo.h)} × ${mm(pezzo.s)} mm`;
  const bottone = elemento(
    'button',
    { type: 'button', class: 'pezzo', 'aria-pressed': 'false', 'data-pezzo': pezzo.id },
    elemento('span', { class: 'pezzo__nome' }, pezzo.nome),
    elemento('span', { class: 'pezzo__misure' }, misure),
    elemento('ul', { class: 'pezzo__dettagli' }, ...righe.map((r) => elemento('li', {}, r))),
  );
  bottone.addEventListener('click', () => suSelezione(pezzo.id));
  return elemento('li', {}, bottone);
}

function avvia() {
  const idDima = new URLSearchParams(location.search).get('d');
  const dima = idDima && trovaDima(idDima);
  if (!dima) {
    mostraErrore('Dima non trovata', idDima ? `Non esiste una dima chiamata «${idDima}».` : 'Manca il nome della dima nell\'indirizzo.');
    return;
  }

  const foglio = etichettaFoglio(dima.foglio);
  document.title = `${foglio} · ${dima.nome} — Dime 3D`;
  $('#foglio').textContent = foglio;
  $('#foglio').title = `Foglio ${foglio} della serie`;
  $('#foglio').hidden = false;
  $('#titolo').textContent = dima.nome;
  $('#descrizione').textContent = dima.descrizione;

  const scelte = Object.fromEntries(dima.modulo.opzioni.map((o) => [o.id, o.predefinito]));
  let visualizzatore = null;
  try {
    visualizzatore = creaVisualizzatore($('#tela'));
  } catch (errore) {
    console.error(errore);
    $('#tela').replaceChildren(
      elemento('p', { class: 'tela__errore' }, 'Questo dispositivo non riesce a mostrare il modello 3D. Le misure dei pezzi sono comunque qui sotto.'),
    );
    $('#comandi-scena').hidden = true;
  }

  let evidenziato = null;
  function seleziona(idPezzo) {
    evidenziato = evidenziato === idPezzo ? null : idPezzo;
    for (const b of document.querySelectorAll('.pezzo')) {
      b.setAttribute('aria-pressed', String(b.dataset.pezzo === evidenziato));
    }
    visualizzatore?.evidenzia(evidenziato);
  }

  function aggiorna() {
    const modello = dima.modulo.costruisci(scelte);
    visualizzatore?.mostra(modello);
    // I pezzi `nascosto` sono doppioni (la seconda vite, il secondo pomello): stanno nel modello ma non in elenco.
    const inElenco = modello.pezzi.filter((p) => !p.nascosto);
    const daTagliare = inElenco.filter((p) => !p.ferramenta);
    const ferramenta = inElenco.filter((p) => p.ferramenta);
    $('#pezzi').replaceChildren(...daTagliare.map((p) => schedaPezzo(p, seleziona)));
    $('#ferramenta').replaceChildren(...ferramenta.map((p) => schedaPezzo(p, seleziona)));
    $('#ferramenta').hidden = $('#t-ferramenta').hidden = ferramenta.length === 0;
    for (const b of document.querySelectorAll('.pezzo')) {
      b.setAttribute('aria-pressed', String(b.dataset.pezzo === evidenziato));
    }
    $('#note').replaceChildren(...modello.note.map((n) => elemento('li', {}, n)));
  }

  // Opzioni proprie della dima (per esempio l'asola).
  $('#opzioni').replaceChildren(
    ...dima.modulo.opzioni.map((o) => {
      const casella = elemento('input', { type: 'checkbox', id: `opzione-${o.id}` });
      casella.checked = scelte[o.id];
      casella.addEventListener('change', () => {
        scelte[o.id] = casella.checked;
        aggiorna();
      });
      return elemento('label', { class: 'interruttore', for: casella.id }, casella, elemento('span', {}, o.etichetta));
    }),
  );

  for (const bottone of document.querySelectorAll('[data-vista]')) {
    bottone.addEventListener('click', () => {
      visualizzatore?.impostaVista(bottone.dataset.vista);
      for (const b of document.querySelectorAll('[data-vista]')) {
        b.setAttribute('aria-pressed', String(b === bottone));
      }
    });
  }

  $('#quote').addEventListener('change', (evento) => visualizzatore?.impostaQuote(evento.target.checked));

  const cursore = $('#esploso');
  const aggiornaEsploso = () => {
    $('#esploso-valore').textContent = Number(cursore.value) === 0 ? 'montata' : `${cursore.value} mm`;
    visualizzatore?.impostaEsploso(Number(cursore.value));
  };
  cursore.addEventListener('input', aggiornaEsploso);

  aggiorna();
  aggiornaEsploso();
}

avvia();
