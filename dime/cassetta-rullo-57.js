// Foglio 15-23_3, oggetti di sinistra — cassetta 205 × 100 × 75 aperta dietro e a sinistra (vista da
// sinistra, frontale e da sotto) e, disegnato a parte, il rullo rosso Ø57 su un albero Ø10 lungo 230.
//
// La vista da sinistra tratteggia il rullo dentro la cassetta: qui è montato come lì. L'albero
// corre lungo x, a 35 mm dalla faccia interna della tavola davanti; la sua punta destra entra nel
// cuscinetto della testata e il rullo sporge di 3,5 mm dal lato aperto, che è dietro (z = 0).
// La tavola col foro grande è davanti (z da 60 a 75), la testata chiude la cassetta a destra.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';

export const id = 'cassetta-rullo-57';
export const foglio = '15-23_3';
export const nome = 'Cassetta 205 × 100 × 75 con rullo Ø57';
export const descrizione = 'Cassetta 205 × 100 × 75 di tavole da 15, aperta su un lato lungo, con cuscinetto Ø26/Ø10 nella testata e rullo rosso Ø57 × 145 su albero Ø10 lungo 230 che sporge di 3,5 mm.';

export const opzioni = [];

const S = 15; // spessore di tutte le tavole
const CASSETTA = { l: 190, h: 100, p: 75 }; // l: senza la testata
const LUCE = CASSETTA.h - 2 * S; // 70, tra la tavola sotto e quella sopra
const ASSE = { dallaTavola: 35, sporgenza: 3.5 };
const CUSCINETTO = { esterno: 26, interno: 10, s: 8 }; // lo spessore non è quotato
const FORO_GRANDE = { d: 42, x: 98 }; // nella tavola davanti: non quotato, letto dal disegno
const FORI_SOTTO = { d: 9, x: 20, dalDavanti: [30, 65] }; // x non quotata
const RULLO = { d: 57, l: 145 };
const ALBERO = { d: 10, l: 230, prima: 70, dopo: 15 };

