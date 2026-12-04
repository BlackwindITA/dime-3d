// Foglio 38 — listello 480 × 45 fatto di tre strati da 15: i due sotto sono interi, quello sopra
// è in due pezzi da 165 che lasciano in mezzo un incavo da 150. Sopra i due pezzi c'è un foglio
// da 1 mm, che porta l'altezza a 46 (vista frontale, da sotto e di fianco).
//
// Il listello è sdraiato sul banco come nella vista frontale del foglio: lungo x, i tre strati
// uno sull'altro lungo y, profondo 45 (z da 0 a 45, il davanti a 45). L'incavo guarda in alto.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'listello-incavo-480';
export const foglio = '38';
export const nome = 'Listello 480 × 45 a tre strati con incavo da 150';
export const descrizione = 'Tre strati 480 × 45 × 15: quello sopra è in due pezzi da 165 che lasciano un incavo da 150 al centro, coperti da un foglio da 1 mm (altezza totale 46).';

export const opzioni = [];

const L = 480;
const P = 45; // profondità
const S = 15; // spessore di ogni strato
const TESTA = 165; // lunghezza dei due pezzi dello strato superiore
const INCAVO = 150;
const FOGLIO = 1; // spessore del foglio sopra i due pezzi

export function costruisci() {
  const zFronte = P;
  const yTeste = 2 * S; // 30: il fondo dell'incavo
  const yFoglio = 3 * S; // 45
  const ySopra = yFoglio + FOGLIO; // 46
  const xTeste = [0, TESTA + INCAVO]; // 0 e 315

  const pezzi = [
    {
      ...tavola({ id: 'base', nome: 'Strato inferiore', l: L, h: P, s: S, piano: 'sopra' }),
      misure: `${L} × ${P} × ${S} mm`,
      esploso: [0, -0.6, 0],
    },
    {
      ...tavola({ id: 'mezzo', nome: 'Strato di mezzo', l: L, h: P, s: S, piano: 'sopra', a: [0, S, 0] }),
      misure: `${L} × ${P} × ${S} mm`,
      dettagli: [`La sua faccia superiore è il fondo dell'incavo, a ${yTeste} mm dal piano d'appoggio.`],
    },
    ...xTeste.map((x, i) => ({
      ...tavola({ id: `testa-${i + 1}`, nome: 'Pezzi dello strato superiore (2)', l: TESTA, h: P, s: S, piano: 'sopra', a: [x, yTeste, 0] }),
      misure: `${TESTA} × ${P} × ${S} mm`,
      esploso: [0, 0.6, 0],
      montaggio: `Sopra lo strato di mezzo, a filo con le due teste: tra l'uno e l'altro resta un incavo lungo ${INCAVO} mm e profondo ${S}.`,
      nascosto: i > 0,
    })),
    ...xTeste.map((x, i) => ({
      ...tavola({ id: `foglio-${i + 1}`, nome: 'Fogli da 1 mm (2)', l: TESTA, h: P, s: FOGLIO, piano: 'sopra', a: [x, yFoglio, 0], materiale: 'acrilico' }),
      misure: `${TESTA} × ${P} × ${FOGLIO} mm`,
      esploso: [0, 1.2, 0],
      dettagli: ['Sul disegno è una striscia bianca sopra ciascuno dei due pezzi: il materiale non è indicato (qui è reso come un foglio chiaro).'],
      nascosto: i > 0,
    })),
  ];

  // Le etichette dei tre spessori e del foglio sono vicine: si portano oltre la linea di misura.
  const spessore = (sposta = 0) => ({ staccoTesto: 12, spostaTesto: sposta, alt: { dir: DAVANTI, dist: 10, staccoTesto: 5, spostaTesto: sposta / 2 } });
  const quote = [
    // Di fronte, in alto: i due pezzi e l'incavo.
    quota('testa-1', [0, ySopra, zFronte], [TESTA, ySopra, zFronte], SOPRA, 22, { alt: { dir: DIETRO, dist: P + 22 } }),
    quota('mezzo', [TESTA, ySopra, zFronte], [xTeste[1], ySopra, zFronte], SOPRA, 22, { alt: { dir: DIETRO, dist: P + 22 } }),
    quota('testa-2', [xTeste[1], ySopra, zFronte], [L, ySopra, zFronte], SOPRA, 22, { alt: { dir: DIETRO, dist: P + 22 } }),
    quota('base', [0, 0, zFronte], [L, 0, zFronte], SOTTO, 30, { alt: { dir: DAVANTI, dist: 30 } }),

    // Di fianco: profondità, i tre strati, il foglio e l'altezza totale.
    quota('base', [0, 0, 0], [0, 0, zFronte], SINISTRA, 22, { alt: { dir: SOTTO, dist: 12 } }),
    quota('base', [L, 0, zFronte], [L, S, zFronte], DESTRA, 14, spessore()),
    quota('mezzo', [L, S, zFronte], [L, yTeste, zFronte], DESTRA, 14, spessore()),
    quota('testa-2', [L, yTeste, zFronte], [L, yFoglio, zFronte], DESTRA, 14, spessore()),
    quota('foglio-2', [L, yFoglio, zFronte], [L, ySopra, zFronte], DESTRA, 14, spessore(8)),
    quota('base', [L, 0, zFronte], [L, ySopra, zFronte], DESTRA, 48, { alt: { dir: DAVANTI, dist: 26 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Sopra i due pezzi dello strato superiore il disegno mostra una striscia bianca quotata ${FOGLIO} mm, che porta l'altezza da ${yFoglio} a ${ySopra}: copre solo i due pezzi, non l'incavo. Il materiale non è indicato (può essere un foglio antiscivolo, un laminato, carta abrasiva o uno spessore): qui è un foglio chiaro.`,
    'La vista in basso sul foglio è da sotto: mostra un rettangolo pieno 480 × 45, senza l\'incavo.',
    'Il disegno non indica come sono uniti gli strati (colla o viti) né a che cosa serve l\'incavo.',
  ];

  return { pezzi, quote, note };
}
