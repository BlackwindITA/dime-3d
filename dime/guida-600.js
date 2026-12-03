// Guida lunga 600 — tre strati da 9 mm (vista frontale + vista da sinistra).
//
// Da dietro in avanti: montante 70 × 200 (z 0–9), tavola 600 × 150 (z 9–18), listello 600 × 70 (z 18–27).
import { DAVANTI, DESTRA, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'guida-600';
export const foglio = '69';
export const nome = 'Guida lunga 600';
export const descrizione = 'Tavola 600 × 150 con asola lunga, listello 600 × 70 e montante 70 × 200. Tre strati da 9 mm.';

export const opzioni = [{ id: 'asola', etichetta: 'Asola lunga sul foro Ø20', predefinito: true }];

const S = 9;
const L = 600;
const LARGHEZZA_ASOLA = 6; // non quotata: stimata
const FINE_ASOLA = 70; // dal bordo sinistro al centro dell'estremità tonda: stimato
const FORO_PICCOLO_DALL_ALTO = 35; // non quotato: stimato

export function costruisci(opz = {}) {
  const conAsola = opz.asola ?? true;
  const xMontante = L - 70; // 530
  // I due fori hanno il bordo sinistro a 8 mm dal bordo sinistro del montante.
  const grande = { x: xMontante + 8 + 15, y: 50 + 35, d: 30 }; // al centro del listello
  const piccolo = { x: xMontante + 8 + 10, y: 200 - FORO_PICCOLO_DALL_ALTO, d: 20 };
  const z1 = S;
  const z2 = S * 2;
  const z3 = S * 3;

  const asolaLunga = { larghezza: LARGHEZZA_ASOLA, verso: [-1, 0], stimata: true };

  const pezzi = [
    {
      ...tavola({ id: 'montante', nome: 'Montante', l: 70, h: 200, s: S, a: [xMontante, 0, 0] }),
      esploso: [0, 0, -1],
      fori: [
        { x: grande.x - xMontante, y: grande.y, d: 30 },
        {
          x: piccolo.x - xMontante,
          y: piccolo.y,
          d: 20,
          ...(conAsola ? { asola: { ...asolaLunga, testo: 'L\'asola della tavola prosegue fino al bordo sinistro del montante.' } } : {}),
        },
      ],
      montaggio: 'Sta dietro, a filo col bordo destro e col bordo alto della tavola; sporge di 50 mm in basso.',
    },
    {
      ...tavola({ id: 'tavola', nome: 'Tavola', l: L, h: 150, s: S, a: [0, 50, z1] }),
      fori: [
        { x: grande.x, y: grande.y - 50, d: 30 },
        {
          x: piccolo.x,
          y: piccolo.y - 50,
          d: 20,
          ...(conAsola
            ? {
                asola: {
                  ...asolaLunga,
                  lunghezza: piccolo.x - FINE_ASOLA,
                  testo: `Asola larga circa ${LARGHEZZA_ASOLA} mm dal foro Ø20 verso sinistra, fino a circa ${FINE_ASOLA} mm dal bordo sinistro (misure stimate).`,
                },
              }
            : {}),
        },
      ],
      montaggio: 'Sta in mezzo, tra montante e listello.',
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: L, h: 70, s: S, a: [0, 50, z2] }),
      esploso: [0, 0, 1],
      fori: [{ x: grande.x, y: grande.y - 50, d: 30 }],
      montaggio: 'Sta davanti, a filo col bordo basso della tavola.',
    },
  ];

  const quote = [
    quota('tavola', [0, 50, z2], [L, 50, z2], SOTTO, 110, { alt: { dir: DAVANTI, dist: 60 } }),
    quota('montante', [xMontante, 0, z1], [L, 0, z1], SOTTO, 30, { alt: { dir: DAVANTI, dist: 40 } }),

    // Dal bordo sinistro del montante al bordo sinistro dei fori.
    quota('tavola', [xMontante, 200, z2], [xMontante + 8, piccolo.y, z2], SOPRA, 25, { spostaTesto: -12 }),
    quota('tavola', [piccolo.x, piccolo.y - 10, z2], [piccolo.x, piccolo.y + 10, z2], DESTRA, 30, { prefisso: 'Ø', staccoTesto: 12 }),
    quota('listello', [grande.x, grande.y - 15, z3], [grande.x, grande.y + 15, z3], DESTRA, 30, { prefisso: 'Ø', staccoTesto: 12 }),

    // Altezze, a destra.
    quota('tavola', [L, 200, z2], [L, 120, z2], DESTRA, 70, { alt: { dir: DAVANTI, dist: 40 } }),
    quota('listello', [L, 120, z3], [L, 50, z3], DESTRA, 70, { alt: { dir: DAVANTI, dist: 31 } }),
    quota('montante', [L, 50, z1], [L, 0, z1], DESTRA, 70, { alt: { dir: DAVANTI, dist: 49 } }),
    quota('montante', [L, 200, z1], [L, 0, z1], DESTRA, 100, { alt: { dir: DAVANTI, dist: 79 } }),

    // Spessori.
    quota('montante', [xMontante, 0, 0], [xMontante, 0, z1], SINISTRA, 15, { staccoTesto: 8, alt: { dir: SOTTO, dist: 14 } }),
    quota('tavola', [0, 50, z1], [0, 50, z2], SINISTRA, 15, { staccoTesto: 8, alt: { dir: SOTTO, dist: 64 } }),
    quota('listello', [0, 50, z2], [0, 50, z3], SINISTRA, 15, { staccoTesto: 8, alt: { dir: SOTTO, dist: 64 } }),

    quota('tavola', [piccolo.x, 200, z2], [piccolo.x, piccolo.y, z2], SINISTRA, 40, {
      testo: `≈${FORO_PICCOLO_DALL_ALTO}`,
      stimata: true,
    }),
  ];

  if (conAsola) {
    quote.push(
      quota('tavola', [0, piccolo.y, z2], [FINE_ASOLA, piccolo.y, z2], SOPRA, 60, { testo: `≈${FINE_ASOLA}`, stimata: true }),
      quota('tavola', [FINE_ASOLA + 60, piccolo.y - LARGHEZZA_ASOLA / 2, z2], [FINE_ASOLA + 60, piccolo.y + LARGHEZZA_ASOLA / 2, z2], SINISTRA, 100, {
        testo: `≈${LARGHEZZA_ASOLA}`,
        stimata: true,
        staccoTesto: 9,
      }),
    );
  }

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Non sono quotate, e sono quindi stimate dall'immagine (in arancione): l'altezza del foro Ø20 (${FORO_PICCOLO_DALL_ALTO} mm dall'alto)${conAsola ? `, la larghezza dell'asola (${LARGHEZZA_ASOLA} mm) e il punto in cui finisce (${FINE_ASOLA} mm dal bordo sinistro)` : ''}.`,
    'Il foro Ø30 è al centro dell\'altezza del listello e attraversa tutti e tre gli strati.',
    ...(conAsola ? [] : ['Il disegno originale mostra un\'asola lunga dal foro Ø20 verso sinistra: qui è nascosta.']),
  ];

  return { pezzi, quote, note };
}
