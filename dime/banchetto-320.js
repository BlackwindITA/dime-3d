// Banchetto 320 × 135 — piano in due strati da 9 con canale e asola, su gamba, fianco corto e
// pannello posteriore da 30 mm (vista dall'alto e quattro viste: sinistra, fronte, destra, retro).
//
// x: larghezza (0–320). y: altezza da terra (piano da 320 a 338). z: profondità, il retro a 0 e
// il davanti a 135. Il pannello da 30 è sul retro, sotto il listello largo 30.
import { DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'banchetto-320';
export const foglio = '77';
export const nome = 'Banchetto 320 × 135';
export const descrizione = 'Piano 320 × 135 in due strati da 9 con canale largo 90 e asola, su una gamba alta 320, un fianco corto e un pannello posteriore.';

export const opzioni = [];

const L = 320;
const P = 135;
const S = 9;
const H = 320; // da terra al sotto del piano
const TAVOLA = 30; // spessore di gamba, fianco e pannello
const CORPO = 90; // profondità di gamba e fianco, pari al canale
const ALTEZZA_CORTA = 110;
const ASOLA = { larghezza: 5, da: 35, a: 285 }; // non quotata: stimata
const BARRA = { d: 6, dalPiano: 35 };

export function costruisci() {
  const ySotto = H; // 320
  const yMezzo = H + S; // 329
  const ySopra = H + S * 2; // 338
  const zCorpo = TAVOLA; // il corpo va da z = 30 a z = 120
  const zAsse = zCorpo + CORPO / 2; // 75
  const yAsse = ySopra - BARRA.dalPiano; // 303
  const xSx = 30;
  const xDx = L - 30; // 290
  const yCorto = H - ALTEZZA_CORTA; // 210

  const foroBarra = (yLocale) => ({ x: CORPO / 2, y: yLocale, d: 7, testo: `Foro passante per la barra, a metà della profondità e a ${BARRA.dalPiano} mm dalla faccia superiore del piano.` });

  const pezzi = [
    {
      ...tavola({ id: 'piano', nome: 'Piano (strato inferiore)', l: L, h: P, s: S, piano: 'sopra', a: [0, ySotto, 0] }),
      // In pianta la y si misura dal davanti: il canale va da 15 a 105, l'asola è nel suo mezzo.
      asole: [{ da: [ASOLA.da, 15 + CORPO / 2], a: [ASOLA.a, 15 + CORPO / 2], larghezza: ASOLA.larghezza }],
      dettagli: [`Asola lunga al centro del canale, a 60 mm dal bordo davanti: circa ${ASOLA.larghezza} mm di larghezza, da circa ${ASOLA.da - 3} a ${ASOLA.a + 3} mm (stimata).`],
    },
    {
      ...tavola({ id: 'listello-davanti', nome: 'Listello davanti', l: L, h: 15, s: S, piano: 'sopra', a: [0, yMezzo, P - 15] }),
      esploso: [0, 1, 0],
      montaggio: 'Sopra il piano, a filo col bordo davanti.',
    },
    {
      ...tavola({ id: 'listello-dietro', nome: 'Listello dietro', l: L, h: 30, s: S, piano: 'sopra', a: [0, yMezzo, 0] }),
      esploso: [0, 1, 0],
      montaggio: 'Sopra il piano, a filo col bordo dietro. Tra i due listelli resta un canale largo 90 mm.',
    },
    {
      ...tavola({ id: 'gamba', nome: 'Gamba', l: CORPO, h: H, s: TAVOLA, piano: 'lato', a: [xDx - TAVOLA, 0, zCorpo] }),
      esploso: [0.5, 0, 0],
      fori: [foroBarra(yAsse)],
      montaggio: 'Sotto il canale, a 30 mm dal bordo destro del piano.',
    },
    {
      ...tavola({ id: 'fianco', nome: 'Fianco corto', l: CORPO, h: ALTEZZA_CORTA, s: TAVOLA, piano: 'lato', a: [xSx, yCorto, zCorpo] }),
      esploso: [-0.5, 0, 0],
      fori: [foroBarra(yAsse - yCorto)],
      montaggio: 'Sotto il canale, a 30 mm dal bordo sinistro del piano.',
    },
    {
      ...tavola({ id: 'pannello', nome: 'Pannello posteriore', l: xDx - xSx, h: ALTEZZA_CORTA, s: TAVOLA, a: [xSx, yCorto, 0] }),
      esploso: [0, 0, -1],
      dettagli: ['Quattro viti verso gamba e fianco, a circa 15 mm dai lati e 20 mm da sopra e da sotto (stimate).'],
      montaggio: 'Sul retro, sotto il listello dietro, contro le teste di gamba e fianco.',
    },
    {
      ...tondo({ id: 'barra', nome: 'Barra filettata', d: BARRA.d, lunghezza: xDx - xSx + 30, centro: [xSx - 15, yAsse, zAsse], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      misure: 'non quotata',
      dettagli: ['Nelle viste laterali del disegno si vede una barra (o vite lunga) che attraversa fianco e gamba: diametro e lunghezza non sono quotati, qui sono indicativi.'],
    },
    {
      ...tondo({ id: 'barra-testa', nome: '', d: 17, lunghezza: 6, centro: [xDx, yAsse, zAsse], asse: 'x', materiale: 'acciaio' }),
      ferramenta: true,
      nascosto: true,
    },
  ];

  const xQuoteZ = xDx; // le quote in profondità stanno sul fianco destro della gamba
  const quote = [
    // Piano: larghezza, profondità e i tre tratti (listello, canale, listello).
    quota('piano', [0, ySopra, P], [L, ySopra, P], SOPRA, 45, { alt: { dir: [0, 0, 1], dist: 40 } }),
    quota('listello-davanti', [L, ySopra, P], [L, ySopra, P - 15], DESTRA, 15, { staccoTesto: 9, alt: { dir: SOPRA, dist: 15 } }),
    quota('piano', [L, ySopra, P - 15], [L, ySopra, 30], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('listello-dietro', [L, ySopra, 30], [L, ySopra, 0], DESTRA, 15, { alt: { dir: SOPRA, dist: 15 } }),
    quota('piano', [L, ySopra, P], [L, ySopra, 0], DESTRA, 42, { alt: { dir: SOPRA, dist: 40 } }),
    // I due strati da 9.
    quota('piano', [0, ySotto, P], [0, yMezzo, P], SINISTRA, 20, { spostaTesto: -9 }),
    quota('listello-davanti', [0, yMezzo, P], [0, ySopra, P], SINISTRA, 20, { spostaTesto: 9 }),

    // Davanti, in basso: fianco, luce, gamba.
    quota('fianco', [xSx, yCorto, zCorpo + CORPO], [xSx + TAVOLA, yCorto, zCorpo + CORPO], SOTTO, yCorto + 25),
    quota('gamba', [xSx + TAVOLA, yCorto, zCorpo + CORPO], [xDx - TAVOLA, 0, zCorpo + CORPO], SOTTO, 25),
    quota('gamba', [xDx - TAVOLA, 0, zCorpo + CORPO], [xDx, 0, zCorpo + CORPO], SOTTO, 25),
    // Pannello posteriore.
    quota('pannello', [xSx, yCorto, 0], [xDx, yCorto, 0], SOTTO, yCorto + 55),
    quota('pannello', [xDx, ySotto, 0], [xDx, yCorto, 0], DESTRA, 60),
    quota('gamba', [xDx, ySotto, zCorpo], [xDx, 0, zCorpo], DESTRA, 90),

    // Asse della barra: altezza dal piano e posizione in profondità.
    quota('fianco', [xSx, ySopra, zCorpo + CORPO], [xSx, yAsse, zCorpo + CORPO], SINISTRA, 55),
    quota('piano', [xQuoteZ, 0, P], [xQuoteZ, 0, zCorpo + CORPO], SOTTO, 20, { staccoTesto: 9, alt: { dir: DESTRA, dist: 20 } }),
    quota('gamba', [xQuoteZ, 0, zCorpo + CORPO], [xQuoteZ, 0, zAsse], SOTTO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('gamba', [xQuoteZ, 0, zAsse], [xQuoteZ, 0, zCorpo], SOTTO, 20, { alt: { dir: DESTRA, dist: 20 } }),
    quota('pannello', [xQuoteZ, 0, zCorpo], [xQuoteZ, 0, 0], SOTTO, 20, { alt: { dir: DESTRA, dist: 20 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Nel disegno le viste laterali sono più larghe di quanto dicono le quote (corpo disegnato da 105 mm, quotato 45 + 45): qui valgono le quote, cioè 135 mm in tutto.',
    'La vista dall\'alto del disegno ha il listello largo 30 in basso; le quattro viste lo mostrano dal lato del pannello posteriore. Qui valgono le quattro viste.',
    'Nella vista frontale del disegno c\'è una linea a 80 mm sotto il piano, tra fianco e gamba, che non corrisponde a nessun pezzo quotato: non è modellata.',
    `L'asola del piano non è quotata: è disegnata in asse con la barra, larga circa ${ASOLA.larghezza} mm (stimata).`,
  ];

  return { pezzi, quote, note };
}
