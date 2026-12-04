// Profili e ferramenta che tornano in più dime: contorni da estrudere e pezzi già fatti, in mm.
import { tavola, tondo } from './aiuti.js';

/** Sezione di un profilo a L con l'angolo in (0, 0): un lato lungo `a` su x, l'altro `b` su y, spessore `s`. */
export function contornoL(a, b, s) {
  return [[0, 0], [a, 0], [a, s], [s, s], [s, b], [0, b]];
}

/** Specchia un contorno dentro il rettangolo l × h (su x, su y o su entrambi), tenendone il verso. */
export function specchia(contorno, { l, h }) {
  const punti = contorno.map(([x, y]) => [l === undefined ? x : l - x, h === undefined ? y : h - y]);
  return (l === undefined) === (h === undefined) ? punti : punti.reverse();
}

/**
 * Maniglia a ponte vista di fronte: lunga `l`, alta `h`, con due piedi larghi `piede`
 * e l'impugnatura spessa `spessore`. Le spalle sono smussate.
 */
export function contornoManiglia(l, h, piede = 24, spessore = 7) {
  const smusso = Math.min(8, h / 4);
  return [
    [0, 0], [piede, 0], [piede, h - spessore], [l - piede, h - spessore], [l - piede, 0], [l, 0],
    [l - smusso, h - smusso], [l - 2 * smusso, h], [2 * smusso, h], [smusso, h - smusso],
  ];
}

/** Esagono di una testa di vite o di un dado, centrato in (0, 0): `chiave` è la misura tra due facce opposte. */
export function contornoEsagono(chiave) {
  const raggio = chiave / Math.sqrt(3);
  return Array.from({ length: 6 }, (_, i) => {
    const angolo = Math.PI / 6 + (i * Math.PI) / 3;
    return [raggio * Math.cos(angolo), raggio * Math.sin(angolo)];
  });
}

/** Rettangolo con gli angoli tondi di raggio `r`, tra (x0, y0) e (x1, y1): una finestra o una piastrina. */
export function rettangoloTondo(x0, y0, x1, y1, r, passi = 8) {
  const centri = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]];
  return centri.flatMap(([cx, cy, inizio]) =>
    Array.from({ length: passi + 1 }, (_, i) => {
      const angolo = ((inizio + (i * 90) / passi) * Math.PI) / 180;
      return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
    }),
  );
}

/**
 * Sezione di una guida a T (profilo a C in alluminio) con l'angolo in (0, 0): larga `larghezza`
 * su x, profonda `profondita` su y, con la gola aperta in alto (a y = profondita) larga `gola`.
 * `parete` è lo spessore di fianchi e labbri, `fondo` quello del fondo.
 */
export function contornoGuidaT(larghezza, profondita, { gola = larghezza / 2, parete = 2, fondo = 2.5 } = {}) {
  const labbro = (larghezza - gola) / 2;
  return [
    [0, 0], [larghezza, 0], [larghezza, profondita], [larghezza - labbro, profondita],
    [larghezza - labbro, profondita - parete], [larghezza - parete, profondita - parete], [larghezza - parete, fondo],
    [parete, fondo], [parete, profondita - parete], [labbro, profondita - parete], [labbro, profondita], [0, profondita],
  ];
}

/** Pomello a stella visto di fronte, centrato in (0, 0): diametro `d` sulle punte, `punte` lobi tondi. */
export function contornoPomelloAStella(d, punte = 7, passi = 18) {
  const raggio = d / 2;
  return Array.from({ length: punte * passi }, (_, i) => {
    const angolo = (i / (punte * passi)) * Math.PI * 2;
    const r = raggio * (0.86 + 0.14 * Math.cos(punte * angolo));
    return [r * Math.cos(angolo), r * Math.sin(angolo)];
  });
}

/**
 * Strati, dal basso, di una piastra spessa `spessore` con una gola tonda sotto un bordo: un quarto
 * di cerchio di raggio `raggio` col centro sullo spigolo inferiore, reso a gradini alti `passo`.
 * `taglio(rientro)` dà l'anello da togliere allo strato in cui la gola rientra di `rientro` mm dal
 * bordo; `livelli` sono altre altezze a cui dividere gli strati (il fondo di una sede, di un foro
 * cieco) e `completa(strato, inizio, fine)` vi aggiunge fori e sedi.
 */
