// Elenco delle dime disponibili. Per aggiungerne una: creare dime/<id>.js e aggiungerla qui.
import * as dimaT from './dima-t.js';

export const dime = [dimaT].map((modulo) => ({
  id: modulo.id,
  nome: modulo.nome,
  descrizione: modulo.descrizione,
  modulo,
}));

export const trovaDima = (id) => dime.find((d) => d.id === id);