export function costruisci() {
  const xTestata = CASSETTA.l; // 190
  const xFine = CASSETTA.l + S; // 205
  const zFronte = CASSETTA.p; // 75
  const zTavola = zFronte - S; // 60: faccia interna della tavola davanti
  const zAsse = zTavola - ASSE.dallaTavola; // 25
  const yAsse = CASSETTA.h / 2; // 50
  const xAlbero = xFine - ALBERO.l; // -25: la punta sinistra dell'albero
  const xRullo = xAlbero + ALBERO.prima; // 45
  const zFori = FORI_SOTTO.dalDavanti.map((d) => zFronte - d); // 45 e 10

  const pezzi = [
    {
      ...tavola({ id: 'sotto', nome: 'Tavola sotto', l: CASSETTA.l, h: CASSETTA.p, s: S, piano: 'sopra' }),
      misure: `${CASSETTA.l} × ${CASSETTA.p} × ${S} mm`,
      esploso: [0, -0.6, 0],
      fori: FORI_SOTTO.dalDavanti.map((d, i) => ({
        x: FORI_SOTTO.x,
        y: d,
        d: FORI_SOTTO.d,
        muto: i > 0,
        testo: `Due fori Ø${FORI_SOTTO.d} a ${FORI_SOTTO.dalDavanti.join(' e ')} mm dal bordo davanti, a circa ${FORI_SOTTO.x} mm dall'estremità aperta (distanza non quotata).`,
      })),
      dettagli: ['I due fori compaiono solo nella vista da sotto: qui sono nella tavola sotto, ai due lati dell\'albero.'],
    },
    {
      ...tavola({ id: 'sopra', nome: 'Tavola sopra', l: CASSETTA.l, h: CASSETTA.p, s: S, piano: 'sopra', a: [0, CASSETTA.h - S, 0] }),
      misure: `${CASSETTA.l} × ${CASSETTA.p} × ${S} mm`,
      esploso: [0, 0.6, 0],
    },
    {
      ...tavola({ id: 'davanti', nome: 'Tavola davanti', l: CASSETTA.l, h: LUCE, s: S, a: [0, S, zTavola] }),
      esploso: [0, 0, 0.6],
      fori: [{ x: FORO_GRANDE.x, y: LUCE / 2, d: FORO_GRANDE.d, testo: `Foro di circa Ø${FORO_GRANDE.d} a metà altezza, a circa ${FORO_GRANDE.x} mm dall'estremità aperta: non è quotato.` }],
      montaggio: 'Tra la tavola sotto e quella sopra, a filo davanti. Il lato dietro resta aperto: da lì sporge il rullo.',
    },
    {
      // Vista da destra, in due strati da dentro a fuori: la sede del cuscinetto, poi il foro per l'albero.
      ...tavola({
        id: 'testata',
        nome: 'Testata',
        l: CASSETTA.p,
        h: CASSETTA.h,
        strati: [
          { s: CUSCINETTO.s, fori: [{ x: zFronte - zAsse, y: yAsse, d: CUSCINETTO.esterno }] },
          { s: S - CUSCINETTO.s, fori: [{ x: zFronte - zAsse, y: yAsse, d: CUSCINETTO.interno }] },
        ],
        piano: 'lato',
        a: [xTestata, 0, 0],
      }),
      misure: `${CASSETTA.p} × ${CASSETTA.h} × ${S} mm`,
      esploso: [0.6, 0, 0],
      dettagli: [
        `Porta il cuscinetto a metà altezza, a ${ASSE.dallaTavola} mm dalla faccia interna della tavola davanti (${zAsse} mm dal bordo dietro).`,
        `Il disegno mostra il cuscinetto solo da dentro: qui la sede Ø${CUSCINETTO.esterno} è profonda ${CUSCINETTO.s} mm e prosegue con un foro Ø${CUSCINETTO.interno} per la punta dell'albero (profondità e foro non indicati).`,
      ],
      montaggio: 'Chiude la cassetta a destra, contro le teste delle altre tre tavole.',
    },
    {
      ...tondo({ id: 'cuscinetto', nome: 'Cuscinetto Ø26 / Ø10', d: CUSCINETTO.esterno, lunghezza: CUSCINETTO.s, centro: [xTestata, yAsse, zAsse], asse: 'x', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: CUSCINETTO.interno, muto: true }],
      ferramenta: true,
      misure: `Ø${CUSCINETTO.esterno} esterno, Ø${CUSCINETTO.interno} interno`,
      esploso: [-0.3, 0, 0],
      dettagli: [`Anello grigio nella faccia interna della testata. Lo spessore non è quotato: qui ${CUSCINETTO.s} mm, come un cuscinetto 6000.`],
    },
    {
      ...tondo({ id: 'albero', nome: 'Albero Ø10 × 230', d: ALBERO.d, lunghezza: ALBERO.l, centro: [xAlbero, yAsse, zAsse], asse: 'x', materiale: 'acciaio' }),
      esploso: [-0.8, 0, -0.8],
      dettagli: [`Sporge dal rullo di ${ALBERO.prima} mm da una parte e di ${ALBERO.dopo} mm dall'altra: il tratto corto entra nel cuscinetto, quello lungo esce dal lato aperto della cassetta.`],
    },
    {
      ...tondo({ id: 'rullo', nome: 'Rullo rosso Ø57', d: RULLO.d, lunghezza: RULLO.l, centro: [xRullo, yAsse, zAsse], asse: 'x', materiale: 'rosso' }),
      fori: [{ x: 0, y: 0, d: ALBERO.d, muto: true }],
      esploso: [-0.8, 0, -0.8],
      dettagli: [
        'Di fianco il disegno lo colora di rosso; di testa è un disco color legno col bordo scuro. Di che cosa sia rivestito non è indicato.',
        `Montato nella cassetta sporge di ${String(ASSE.sporgenza).replace('.', ',')} mm dal lato aperto.`,
      ],
    },
  ];

  const yAlbero = yAsse + ALBERO.d / 2; // sopra l'albero
  const quote = [
    // Cassetta, di fronte.
    quota('sotto', [0, 0, zFronte], [xTestata, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 35 } }),
    quota('testata', [xTestata, 0, zFronte], [xFine, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 35 } }),
    quota('sotto', [xFine, 0, zFronte], [xFine, S, zFronte], DESTRA, 20),
    quota('davanti', [xFine, S, zFronte], [xFine, CASSETTA.h - S, zFronte], DESTRA, 20),
    quota('sopra', [xFine, CASSETTA.h - S, zFronte], [xFine, CASSETTA.h, zFronte], DESTRA, 20),
    quota('testata', [xFine, 0, zFronte], [xFine, CASSETTA.h, zFronte], DESTRA, 45),
    quota('testata', [xFine, CASSETTA.h, 0], [xFine, CASSETTA.h, zFronte], DESTRA, 20, { alt: { dir: SOPRA, dist: 20 } }),

    // Fori della tavola sotto, sulla faccia inferiore.
    quota('sotto', [0, 0, zFronte], [FORI_SOTTO.x, 0, zFori[0]], SINISTRA, 18),
    quota('sotto', [FORI_SOTTO.x, 0, zFori[0]], [FORI_SOTTO.x, 0, zFori[1]], SINISTRA, FORI_SOTTO.x + 18),
    quota('sotto', [FORI_SOTTO.x - FORI_SOTTO.d / 2, 0, zFori[0]], [FORI_SOTTO.x + FORI_SOTTO.d / 2, 0, zFori[0]], DAVANTI, zFronte - zFori[0] + 15, { prefisso: 'Ø' }),

    // Asse del rullo, visto dall'estremità aperta.
    quota('testata', [xRullo, yAsse, zAsse], [xRullo, S, zTavola], SOTTO, S + 20),
    quota('rullo', [xRullo, yAsse, zAsse - RULLO.d / 2], [xRullo, 0, 0], SOTTO, 20, { staccoTesto: -9 }),
    quota('cuscinetto', [xTestata, yAsse - CUSCINETTO.interno / 2, zAsse], [xTestata, yAsse + CUSCINETTO.interno / 2, zAsse], DIETRO, zAsse + 22, { prefisso: 'Ø' }),
    quota('cuscinetto', [xTestata, yAsse - CUSCINETTO.esterno / 2, zAsse], [xTestata, yAsse + CUSCINETTO.esterno / 2, zAsse], DIETRO, zAsse + 45, { prefisso: 'Ø' }),

    // Rullo e albero.
    quota('albero', [xAlbero, yAlbero, zAsse], [xRullo, CASSETTA.h, zAsse], SOPRA, 20),
    quota('rullo', [xRullo, CASSETTA.h, zAsse], [xTestata, CASSETTA.h, zAsse], SOPRA, 20),
    quota('albero', [xTestata, CASSETTA.h, zAsse], [xFine, CASSETTA.h, zAsse], SOPRA, 20),
    quota('albero', [xAlbero, yAlbero, zAsse], [xFine, CASSETTA.h, zAsse], SOPRA, 45),
    quota('albero', [xAlbero, yAsse - ALBERO.d / 2, zAsse], [xAlbero, yAlbero, zAsse], SINISTRA, 15, { prefisso: 'Ø' }),
    quota('rullo', [xRullo, yAsse - RULLO.d / 2, zAsse], [xRullo, yAsse + RULLO.d / 2, zAsse], SINISTRA, xRullo - xAlbero + 42, { prefisso: 'Ø' }),

    // Non quotati: letti dal disegno.
    quota('davanti', [FORO_GRANDE.x - FORO_GRANDE.d / 2, yAsse, zFronte], [FORO_GRANDE.x + FORO_GRANDE.d / 2, yAsse, zFronte], SOTTO, yAsse + 45, { testo: `≈Ø${FORO_GRANDE.d}`, stimata: true }),
    quota('davanti', [0, 0, zFronte], [FORO_GRANDE.x, yAsse, zFronte], SOTTO, 68, { testo: `≈${FORO_GRANDE.x}`, stimata: true }),
    quota('sotto', [0, 0, zFori[1]], [FORI_SOTTO.x, 0, zFori[1]], DIETRO, zFori[1] + 12, { testo: `≈${FORI_SOTTO.x}`, stimata: true }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna il rullo a parte e lo tratteggia dentro la cassetta nella vista da sinistra: qui è montato in quel modo. Sullo stesso foglio c\'è anche un piano 400 × 170 su gamba, che ha una pagina a parte.',
    `L'asse del rullo è a ${ASSE.dallaTavola} mm dalla faccia interna della tavola davanti: col rullo Ø${RULLO.d} ne risultano i 3,5 mm di sporgenza dal lato aperto, e una tavola davanti spessa ${S} mm (non quotata direttamente).`,
    `Lungo l'asse la posizione del rullo non è quotata: qui il tratto di albero da ${ALBERO.dopo} mm attraversa la testata (spessa ${S} mm) e arriva a filo fuori, così il tratto da ${ALBERO.prima} esce di ${-xAlbero} mm dall'estremità aperta.`,
    `Il foro grande nella tavola davanti non è quotato: dal disegno è di circa Ø${FORO_GRANDE.d}, a metà altezza e a circa ${FORO_GRANDE.x} mm dall'estremità aperta (in arancione).`,
    `I due fori Ø${FORI_SOTTO.d} compaiono solo nella vista da sotto: sono intesi nella tavola sotto. La loro distanza dall'estremità aperta (circa ${FORI_SOTTO.x} mm) non è quotata.`,
    `Del cuscinetto sono quotati i diametri (${CUSCINETTO.esterno} e ${CUSCINETTO.interno}): spessore, profondità della sede e foro nella testata per la punta dell'albero sono indicativi.`,
    'Il rullo è rosso di fianco e color legno col bordo scuro di testa: il disegno non dice di che cosa è rivestito.',
  ];

  return { pezzi, quote, note };
}