export function stratiConGola(spessore, raggio, taglio, { livelli = [], passo = 1, completa = (strato) => strato } = {}) {
  const gradini = Array.from({ length: Math.floor(raggio / passo) + 1 }, (_, k) => k * passo);
  const confini = [...new Set([0, ...gradini, raggio, ...livelli, spessore])].filter((y) => y <= spessore).sort((m, n) => m - n);
  return confini.slice(1).map((fine, i) => {
    const inizio = confini[i];
    const mezzo = (inizio + fine) / 2;
    const strato = { s: fine - inizio };
    if (mezzo < raggio) strato.tagli = [taglio(Math.sqrt(raggio ** 2 - mezzo ** 2))];
    return completa(strato, inizio, fine);
  });
}

// --- Pezzi orientati -------------------------------------------------------------------------

const inRadianti = (gradi) => (gradi * Math.PI) / 180;
const inGradi = (radianti) => Math.round(((radianti * 180) / Math.PI) * 1e6) / 1e6 + 0;
const perVettore = (m, p) => m.map((riga) => riga[0] * p[0] + riga[1] * p[1] + riga[2] * p[2]);
const perMatrice = (m, n) => m.map((riga) => [0, 1, 2].map((j) => riga[0] * n[0][j] + riga[1] * n[1][j] + riga[2] * n[2][j]));
const vettoriale = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];

