// Foglio 9-14, in basso a destra — piastrina 140 × 40 × 15 con un'asola larga 9, lunga 100 tra
// i centri, dentro una sede larga 20 (vista frontale, da destra e da sotto).
//
// La piastrina è sdraiata: lunga lungo x, spessa 15 in altezza, profonda 40 (z da 0 a 40,
// il davanti a 40). La sede larga 20 è sulla faccia inferiore.
import { DAVANTI, DESTRA, DIETRO, SOTTO, quota, tavola } from './aiuti.js';
import { FORO, L, P, SEDE, quoteComuni } from './accessori-barra.js';

export const id = 'piastrina-asola-140';
export const foglio = '9-14';
export const nome = 'Piastrina 140 × 40 con asola';
export const descrizione = 'Piastrina 140 × 40 × 15 con asola larga 9, lunga 100 tra i centri, dentro una sede larga 20.';

export const opzioni = [];

const H = 15;
const CENTRI = [20, 120]; // centri delle estremità tonde dell'asola
const PROFONDITA_SEDE = 7; // non quotata: indicativa

export function costruisci() {
  const mezzo = P / 2;
  const asola = (larghezza) => ({ da: [CENTRI[0], mezzo], a: [CENTRI[1], mezzo], larghezza });

  const pezzi = [
    {
      // Vista dall'alto, in due strati dal basso: nel primo la sede larga 20.
      ...tavola({
        id: 'piastrina',
        nome: 'Piastrina con asola',
        l: L,
        h: P,
        strati: [{ s: PROFONDITA_SEDE, asole: [asola(SEDE)] }, { s: H - PROFONDITA_SEDE }],
        piano: 'sopra',
      }),
      misure: `${L} × ${P} × ${H} mm`,
      asole: [asola(FORO)],
      dettagli: [
        `Asola passante larga ${FORO} mm in mezzeria, con le estremità tonde: i centri sono a ${CENTRI[0]} mm da ciascuna testa, a ${CENTRI[1] - CENTRI[0]} mm l'uno dall'altro.`,
        `Attorno, sulla faccia inferiore, una sede larga ${SEDE} mm con gli stessi centri (profonda ${PROFONDITA_SEDE} mm: indicativa).`,
      ],
    },
  ];

  const quote = [
    ...quoteComuni('piastrina', CENTRI, ''),
    quota('piastrina', [0, 0, P], [L, 0, P], DAVANTI, 30, { alt: { dir: SOTTO, dist: 30 } }),
    quota('piastrina', [L, 0, P], [L, H, P], DESTRA, 14, { alt: { a: [L, 0, 0], b: [L, H, 0], dir: DIETRO, dist: 14 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Attorno all\'asola larga 9 il disegno traccia un contorno largo 20: è inteso come la sede per la testa della vite, sulla faccia inferiore (la vista con l\'asola sta sotto quella frontale). La profondità non è quotata né disegnata: qui è indicativa.',
    'Sullo stesso foglio c\'è una barra con bullone M12 e due fori M8 a 60 mm l\'uno dall\'altro (ha una pagina a parte, come gli altri accessori): con ogni probabilità la piastrina si avvita sotto la barra e l\'asola serve a farla scorrere.',
  ];

  return { pezzi, quote, note };
}
