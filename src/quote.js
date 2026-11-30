// Calcolo di una quota lineare: solo numeri, nessuna dipendenza dal disegno 3D.
//
// Una quota misura la distanza tra i punti `a` e `b` e si disegna scostata dal pezzo
// nella direzione `dir`. Se i due punti non sono allineati, conta solo la componente
// perpendicolare a `dir`, come in un disegno tecnico.

const STACCO = 2; // mm tra il punto misurato e l'inizio della linea di richiamo
const SPORGENZA = 3; // mm di linea di richiamo oltre la linea di misura
const TACCA = 4; // mm di lunghezza della tacca a 45° sugli estremi

const somma = (p, q) => p.map((v, i) => v + q[i]);
const differenza = (p, q) => p.map((v, i) => v - q[i]);
const per = (p, k) => p.map((v) => v * k);
const scalare = (p, q) => p.reduce((s, v, i) => s + v * q[i], 0);
const lunghezza = (p) => Math.sqrt(scalare(p, p));
const pulisci = (p) => p.map((v) => Math.round(v * 1e6) / 1e6 + 0);

/** Scrive una misura in mm all'italiana, senza decimali inutili. */
export function formattaMisura(mm) {
  return String(Math.round(mm * 10) / 10).replace('.', ',');
}

/**
 * @param q { a, b, dir, dist, spostaTesto?, staccoTesto?, testo?, prefisso? }
 *   spostaTesto sposta l'etichetta lungo la linea di misura, staccoTesto la porta oltre.
 * @returns {{
 *   misura: number, testo: string, verso: number[],
 *   linea: number[][], richiami: number[][][], tacche: number[][][], etichetta: number[]
 * }}
 */
export function calcolaQuota(q) {
  const dir = per(q.dir, 1 / lunghezza(q.dir));
  const ab = differenza(q.b, q.a);
  const trasversale = differenza(ab, per(dir, scalare(ab, dir)));
  const misura = Math.round(lunghezza(trasversale) * 1e6) / 1e6;
  const verso = per(trasversale, 1 / lunghezza(trasversale));

  // Gli estremi della linea di misura stanno allo stesso livello lungo `dir`.
  const quotaA = scalare(q.a, dir);
  const quotaB = scalare(q.b, dir);
  const livello = Math.max(quotaA, quotaB) + q.dist;
  const a1 = somma(q.a, per(dir, livello - quotaA));
  const b1 = somma(q.b, per(dir, livello - quotaB));

  const richiamo = (punto, estremo) => [
    somma(punto, per(dir, STACCO)),
    somma(estremo, per(dir, SPORGENZA)),
  ];
  const diagonale = per(somma(verso, dir), TACCA / 2 / Math.SQRT2);
  const tacca = (estremo) => [differenza(estremo, diagonale), somma(estremo, diagonale)];

  const centro = per(somma(a1, b1), 0.5);
  const etichetta = somma(
    somma(centro, per(verso, q.spostaTesto ?? 0)),
    per(dir, q.staccoTesto ?? 0),
  );

  return {
    misura,
    testo: q.testo ?? `${q.prefisso ?? ''}${formattaMisura(misura)}`,
    verso: pulisci(verso),
    linea: [pulisci(a1), pulisci(b1)],
    richiami: [richiamo(q.a, a1), richiamo(q.b, b1)].map((r) => r.map(pulisci)),
    tacche: [tacca(a1), tacca(b1)].map((t) => t.map(pulisci)),
    etichetta: pulisci(etichetta),
  };
}
