// Foglio 55-57 — tre blocchetti 16 × 16 alti 70 infilati su una lama da seghetto alternativo: uno a
// sezione quadrata, uno con la faccia opposta alla lama a punta (due smussi a 45°), uno con quella
// faccia mezza tonda. Di ciascuno il foglio dà la vista frontale, quella da sinistra e la sezione;
// le facce opposte alla lama sono colorate di rosso.
//
// I blocchetti sono in piedi, col codolo della lama in alto: larghi 16 lungo x (la lama entra dalla
// faccia destra, la faccia rossa è a sinistra), alti 70, profondi 16. Sono in fila da sinistra a
// destra come nel foglio; «Fronte» è la vista frontale del foglio, «Sopra» mostra le tre sezioni.
import { DAVANTI, DESTRA, SINISTRA, SOTTO, quota, sposta, tavola } from './aiuti.js';

export const id = 'blocchetti-lama-70';
export const foglio = '55-57';
export const nome = 'Tre blocchetti 16 × 16 × 70 su lama da seghetto';
export const descrizione = 'Tre blocchetti 16 × 16 alti 70 con un taglio in cui entra una lama da seghetto alternativo: a sezione quadrata, a punta e mezza tonda, con la faccia opposta alla lama rossa.';

export const opzioni = [];

const BLOCCO = { lato: 16, h: 70 };
const LAMA = { s: 1.2, nelBlocco: 8, fuori: 2, codolo: 21.6 }; // non quotata: letta dal disegno
const ROSSO = 0.5; // spessore del rivestimento rosso: il foglio non lo disegna, è indicativo
const PASSO = 75; // tra un blocchetto e l'altro: non è una misura

const virgola = (n) => String(n).replace('.', ',');

/** Mezzo cerchio di raggio r attorno a (cx, cy), dall'angolo `da` all'angolo `a` (gradi). */
function arco(cx, cy, r, da, a, passi = 24) {
  return Array.from({ length: passi + 1 }, (_, i) => {
    const angolo = ((da + ((a - da) * i) / passi) * Math.PI) / 180;
    return [cx + r * Math.cos(angolo), cy + r * Math.sin(angolo)];
  });
}

