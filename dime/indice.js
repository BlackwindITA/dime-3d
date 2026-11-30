// Elenco delle dime disponibili, nell'ordine dei disegni.
// Per aggiungerne una: creare dime/<id>.js e aggiungerla qui.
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

export const dime = [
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
].map((modulo) => ({
  id: modulo.id,
  nome: modulo.nome,
  descrizione: modulo.descrizione,
  modulo,
}));

export const trovaDima = (id) => dime.find((d) => d.id === id);
