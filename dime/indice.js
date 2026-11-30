// Elenco delle dime disponibili, nell'ordine dei disegni.
// Per aggiungerne una: creare dime/<id>.js e aggiungerla qui.
import * as dimaT from './dima-t.js';
import * as dima45 from './dima-45.js';
import * as guida600 from './guida-600.js';
import * as piastraAsola from './piastra-asola.js';
import * as tavola400 from './tavola-400.js';
import * as piastraAcrilico from './piastra-acrilico.js';

export const dime = [dimaT, dima45, guida600, piastraAsola, tavola400, piastraAcrilico].map((modulo) => ({
  id: modulo.id,
  nome: modulo.nome,
  descrizione: modulo.descrizione,
  modulo,
}));

export const trovaDima = (id) => dime.find((d) => d.id === id);
