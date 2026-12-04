// Foglio 37 — piano 360 × 360 in due strati da 12: quello sopra ha due fori Ø10 con sede Ø25 a
// 30 mm da un bordo e quattro fori Ø5 svasati; quello sotto ha una finestra 258 × 120. Lungo una
// linea rossa sporge dal piano una lama d'acciaio a pinna 85 × 38, tenuta sotto da una piastrina
// 35 × 30 (vista dall'alto, da sotto e, in basso, frontale). Il tratteggio ad arco della vista
// frontale è la lama di una sega circolare montata sotto il piano: la pinna è il suo coltello
// divisore.
//
// Il piano è sdraiato: lo strato con la finestra sotto (y da 0 a 12), l'altro sopra (y da 12 a
// 24). In profondità z va da 0 (il bordo coi due fori Ø10, dietro) a 360 (il davanti). La vista
// «Sopra» è quella in alto a sinistra del foglio; quella a destra del foglio è da sotto, e
// quindi specchiata: lì la finestra è a 40 mm da sinistra, qui a 40 mm da destra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'piano-finestra-360';
export const foglio = '37';
export const nome = 'Piano 360 × 360 a due strati con finestra e coltello divisore';
export const descrizione = 'Due strati 360 × 360 × 12: sotto una finestra 258 × 120, sopra due fori Ø10 con sede Ø25 e quattro fori Ø5, più un coltello divisore d\'acciaio 85 × 38 con piastrina 35 × 30. È il piano per una sega circolare montata sotto.';

export const opzioni = [];

const LATO = 360;
const S = 12; // spessore di ciascuno strato
const FORI_GRANDI = { d: 10, sede: 25, profondita: 6, dalBordo: 30 }; // la profondità della sede non è quotata
const FINESTRA = { daSinistra: 62, l: 258, dalDietro: 160, p: 120 };
// Fori Ø5 dello strato superiore: [da sinistra, dal bordo dietro]. Non quotati, letti dal disegno.
const FORI_PICCOLI = { d: 5, svasatura: 9, profondita: 3, centri: [[85, 168], [301, 170], [85, 268], [295, 272]] };
const TAGLIO = { dallaFinestra: 30, lunghezza: 185 }; // linea rossa: non quotata, letta dal disegno
const COLTELLO = { l: 85, h: 38, s: 2, piede: 35 }; // spessore e sagoma non quotati
const PIASTRINA = { l: 35, p: 30, s: 2, viti: [8, 27] }; // spessore e viti non quotati

/** Arco di cerchio di raggio r dal punto p al punto q, col centro a destra di chi va da p a q. */
function arco(p, q, r, passi = 16) {
  const corda = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const freccia = Math.sqrt(r * r - (corda * corda) / 4);
  const cx = (p[0] + q[0]) / 2 + (freccia * (q[1] - p[1])) / corda;
  const cy = (p[1] + q[1]) / 2 - (freccia * (q[0] - p[0])) / corda;
  const da = Math.atan2(p[1] - cy, p[0] - cx);
  let a = Math.atan2(q[1] - cy, q[0] - cx);
  if (a > da) a -= 2 * Math.PI; // col centro a destra si gira in senso orario
  return Array.from({ length: passi + 1 }, (_, i) => {
    const angolo = da + ((a - da) * i) / passi;
    return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
  });
}

