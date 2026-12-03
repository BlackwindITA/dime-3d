// Sigle dei fogli della serie («24», «48-54_1»): etichetta, ordine e ricerca. Senza DOM.

/** Sigla come si legge a schermo: «48-54_1» → «48-54 · 1». */
export function etichettaFoglio(foglio) {
  return foglio.replace('_', ' · ');
}

function scomponi(foglio) {
  const [numeri, parte = '0'] = foglio.split('_');
  return [Number.parseInt(numeri, 10), Number(parte)];
}

/** Ordine dei fogli: per primo numero della sigla, poi per parte. */
export function confrontaFogli(a, b) {
  const [numeroA, parteA] = scomponi(a);
  const [numeroB, parteB] = scomponi(b);
  return numeroA - numeroB || parteA - parteB;
}

/** Testo ridotto a ciò che conta in una ricerca: minuscole, senza accenti, spazi singoli. */
export function normalizza(testo) {
  return testo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Vero se ogni parola cercata compare nella sigla, nel nome o nella descrizione della dima. */
export function corrisponde(dima, ricerca) {
  const testo = normalizza(`${dima.foglio} ${etichettaFoglio(dima.foglio)} ${dima.nome} ${dima.descrizione}`);
  return normalizza(ricerca)
    .split(' ')
    .every((parola) => testo.includes(parola));
}