/** Matrice della rotazione `rot` di un pezzo: attorno a x, poi a y, poi a z (come in src/geometria.js). */
function matriceDaAngoli(rot) {
  const [a, b, c] = rot.map(inRadianti);
  const [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
  return [
    [cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa],
    [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa],
    [-sb, cb * sa, cb * ca],
  ];
}

/** L'inverso: gli angoli `rot` (gradi attorno a x, poi y, poi z) che danno la matrice di rotazione m. */
function angoliDaMatrice(m) {
  const sb = Math.max(-1, Math.min(1, -m[2][0]));
  // Con l'asse y a ±90° la rotazione attorno a x e quella attorno a z si confondono: tutta su z.
  if (Math.abs(sb) > 0.9999999) return [0, Math.asin(sb), Math.atan2(-m[0][1], m[1][1])].map(inGradi);
  return [Math.atan2(m[2][1], m[2][2]), Math.asin(sb), Math.atan2(m[1][0], m[0][0])].map(inGradi);
}

/**
 * Porta nell'assieme un pezzo descritto in un sistema suo: l'origine va in `origine`, l'asse y
 * lungo `su` e l'asse z lungo `davanti` (due direzioni perpendicolari, di lunghezza 1; l'asse x
 * viene di conseguenza). Con `su` in alto e `davanti` verso chi guarda il pezzo è solo spostato.
 */
export function orienta(pezzo, origine, su = [0, 1, 0], davanti = [0, 0, 1]) {
  const destra = vettoriale(su, davanti);
  const m = [0, 1, 2].map((i) => [destra[i], su[i], davanti[i]]);
  const pos = perVettore(m, pezzo.pos).map((v, i) => v + origine[i]);
  const dritto = su[1] === 1 && davanti[2] === 1;
  return { ...pezzo, rot: dritto ? pezzo.rot : angoliDaMatrice(perMatrice(m, matriceDaAngoli(pezzo.rot))), pos };
}

// --- Morsetto a leva -------------------------------------------------------------------------

/**
 * Misure indicative del morsetto a leva piccolo (quello del foglio 33). Nel sistema del morsetto
 * y si allontana dalla superficie d'appoggio e il braccio va verso −z:
 * - `piastra`: larga `l`, lunga `p` nel verso del braccio, spessa `s`;
 * - `supporto`: sopra la piastra, largo `l`, alto `h`, lungo `p`;
 * - `leva`: sopra il supporto, spostata di `versoIlBraccio`; l'impugnatura la prolunga;
 * - `braccio`: largo `l`, spesso `s`, a `y` dalla superficie, da `da` ad `a` mm dal centro del
 *   supporto; con `fessura: { larghezza, lunghezza }` è a forcella, aperto in punta;
 * - `vite` di pressione: a `dalSupporto` mm dal centro del supporto, da `y` in su per `lunghezza`;
 * - `tampone`: sotto la vite, verso la superficie.
 */
export const MORSETTO_A_LEVA = {
  piastra: { l: 36, p: 28, s: 3 },
  supporto: { l: 15, h: 20, p: 16 },
  leva: { l: 15, h: 26, p: 8, versoIlBraccio: 0 },
  impugnatura: { d: 12, lunghezza: 34 },
  braccio: { l: 10, s: 8, y: 13, da: 6, a: 38 },
  vite: { d: 6, y: 4, lunghezza: 32, dalSupporto: 32 },
  tampone: { d: 14, lunghezza: 12 },
};

/**
 * Morsetto a leva verticale, semplificato: piastra, supporto, leva con impugnatura rossa, braccio
 * e vite di pressione col tampone. `piede` è il punto della superficie d'appoggio sotto il centro
 * del supporto. Il morsetto si alza dalla superficie lungo `su` (predefinito: in alto) e il
 * braccio va lungo `braccio` (predefinito: verso dietro); `misure` cambia quelle predefinite,
 * una voce alla volta. Tutti i pezzi sono ferramenta; solo il primo ha un nome.
 */
export function morsettoALeva(idPezzo, piede, extra = {}, { su = [0, 1, 0], braccio = [0, 0, -1], misure = {} } = {}) {
  const m = { ...MORSETTO_A_LEVA, ...misure };
  const comune = { ferramenta: true, ...extra };
  const muto = { ...comune, nome: '', nascosto: true };
  const ySupporto = m.piastra.s;
  const yLeva = ySupporto + m.supporto.h;
  const yImpugnatura = yLeva + m.leva.h;
  const altezza = yImpugnatura + m.impugnatura.lunghezza;
  const zLeva = -m.leva.versoIlBraccio;
  const lBraccio = m.braccio.a - m.braccio.da;
  const fessura = m.braccio.fessura && [[
    [(m.braccio.l - m.braccio.fessura.larghezza) / 2, lBraccio - m.braccio.fessura.lunghezza],
    [(m.braccio.l + m.braccio.fessura.larghezza) / 2, lBraccio - m.braccio.fessura.lunghezza],
    [(m.braccio.l + m.braccio.fessura.larghezza) / 2, lBraccio + 1],
    [(m.braccio.l - m.braccio.fessura.larghezza) / 2, lBraccio + 1],
  ]];
  const davanti = braccio.map((v) => -v + 0);
  return [
    {
      ...tavola({ id: idPezzo, nome: 'Morsetto a leva verticale', l: m.piastra.l, h: m.piastra.p, s: m.piastra.s, piano: 'sopra', a: [-m.piastra.l / 2, 0, -m.piastra.p / 2], materiale: 'acciaio' }),
      ...comune,
      misure: extra.misure ?? `piastra circa ${m.piastra.l} × ${m.piastra.p} mm, alto circa ${altezza} mm`,
    },
    { ...tavola({ id: `${idPezzo}-supporto`, l: m.supporto.l, h: m.supporto.h, s: m.supporto.p, a: [-m.supporto.l / 2, ySupporto, -m.supporto.p / 2], materiale: 'acciaio' }), ...muto },
    { ...tavola({ id: `${idPezzo}-leva`, l: m.leva.l, h: m.leva.h, s: m.leva.p, a: [-m.leva.l / 2, yLeva, zLeva - m.leva.p / 2], materiale: 'acciaio' }), ...muto },
    { ...tondo({ id: `${idPezzo}-impugnatura`, d: m.impugnatura.d, lunghezza: m.impugnatura.lunghezza, centro: [0, yImpugnatura, zLeva], asse: 'y', materiale: 'rosso' }), ...muto },
    {
      ...tavola({ id: `${idPezzo}-braccio`, l: m.braccio.l, h: lBraccio, s: m.braccio.s, piano: 'sopra', a: [-m.braccio.l / 2, m.braccio.y, -m.braccio.a], materiale: 'acciaio' }),
      ...(fessura ? { tagli: fessura } : {}),
      ...muto,
    },
    { ...tondo({ id: `${idPezzo}-vite`, d: m.vite.d, lunghezza: m.vite.lunghezza, centro: [0, m.vite.y, -m.vite.dalSupporto], asse: 'y', materiale: 'acciaio' }), ...muto },
    { ...tondo({ id: `${idPezzo}-tampone`, d: m.tampone.d, lunghezza: m.tampone.lunghezza, centro: [0, m.vite.y - m.tampone.lunghezza, -m.vite.dalSupporto], asse: 'y', materiale: 'plastica' }), ...muto },
  ].map((pezzo) => orienta(pezzo, piede, su, davanti));
}