export function costruisci() {
  const L = BLOCCO.lato;
  const m = L / 2; // 8: la mezzeria, dove arriva la lama e dove finiscono smussi e arco
  const t = ROSSO;
  const d = t / Math.SQRT2;

  // Le sezioni, viste dall'alto: la faccia lavorata a sinistra, la lama che entra da destra.
  const sezioni = [
    {
      sigla: 'quadro',
      nome: 'Blocchetto a sezione quadrata',
      forma: 'sezione quadrata',
      contorno: [[0, 0], [L, 0], [L, L], [0, L]],
      // Il rosso copre la faccia sinistra, piana.
      rosso: [[-t, 0], [0, 0], [0, L], [-t, L]],
      doveRosso: 'la faccia sinistra, piana: di fronte il blocchetto è tutto color legno',
    },
    {
      sigla: 'punta',
      nome: 'Blocchetto a punta',
      forma: `faccia a punta, con due smussi a 45° da ${m} mm`,
      contorno: [[0, m], [m, 0], [L, 0], [L, L], [m, L]],
      // Il rosso copre i due smussi.
      rosso: [[-2 * d, m], [m - d, -d], [m, 0], [0, m], [m, L], [m - d, L + d]],
      doveRosso: `i due smussi: di fronte è rossa la metà sinistra (${m} mm), color legno l'altra`,
    },
    {
      sigla: 'tondo',
      nome: 'Blocchetto mezzo tondo',
      forma: `faccia mezza tonda, di raggio ${m} mm`,
      contorno: [[L, 0], [L, L], ...arco(m, m, m, 90, 270)],
      // Il rosso gira attorno all'arco e ai due fianchi piani, fino alla faccia della lama.
      rosso: [[L, -t], [L, 0], ...arco(m, m, m, 270, 90), [L, L], [L, L + t], ...arco(m, m, m + t, 90, 270)],
      doveRosso: 'la faccia tonda e i due fianchi: anche di fronte il blocchetto è tutto rosso',
    },
  ];

  // Sagoma della lama vista di fronte, con l'origine al fondo del taglio: il corpo alto quanto il
  // blocchetto, che si stringe verso il basso, e sopra il codolo con le due alette.
  const corpo = LAMA.nelBlocco + LAMA.fuori; // 10
  const contornoLama = [
    [0, 0], [corpo - 1.3, 0], [corpo - 0.3, BLOCCO.h - 2], [corpo - 1.3, BLOCCO.h],
    [8.7, 74], [10.1, 74], [10.1, 78], [9.1, 78], [9.1, 88.5], [7.1, BLOCCO.h + LAMA.codolo], [5, BLOCCO.h + LAMA.codolo],
    [3, 88.5], [3, 78], [1.9, 78], [1.9, 74], [3.2, 74], [3.2, BLOCCO.h], [0, BLOCCO.h],
  ];
  const taglio = [[m, m - LAMA.s / 2], [L + 1, m - LAMA.s / 2], [L + 1, m + LAMA.s / 2], [m, m + LAMA.s / 2]];

  const pezzi = [];
  const quote = [];
  sezioni.forEach((sezione, i) => {
    const blocco = `blocchetto-${sezione.sigla}`;
    const qui = [i * PASSO, 0, 0];
    const parti = [
      {
        ...tavola({ id: blocco, nome: sezione.nome, l: L, h: L, s: BLOCCO.h, piano: 'sopra', materiale: 'legno' }),
        contorno: sezione.contorno,
        tagli: [taglio],
        bordoPieno: true,
        misure: `${L} × ${L} × ${BLOCCO.h} mm, ${sezione.forma}`,
        dettagli: [
          `Sulla faccia destra, in mezzeria, un taglio di sega per tutta l'altezza, profondo circa ${LAMA.nelBlocco} mm (fino al centro) e largo quanto la lama: non è quotato.`,
        ],
      },
      {
        ...tavola({ id: `rosso-${sezione.sigla}`, nome: i ? '' : 'Rivestimento rosso', l: L, h: L, s: BLOCCO.h, piano: 'sopra', materiale: 'rosso' }),
        contorno: sezione.rosso,
        bordoPieno: true,
        misure: `spessore indicativo ${virgola(ROSSO)} mm`,
        esploso: [-0.6, 0, 0],
        dettagli: [
          `Il foglio colora di rosso ${sezione.doveRosso}.`,
          'Che cosa sia non è indicato: con ogni probabilità carta abrasiva incollata. In sezione il foglio non lo disegna.',
        ],
        // Come le viti doppie: in elenco ne resta una sola voce, con la descrizione del primo.
        nascosto: i > 0,
      },
      {
        ...tavola({ id: `lama-${sezione.sigla}`, nome: i ? '' : 'Lama da seghetto alternativo', l: corpo, h: BLOCCO.h + LAMA.codolo, s: LAMA.s, a: [m, 0, m - LAMA.s / 2], materiale: 'acciaio' }),
        contorno: contornoLama,
        ferramenta: true,
        misure: `larga circa ${corpo} mm, spessa circa ${virgola(LAMA.s)} mm, codolo di circa ${Math.round(LAMA.codolo)} mm sopra il blocchetto`,
        esploso: [0.8, 0, 0],
        dettagli: [`Entra nel taglio per circa ${LAMA.nelBlocco} mm e sporge dalla faccia destra di circa ${LAMA.fuori} mm in alto, meno in basso. Misure non quotate: indicative.`],
        nascosto: i > 0,
      },
    ];
    pezzi.push(...parti.map((p) => sposta(p, qui)));

    quote.push(
      ...[
        quota(blocco, [L, 0, L], [L, BLOCCO.h, L], DESTRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
        quota(blocco, [0, 0, L], [L, 0, L], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
        quota(blocco, [0, 0, 0], [0, 0, L], SINISTRA, 15, { alt: { dir: SOTTO, dist: 15 } }),
      ].map((q) => sposta(q, qui)),
    );
  });

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna i tre blocchetti separati, ciascuno di fronte, da sinistra e in sezione: qui sono in fila, e la distanza tra loro non è una misura.',
    `La lama da seghetto alternativo è disegnata ma non quotata: larghezza (circa ${corpo} mm), spessore (circa ${virgola(LAMA.s)} mm), profondità del taglio in cui entra (circa ${LAMA.nelBlocco} mm, fino al centro del blocchetto) e codolo sono letti dal disegno.`,
    `Le facce opposte alla lama sono colorate di rosso: nel primo blocchetto la faccia piana, nel secondo i due smussi, nel terzo la faccia tonda e i due fianchi. Il foglio non dice che cosa sia (con ogni probabilità carta abrasiva: il seghetto diventa una lima a corsa alternata) e non ne disegna lo spessore: qui è un rivestimento rosso di ${virgola(ROSSO)} mm, spessore indicativo, fuori dalle misure quotate.`,
    `Nel secondo blocchetto gli smussi non sono quotati: dal disegno sono a 45° e arrivano a metà larghezza (${m} mm). Nel terzo l'arco ha per diametro il lato (raggio ${m} mm).`,
    'Il disegno non indica come la lama è fermata nel taglio (a pressione o con colla).',
  ];

  return { pezzi, quote, note };
}
