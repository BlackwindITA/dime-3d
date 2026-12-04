// Foglio 15-23_4, oggetti tondi — due rulli rossi Ø47 su albero Ø10 (uno da 75 con l'albero da
// una parte sola, uno da 90 su un albero lungo 300) e un disco Ø47 × 15 con un cuscinetto Ø26/Ø10
// da una parte e un foro Ø18 dall'altra (ciascuno visto di testa e di fianco).
//
// I tre oggetti sono sdraiati sul banco, con l'asse lungo x, uno davanti all'altro: dietro il
// rullo corto, in mezzo quello lungo, davanti il disco. La vista «Sopra» corrisponde alle viste
// di fianco del foglio, la vista «Lato» a quelle di testa.
import { DAVANTI, DESTRA, SINISTRA, quota, sposta, tondo } from './aiuti.js';

export const id = 'rulli-47';
export const foglio = '15-23_4';
export const nome = 'Rulli Ø47 su albero Ø10 e disco portacuscinetto';
export const descrizione = 'Due rulli rossi Ø47 su albero Ø10 (75 mm su 145, 90 mm su 300) e un disco Ø47 × 15 con cuscinetto Ø26/Ø10 e foro Ø18.';

export const opzioni = [];

const D = 47; // diametro dei due rulli e del disco
const ALBERO = 10;
const CORTO = { prima: 70, rullo: 75 }; // 145 in tutto
const LUNGO = { prima: 80, rullo: 90, dopo: 130 }; // 300 in tutto
const DISCO = { s: 15, foro: 18 };
const CUSCINETTO = { esterno: 26, interno: 10, s: 8 }; // lo spessore non è quotato
const PASSO = 125; // distanza tra gli assi sul banco: non è una misura