export function costruisci() {
  const zFronte = LATO;
  const ySopra = 2 * S; // 24
  const xFori = [FORI_GRANDI.dalBordo, LATO - FORI_GRANDI.dalBordo]; // 30 e 330
  const zFori = FORI_GRANDI.dalBordo; // 30
  const xFinestra = [FINESTRA.daSinistra, FINESTRA.daSinistra + FINESTRA.l]; // 62 e 320
  const zFinestra = [FINESTRA.dalDietro, FINESTRA.dalDietro + FINESTRA.p]; // 160 e 280
  const zTaglio = zFinestra[0] + TAGLIO.dallaFinestra; // 190
  const xTaglio = [xFinestra[0], xFinestra[0] + TAGLIO.lunghezza]; // 62 e 247
  const xPunta = xFinestra[0] + COLTELLO.l; // 147

  // Nei pezzi visti dall'alto il davanti è in basso: la distanza dal bordo dietro si conta dall'alto.
  const dallAlto = (z) => LATO - z;
  const foriGrandi = (d) => xFori.map((x) => ({ x, y: dallAlto(zFori), d, muto: true }));

  // La pinna vista di fronte: piede sul piano, bordo interno ad arco attorno alla lama della sega
  // (raggio circa 86, col centro sotto il piano), dorso ad arco che arriva in piano alla punta.
  const dorso = 64; // dove il dorso diventa orizzontale
  const raggioDorso = (dorso * dorso + COLTELLO.h * COLTELLO.h) / (2 * COLTELLO.h);
  const sagomaColtello = [
    ...arco([COLTELLO.piede, 0], [COLTELLO.l, COLTELLO.h - 2], 86),
    [COLTELLO.l, COLTELLO.h],
    ...arco([0, 0], [dorso, COLTELLO.h], raggioDorso).reverse(),
  ];

  const viteDellaPiastrina = (i) => ({
    ...tondo({ id: `piastrina-vite-${i + 1}`, nome: '', d: 6, lunghezza: 1.5, centro: [xFinestra[0] + PIASTRINA.viti[i], S - PIASTRINA.s - 1.5, zTaglio + PIASTRINA.p / 2], asse: 'y', materiale: 'acciaio' }),
    ferramenta: true,
    nascosto: true,
    esploso: [0, -1, 0],
  });

  const pezzi = [
    {
      ...tavola({
        id: 'piano',
        nome: 'Strato superiore',
        l: LATO,
        h: LATO,
        // Dal basso: le sedi Ø25 e le svasature si aprono sulla faccia superiore.
        strati: [
          { s: S - FORI_GRANDI.profondita },
          { s: FORI_GRANDI.profondita - FORI_PICCOLI.profondita, fori: foriGrandi(FORI_GRANDI.sede) },
          {
            s: FORI_PICCOLI.profondita,
            fori: [...foriGrandi(FORI_GRANDI.sede), ...FORI_PICCOLI.centri.map(([x, z]) => ({ x, y: dallAlto(z), d: FORI_PICCOLI.svasatura }))],
          },
        ],
        piano: 'sopra',
        a: [0, S, 0],
      }),
      misure: `${LATO} × ${LATO} × ${S} mm`,
      esploso: [0, 0.5, 0],
      fori: [
        ...xFori.map((x, i) => ({
          x,
          y: dallAlto(zFori),
          d: FORI_GRANDI.d,
          muto: i > 0,
          testo: `Due fori Ø${FORI_GRANDI.d} con sede Ø${FORI_GRANDI.sede} dall'alto, a ${FORI_GRANDI.dalBordo} mm dal bordo dietro e dai due fianchi (${xFori[1] - xFori[0]} mm l'uno dall'altro); la profondità della sede, qui ${FORI_GRANDI.profondita} mm, non è quotata.`,
        })),
        ...FORI_PICCOLI.centri.map(([x, z], i) => ({
          x,
          y: dallAlto(z),
          d: FORI_PICCOLI.d,
          muto: i > 0,
          testo: `Quattro fori Ø${FORI_PICCOLI.d} svasati dall'alto, sopra la finestra, vicino ai suoi angoli (posizione non quotata, letta dal disegno).`,
        })),
      ],
      dettagli: [`A circa ${TAGLIO.dallaFinestra} mm dal bordo dietro della finestra il disegno segna una linea rossa lunga circa ${TAGLIO.lunghezza} mm, da cui escono il coltello e la lama della sega: il taglio non è modellato.`],
    },
    {
      ...tavola({ id: 'sottopiano', nome: 'Strato inferiore con finestra', l: LATO, h: LATO, s: S, piano: 'sopra' }),
      misure: `${LATO} × ${LATO} × ${S} mm`,
      esploso: [0, -0.5, 0],
      fori: foriGrandi(FORI_GRANDI.d),
      tagli: [[
        [xFinestra[0], dallAlto(zFinestra[1])], [xFinestra[1], dallAlto(zFinestra[1])],
        [xFinestra[1], dallAlto(zFinestra[0])], [xFinestra[0], dallAlto(zFinestra[0])],
      ]],
      dettagli: [
        `Finestra ${FINESTRA.l} × ${FINESTRA.p} mm: a ${FINESTRA.dalDietro} mm dal bordo dietro e ${LATO - zFinestra[1]} dal davanti, a ${FINESTRA.daSinistra} mm da un fianco e ${LATO - xFinestra[1]} dall'altro.`,
        `I due fori Ø${FORI_GRANDI.d} continuano quelli dello strato superiore.`,
      ],
    },
    {
      ...tavola({ id: 'coltello', nome: 'Coltello divisore', l: COLTELLO.l, h: COLTELLO.h, s: COLTELLO.s, a: [xFinestra[0], ySopra, zTaglio - COLTELLO.s / 2], materiale: 'acciaio' }),
      contorno: sagomaColtello,
      ferramenta: true,
      misure: `sporge ${COLTELLO.h} mm dal piano, lungo ${COLTELLO.l} mm`,
      esploso: [0, 1, 0],
      dettagli: [`Lama d'acciaio a pinna in piedi sulla linea rossa, con la punta verso la lama della sega. Spessore (qui ${COLTELLO.s} mm) e sagoma non sono quotati; il tratto che attraversa il piano fino alla piastrina non è disegnato.`],
    },
    {
      ...tavola({ id: 'piastrina', nome: 'Piastrina del coltello', l: PIASTRINA.l, h: PIASTRINA.p, s: PIASTRINA.s, piano: 'sopra', a: [xFinestra[0], S - PIASTRINA.s, zTaglio], materiale: 'acciaio' }),
      ferramenta: true,
      misure: `${PIASTRINA.l} × ${PIASTRINA.p} mm, due viti`,
      esploso: [0, -1, 0],
      dettagli: ['Sotto lo strato superiore, dentro la finestra, contro il suo bordo e con un lato sulla linea rossa: due viti. Lo spessore non è quotato.'],
    },
    viteDellaPiastrina(0),
    viteDellaPiastrina(1),
  ];

  const spessore = (sposta) => ({ staccoTesto: 12, spostaTesto: sposta, alt: { dir: DAVANTI, dist: 20, staccoTesto: 12, spostaTesto: sposta } });
  const [xA, xB] = xFinestra;
  const [zA, zB] = zFinestra;
  const quote = [
    // Dall'alto: i due fori Ø10 con la sede Ø25.
    quota('piano', [0, ySopra, 0], [xFori[0], ySopra, zFori], DIETRO, 20),
    quota('piano', [xFori[0], ySopra, zFori], [xFori[1], ySopra, zFori], DIETRO, zFori + 20),
    quota('piano', [xFori[1], ySopra, zFori], [LATO, ySopra, 0], DIETRO, 20),
    quota('piano', [LATO, ySopra, 0], [xFori[1], ySopra, zFori], DESTRA, 20),
    quota('piano', [xFori[0], ySopra, zFori - FORI_GRANDI.d / 2], [xFori[0], ySopra, zFori + FORI_GRANDI.d / 2], SINISTRA, xFori[0] + 20, { prefisso: 'Ø' }),
    quota('piano', [xFori[0], ySopra, zFori - FORI_GRANDI.sede / 2], [xFori[0], ySopra, zFori + FORI_GRANDI.sede / 2], SINISTRA, xFori[0] + 50, { prefisso: 'Ø' }),
    quota('piano', [FORI_PICCOLI.centri[2][0], ySopra, FORI_PICCOLI.centri[2][1] - FORI_PICCOLI.d / 2], [FORI_PICCOLI.centri[2][0], ySopra, FORI_PICCOLI.centri[2][1] + FORI_PICCOLI.d / 2], SINISTRA, FORI_PICCOLI.centri[2][0] + 20, { prefisso: 'Ø' }),

    // Da sotto (qui vista dall'alto, quindi specchiata): la finestra e i lati del piano.
    quota('sottopiano', [LATO, 0, 0], [xB, 0, zA], DESTRA, 45),
    quota('sottopiano', [xB, 0, zA], [xB, 0, zB], DESTRA, LATO - xB + 45),
    quota('sottopiano', [xB, 0, zB], [LATO, 0, zFronte], DESTRA, 45),
    quota('sottopiano', [LATO, 0, 0], [LATO, 0, zFronte], DESTRA, 70, { alt: { dir: SOTTO, dist: 25 } }),
    quota('sottopiano', [0, 0, zFronte], [xA, 0, zB], DAVANTI, 25),
    quota('sottopiano', [xA, 0, zB], [xB, 0, zB], DAVANTI, zFronte - zB + 25),
    quota('sottopiano', [xB, 0, zB], [LATO, 0, zFronte], DAVANTI, 25),
    quota('sottopiano', [0, 0, zFronte], [LATO, 0, zFronte], DAVANTI, 50, { alt: { dir: SOTTO, dist: 65 } }),
    quota('piastrina', [xA, S - PIASTRINA.s, zTaglio + PIASTRINA.p], [xA + PIASTRINA.l, S - PIASTRINA.s, zTaglio + PIASTRINA.p], DAVANTI, 15),
    quota('piastrina', [xA, S - PIASTRINA.s, zTaglio], [xA, S - PIASTRINA.s, zTaglio + PIASTRINA.p], SINISTRA, 15),

    // Di fronte: i due strati e il coltello.
    quota('sottopiano', [0, 0, zFronte], [0, S, zFronte], SINISTRA, 22, spessore(-4)),
    quota('piano', [0, S, zFronte], [0, ySopra, zFronte], SINISTRA, 22, spessore(4)),
    quota('coltello', [xA, ySopra, zTaglio], [xPunta, ySopra + COLTELLO.h, zTaglio], SINISTRA, xA + 22),
    quota('coltello', [xA, ySopra, zTaglio], [xPunta, ySopra, zTaglio], SOTTO, ySopra + 22),

    // Non quotata: la linea rossa da cui esce la lama, letta dal disegno.
    quota('piano', [xTaglio[0], ySopra, zTaglio], [xTaglio[1], ySopra, zTaglio], DIETRO, 40, { testo: `≈${TAGLIO.lunghezza}`, stimata: true }),
    quota('piano', [xTaglio[1], ySopra, zA], [xTaglio[1], ySopra, zTaglio], DESTRA, 15, { testo: `≈${TAGLIO.dallaFinestra}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Lettura del foglio: è il piano di una sega circolare montata capovolta. La base della sega sta nella finestra dello strato inferiore, avvitata allo strato superiore dai quattro fori Ø5 svasati; la lama esce dal piano lungo la linea rossa e la pinna grigia dietro di essa è il coltello divisore. Il foglio non ha testo: la sega non è modellata.',
    `La linea rossa (circa ${TAGLIO.lunghezza} mm, a circa ${TAGLIO.dallaFinestra} mm dal bordo dietro della finestra, cioè a circa ${zTaglio} dal bordo dietro del piano; misure non quotate, in arancione) è il taglio da cui passano lama e coltello: come le altre linee rosse non è modellata, quindi qui lo strato superiore è pieno e il coltello vi è appoggiato sopra.`,
    `Nella vista frontale un arco tratteggiato segna la lama della sega: sul disegno ha un diametro di circa 165 mm e sporge di circa 34 mm dal piano. Nella vista da sotto un rettangolo tratteggiato con gli angoli tondi, lungo circa 10 mm meno della finestra, segna la base della sega. Nessuno dei due è modellato.`,
    'Nella vista dall\'alto, dietro il piano, c\'è un rettangolo più chiaro di circa 440 × 280 mm che sporge dai fianchi e dal bordo dietro e arriva fino al bordo dietro della finestra: può essere il banco o il supporto a cui il piano si fissa con i due fori Ø10 (teste dei bulloni nelle sedi Ø25), lasciando a sbalzo la parte con la sega. Non è quotato né modellato.',
    `Non sono quotati, e sono quindi letti dal disegno: la posizione dei quattro fori Ø${FORI_PICCOLI.d} e la loro svasatura (resa come una sede cilindrica Ø${FORI_PICCOLI.svasatura}), la profondità delle sedi Ø${FORI_GRANDI.sede} (qui ${FORI_GRANDI.profondita} mm), lo spessore e la sagoma del coltello, lo spessore della piastrina e le sue due viti.`,
    `La piastrina è quotata ${PIASTRINA.l} × ${PIASTRINA.p} ma disegnata quasi quadrata; la finestra è quotata ${FINESTRA.l} ma disegnata circa 255: valgono le quote.`,
    `La vista da sotto del foglio è specchiata rispetto a quella dall'alto: le quote 40 e 62 vi compaiono a sinistra e a destra, qui (dall'alto) la finestra è a ${FINESTRA.daSinistra} mm dal fianco sinistro e a ${LATO - xB} dal destro.`,
    'Il disegno non indica come sono uniti i due strati (colla o viti).',
  ];

  return { pezzi, quote, note };
}
