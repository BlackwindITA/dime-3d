// Elenco delle dime disponibili, nell'ordine dei fogli della serie.
// Per aggiungerne una: creare dime/<id>.js e aggiungerla qui, nel gruppo del suo foglio.

// Fogli 1–23
import * as guidaBoccola from './guida-boccola.js';
import * as bloccoManiglia from './blocco-maniglia.js';

// Fogli 24–33

// Fogli 34–41

// Fogli 42–54

// Fogli 55–66

// Fogli 67–83
import * as dimaT from './dima-t.js';
import * as dima45 from './dima-45.js';
import * as guida600 from './guida-600.js';
import * as supportoCerniera from './supporto-cerniera.js';
import * as piastraAsola from './piastra-asola.js';
import * as tavola400 from './tavola-400.js';
import * as telaioH from './telaio-h.js';
import * as guida700 from './guida-700.js';
import * as banchetto320 from './banchetto-320.js';
import * as piastraAcrilico from './piastra-acrilico.js';
import * as battutaSquadra from './battuta-squadra.js';
import * as battuta45 from './battuta-45.js';
import * as listelloSagoma from './listello-sagoma.js';
import * as cullaV from './culla-v.js';

// Fogli 84–91

// Fogli 92–100

export const dime = [
  // 1–23
  guidaBoccola,
  bloccoManiglia,

  // 24–33

  // 34–41

  // 42–54

  // 55–66

  // 67–83
  dimaT,
  dima45,
  guida600,
  supportoCerniera,
  piastraAsola,
  tavola400,
  telaioH,
  guida700,
  banchetto320,
  piastraAcrilico,
  battutaSquadra,
  battuta45,
  listelloSagoma,
  cullaV,

  // 84–91

  // 92–100
].map((modulo) => ({
  id: modulo.id,
  foglio: modulo.foglio,
  nome: modulo.nome,
  descrizione: modulo.descrizione,
  modulo,
}));

export const trovaDima = (id) => dime.find((d) => d.id === id);