export function costruisci() {
  const y = D / 2; // gli assi, coi pezzi appoggiati sul banco
  const r = D / 2;
  const asse = (x) => [x, y, 0];
  const lungoX = (pezzo) => tondo({ asse: 'x', ...pezzo });

  // Ogni oggetto è descritto con l'asse a z = 0 e poi portato nella sua fila.
  const fila = (z, pezzi, quote) => ({ pezzi: pezzi.map((p) => sposta(p, [0, 0, z])), quote: quote.map((q) => sposta(q, [0, 0, z])) });

  /** Quote di un rullo: i tratti lungo l'asse (davanti), poi la lunghezza, Ø10 e Ø47 (a sinistra). */
  const quoteRullo = (albero, rullo, tratti) => {
    const totale = tratti.reduce((somma, t) => somma + t, 0);
    const xRullo = tratti[0];
    const davanti = (x) => [x, y, x >= xRullo && x <= xRullo + tratti[1] ? r : ALBERO / 2];
    let x = 0;
    return [
      ...tratti.map((t, i) => {
        const da = x;
        x += t;
        return quota(i === 1 ? rullo : albero, davanti(da), davanti(x), DAVANTI, 18);
      }),
      quota(albero, davanti(0), [totale, y, r], DAVANTI, 42),
      quota(albero, [0, y, -ALBERO / 2], [0, y, ALBERO / 2], SINISTRA, 15, { prefisso: 'Ø' }),
      quota(rullo, [xRullo, y, -r], [xRullo, y, r], SINISTRA, xRullo + 42, { prefisso: 'Ø' }),
    ];
  };

  const rullo = (idPezzo, nomePezzo, x, lunghezza, extra) => ({
    ...lungoX({ id: idPezzo, nome: nomePezzo, d: D, lunghezza, centro: asse(x), materiale: 'rosso' }),
    fori: [{ x: 0, y: 0, d: ALBERO, muto: true }],
    ...extra,
  });
  const albero = (idPezzo, nomePezzo, lunghezza, extra) => ({
    ...lungoX({ id: idPezzo, nome: nomePezzo, d: ALBERO, lunghezza, centro: asse(0), materiale: 'acciaio' }),
    esploso: [-0.6, 0, 0],
    ...extra,
  });

  const lunghezzaCorto = CORTO.prima + CORTO.rullo; // 145
  const lunghezzaLungo = LUNGO.prima + LUNGO.rullo + LUNGO.dopo; // 300
  const NOTA_ROSSO = 'Di fianco il disegno lo colora di rosso; di testa è un disco color legno col bordo scuro. Di che cosa sia rivestito non è indicato.';

  const corto = fila(
    -2 * PASSO,
    [
      albero('albero-corto', 'Albero del rullo corto', lunghezzaCorto, {
        misure: `Ø${ALBERO}, ${CORTO.prima} mm fuori dal rullo`,
        dettagli: [`Esce da una parte sola, di ${CORTO.prima} mm. Quanto entra nel rullo non è disegnato: qui lo attraversa tutto (${lunghezzaCorto} mm).`],
      }),
      rullo('rullo-corto', 'Rullo rosso da 75', CORTO.prima, CORTO.rullo, { dettagli: [NOTA_ROSSO] }),
    ],
    quoteRullo('albero-corto', 'rullo-corto', [CORTO.prima, CORTO.rullo]),
  );

  const lungo = fila(
    -PASSO,
    [
      albero('albero-lungo', 'Albero del rullo lungo', lunghezzaLungo, {
        misure: `Ø${ALBERO} × ${lunghezzaLungo} mm`,
        dettagli: [`Esce dal rullo di ${LUNGO.prima} mm da una parte e di ${LUNGO.dopo} mm dall'altra.`],
      }),
      rullo('rullo-lungo', 'Rullo rosso da 90', LUNGO.prima, LUNGO.rullo, { dettagli: [NOTA_ROSSO] }),
    ],
    quoteRullo('albero-lungo', 'rullo-lungo', [LUNGO.prima, LUNGO.rullo, LUNGO.dopo]),
  );

  const disco = fila(
    0,
    [
      {
        // Due strati da sinistra a destra: la sede del cuscinetto, poi il foro da 18.
        ...lungoX({
          id: 'disco',
          nome: 'Disco portacuscinetto',
          d: D,
          lunghezza: DISCO.s,
          centro: asse(0),
          materiale: 'rosso',
          strati: [
            { s: CUSCINETTO.s, fori: [{ x: 0, y: 0, d: CUSCINETTO.esterno }] },
            { s: DISCO.s - CUSCINETTO.s, fori: [{ x: 0, y: 0, d: DISCO.foro }] },
          ],
        }),
        dettagli: [
          `Da una faccia si vede il cuscinetto Ø${CUSCINETTO.esterno}, dall'altra un foro Ø${DISCO.foro} con il cuscinetto in fondo: è inteso come una sede Ø${CUSCINETTO.esterno} che prosegue con un foro passante Ø${DISCO.foro}.`,
          `La profondità della sede non è quotata: qui ${CUSCINETTO.s} mm.`,
          'Di fianco è rosso come i rulli, di testa color legno col bordo scuro.',
        ],
      },
      {
        ...lungoX({ id: 'cuscinetto', nome: 'Cuscinetto Ø26 / Ø10', d: CUSCINETTO.esterno, lunghezza: CUSCINETTO.s, centro: asse(0), materiale: 'acciaio' }),
        fori: [{ x: 0, y: 0, d: CUSCINETTO.interno, muto: true }],
        ferramenta: true,
        misure: `Ø${CUSCINETTO.esterno} esterno, Ø${CUSCINETTO.interno} interno`,
        esploso: [-0.6, 0, 0],
        dettagli: [`Lo spessore non è quotato: qui ${CUSCINETTO.s} mm, come un cuscinetto 6000.`],
      },
    ],
    [
      quota('disco', [0, y, r], [DISCO.s, y, r], DAVANTI, 18),
      quota('cuscinetto', [0, y, -CUSCINETTO.interno / 2], [0, y, CUSCINETTO.interno / 2], SINISTRA, 15, { prefisso: 'Ø' }),
      quota('cuscinetto', [0, y, -CUSCINETTO.esterno / 2], [0, y, CUSCINETTO.esterno / 2], SINISTRA, 38, { prefisso: 'Ø' }),
      quota('disco', [0, y, -r], [0, y, r], SINISTRA, 61, { prefisso: 'Ø' }),
      quota('disco', [DISCO.s, y, -DISCO.foro / 2], [DISCO.s, y, DISCO.foro / 2], DESTRA, 18, { prefisso: 'Ø' }),
    ],
  );

  const pezzi = [...corto.pezzi, ...lungo.pezzi, ...disco.pezzi];
  const quote = [...corto.quote, ...lungo.quote, ...disco.quote];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna i tre oggetti separati, ciascuno di testa e di fianco: qui sono sdraiati uno davanti all\'altro, e la distanza tra loro non è una misura. Sullo stesso foglio c\'è anche una piastra 200 × 300 con foro Ø50, che ha una pagina a parte.',
    'Rulli e disco sono rossi di fianco e color legno col bordo scuro di testa: il disegno non dice di che cosa sono rivestiti.',
    `Nel rullo corto l'albero esce da una parte sola (${CORTO.prima} mm): quanto entra nel rullo non è disegnato, qui lo attraversa.`,
    `Del disco il foglio dà due viste di testa: una col cuscinetto Ø${CUSCINETTO.esterno}/Ø${CUSCINETTO.interno}, l'altra con un foro Ø${DISCO.foro}. La profondità della sede e lo spessore del cuscinetto (${CUSCINETTO.s} mm) sono indicativi.`,
  ];

  return { pezzi, quote, note };
}
