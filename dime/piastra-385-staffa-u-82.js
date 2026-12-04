// Foglio 86 — due oggetti in metallo grigio, disegnati separati. A sinistra (vista dall'alto,
// frontale e da sinistra, quest'ultima ruotata): una tavoletta 100 × 76 × 11 con sopra, a
// un'estremità, una staffa a U in profilo da 3, alta 30 e larga 82 fuori (76 dentro), fissata con
// tre viti da un'ala larga 30; la fascia ha un foro Ø9, i due fianchi un foro Ø12. A destra (vista
// dall'alto e frontale): una piastra 385 × 76 × 9 con otto fori Ø5 svasati e, sotto una testa,
// una gola tonda.
//
// Tutto è sdraiato sul banco, lungo x: «Sopra» e «Fronte» sono le viste del foglio. La tavoletta
// ha il dietro a z = 0 e il davanti a z = 76; la piastra le sta a destra e più avanti, perché
// nessuna vista sovrapponga i due oggetti.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { stratiConGola } from './ferramenta.js';

export const id = 'piastra-385-staffa-u-82';
export const foglio = '86';
export const nome = 'Piastra 385 × 76 × 9 con fori Ø5 e tavoletta con staffa a U da 82';
export const descrizione = 'Piastra di metallo 385 × 76 × 9 con otto fori Ø5 svasati (due file a 40 mm, passo 115) e una gola sotto una testa; tavoletta 100 × 76 × 11 con una staffa a U in profilo da 3, alta 30 e larga 82, con un foro Ø9 nella fascia e un foro Ø12 nei fianchi.';

export const opzioni = [];

// --- Tavoletta con la staffa ---
const TAVOLETTA = { l: 100, p: 76, s: 11 };
const PROFILO = { lato: 30, s: 3 }; // la staffa: ala, fascia e fianchi sono larghi 30 e spessi 3
const STAFFA = { fuori: 82, dentro: 76 };
const FORO_FASCIA = { d: 9, dallAlto: 13 };
const FORO_FIANCO = { d: 12, dallAlto: 13, dallaFascia: 13 };
const SPORGE = 7; // di quanto l'ala esce dalla testa della tavoletta: non quotato, letto dal disegno
const VITI = { d: 7, h: 2, centri: [[93, 10], [85.5, 38], [93, 66]] }; // x dalla testa sinistra, z dal dietro: lette dal disegno

// --- Piastra ---
const PIASTRA = { l: 385, p: 76, s: 9 };
const FORI = { d: 5, x: [20, 135, 250, 365], z: [18, 58], svasatura: 10, profondita: 2.5 }; // la svasatura non è quotata
const GOLA = 8; // raggio della gola sotto la testa sinistra: non quotato, letto dal disegno
const STACCO = { x: 103, z: 160 }; // tra la staffa e la piastra (a destra e in avanti): non sono misure

export function costruisci() {
  // --- Tavoletta con la staffa ---
  const zFronte = TAVOLETTA.p; // 76
  const ySopra = TAVOLETTA.s; // 11: faccia superiore della tavoletta, dove appoggia la staffa
  const yAla = ySopra + PROFILO.s; // 14
  const yCima = ySopra + PROFILO.lato; // 41
  const xFascia = TAVOLETTA.l + SPORGE; // 107: faccia della fascia da cui partono i fianchi
  const xAla = xFascia - PROFILO.lato; // 77
  const xFine = xFascia + PROFILO.lato; // 137
  const zDietro = -(STAFFA.fuori - STAFFA.dentro) / 2; // −3
  const zDavanti = zFronte - zDietro; // 79
  const yFori = yCima - FORO_FASCIA.dallAlto; // 28
  const xForo = xFascia + FORO_FIANCO.dallaFascia; // 120
  const zMezzo = zFronte / 2; // 38

  const metallo = { materiale: 'alluminio', tinta: 1 };
  const muto = (pezzo) => ({ ...pezzo, nome: '', nascosto: true });
  const fianco = (idPezzo, z) =>
    muto({
      ...tavola({ id: idPezzo, l: PROFILO.lato, h: PROFILO.lato, s: PROFILO.s, a: [xFascia, ySopra, z], ...metallo }),
      fori: [{ x: FORO_FIANCO.dallaFascia, y: PROFILO.lato - FORO_FIANCO.dallAlto, d: FORO_FIANCO.d, muto: true }],
      esploso: [0.4, 0.4, 0],
    });

  const pezziStaffa = [
    {
      ...tavola({ id: 'tavoletta', nome: 'Tavoletta', l: TAVOLETTA.l, h: TAVOLETTA.p, s: TAVOLETTA.s, piano: 'sopra' }),
      montaggio: `La staffa è avvitata sopra, alla testa destra: l'ala copre gli ultimi ${PROFILO.lato - SPORGE} mm e sporge di circa ${SPORGE} (non quotato).`,
    },
    {
      // La fascia, vista da destra (il davanti a sinistra): larga 82, col foro Ø9 in mezzeria.
      ...tavola({ id: 'staffa', nome: 'Staffa a U', l: STAFFA.fuori, h: PROFILO.lato, s: PROFILO.s, piano: 'lato', a: [xFascia - PROFILO.s, ySopra, zDietro], ...metallo }),
      fori: [{ x: STAFFA.fuori / 2, y: PROFILO.lato - FORO_FASCIA.dallAlto, d: FORO_FASCIA.d, testo: `Foro Ø${FORO_FASCIA.d} nella fascia, in mezzeria, a ${FORO_FASCIA.dallAlto} mm dall'alto.` }],
      misure: `profilo ${PROFILO.lato} × ${PROFILO.s} mm; larga ${STAFFA.fuori} mm fuori e ${STAFFA.dentro} dentro, alta ${PROFILO.lato}`,
      esploso: [0.4, 0.4, 0],
      dettagli: [
        `Una fascia larga ${STAFFA.fuori} mm e alta ${PROFILO.lato}, due fianchi lunghi ${PROFILO.lato} mm che vanno verso destra e, in basso dall'altra parte, un'ala larga ${PROFILO.lato} e lunga ${STAFFA.dentro} appoggiata sulla tavoletta: tutto spesso ${PROFILO.s} mm.`,
        `Nei due fianchi un foro Ø${FORO_FIANCO.d} a ${FORO_FIANCO.dallAlto} mm dall'alto e a ${FORO_FIANCO.dallaFascia} mm dalla fascia: i due fori sono in asse, alla stessa altezza del foro Ø${FORO_FASCIA.d}.`,
        'Il disegno la mostra come un profilo a L con le estremità piegate (angoli tondi tra fascia e fianchi): qui i pezzi sono dritti e a spigolo vivo.',
      ],
    },
    muto({
      ...tavola({ id: 'staffa-ala', l: PROFILO.lato - PROFILO.s, h: STAFFA.dentro, s: PROFILO.s, piano: 'sopra', a: [xAla, ySopra, 0], ...metallo }),
      esploso: [0.4, 0.4, 0],
    }),
    fianco('staffa-fianco-davanti', zFronte),
    fianco('staffa-fianco-dietro', zDietro),
    ...VITI.centri.map(([x, z], i) => ({
      ...tondo({ id: `vite-${i + 1}`, nome: 'Viti a testa bombata (3)', d: VITI.d, lunghezza: VITI.h, centro: [x, yAla, z], asse: 'y', materiale: 'acciaio' }),
      ferramenta: true,
      misure: `testa circa Ø${VITI.d} mm, a croce`,
      esploso: [0.4, 0.9, 0],
      dettagli: ['Fissano l\'ala della staffa alla tavoletta: una in mezzeria e due verso i bordi, più vicine alla fascia. Si vedono solo le teste: misura e posizione sono lette dal disegno.'],
      nascosto: i > 0,
    })),
  ];

  const quoteStaffa = [
    // Di fronte, sopra: l'ala e il foro Ø12.
    quota('staffa', [xAla, yAla, zDavanti], [xFascia, yCima, zDavanti], SOPRA, 15),
    quota('staffa', [xForo - FORO_FIANCO.d / 2, yFori, zDavanti], [xForo + FORO_FIANCO.d / 2, yFori, zDavanti], SOPRA, FORO_FIANCO.dallAlto + 33, { prefisso: 'Ø' }),
    // Di fronte, a destra: il foro Ø12 dall'alto e l'altezza della staffa.
    quota('staffa', [xFine, yCima, zDavanti], [xForo, yFori, zDavanti], DESTRA, 15),
    quota('staffa', [xFine, ySopra, zDavanti], [xFine, yCima, zDavanti], DESTRA, 45),
    // Di fronte, sotto: la tavoletta e il foro Ø12 dalla fascia.
    quota('tavoletta', [0, 0, zFronte], [TAVOLETTA.l, 0, zFronte], SOTTO, 15, { alt: { dir: DAVANTI, dist: 18 } }),
    quota('staffa', [xFascia, ySopra, zDavanti], [xForo, yFori, zDavanti], SOTTO, ySopra + 15),
    // Di fronte, a sinistra: gli spessori della tavoletta e dell'ala.
    quota('tavoletta', [0, 0, zFronte], [0, ySopra, zFronte], SINISTRA, 15, { staccoTesto: 12, spostaTesto: -5 }),
    quota('staffa', [xAla, ySopra, zFronte], [xAla, yAla, zFronte], SINISTRA, xAla + 15, { staccoTesto: 12, spostaTesto: 9 }),

    // Dall'alto, a destra: la staffa dentro e fuori.
    quota('staffa', [xFine, yCima, 0], [xFine, yCima, zFronte], DESTRA, 15, { alt: { dir: SOPRA, dist: 38 } }),
    quota('staffa', [xFine, yCima, zDietro], [xFine, yCima, zDavanti], DESTRA, 38, { alt: { dir: SOPRA, dist: 61 } }),

    // Di lato: il foro Ø9 della fascia.
    quota('staffa', [xFascia - PROFILO.s, yFori, zMezzo - FORO_FASCIA.d / 2], [xFascia - PROFILO.s, yFori, zMezzo + FORO_FASCIA.d / 2], SOPRA, FORO_FASCIA.dallAlto + 15, { prefisso: 'Ø' }),
    quota('staffa', [xFascia - PROFILO.s, yCima, zDavanti], [xFascia - PROFILO.s, yFori, zMezzo], DAVANTI, 15),
  ];

  // --- Piastra, con l'angolo in basso a sinistra dietro in (0, 0, 0): la gola è sotto la testa sinistra. ---
  const dalDavanti = (z) => PIASTRA.p - z;
  const centri = FORI.x.flatMap((x) => FORI.z.map((z) => [x, dalDavanti(z)]));
  // Dal basso, a strati: la gola (un quarto di cerchio col centro sullo spigolo, a gradini) e,
  // in alto, le svasature rese come sedi cilindriche.
  const ySede = PIASTRA.s - FORI.profondita; // 6,5
  const strati = stratiConGola(PIASTRA.s, GOLA, (x) => [[-1, -1], [x, -1], [x, PIASTRA.p + 1], [-1, PIASTRA.p + 1]], {
    livelli: [ySede],
    completa: (strato, inizio) => (inizio >= ySede ? { ...strato, fori: centri.map(([x, y]) => ({ x, y, d: FORI.svasatura })) } : strato),
  });

  const pezziPiastra = [
    {
      ...tavola({ id: 'piastra', nome: 'Piastra', l: PIASTRA.l, h: PIASTRA.p, strati, piano: 'sopra', materiale: 'alluminio' }),
      fori: centri.map(([x, y], i) => ({
        x,
        y,
        d: FORI.d,
        ...(i ? { muto: true } : { testo: `Otto fori Ø${FORI.d} svasati dall'alto, su due file a ${FORI.z[0]} mm dai bordi lunghi (${FORI.z[1] - FORI.z[0]} mm tra le file): a ${FORI.x[0]} mm dalle teste e poi ogni ${FORI.x[1] - FORI.x[0]} mm.` }),
      })),
      dettagli: [
        `Sotto la testa sinistra, per tutta la larghezza, una gola tonda di circa ${GOLA} mm di raggio che lascia in alto un labbro di circa ${PIASTRA.s - GOLA} mm (non quotata: letta dal disegno e resa a gradini).`,
        `Le svasature (circa Ø${FORI.svasatura}, non quotate) sono rese come sedi cilindriche.`,
      ],
    },
  ];

  const xFori = FORI.x;
  const quotePiastra = [
    // Dall'alto: il diametro dei fori, le due file, la larghezza.
    quota('piastra', [xFori[3] - FORI.d / 2, PIASTRA.s, FORI.z[0]], [xFori[3] + FORI.d / 2, PIASTRA.s, FORI.z[0]], DIETRO, FORI.z[0] + 15, { prefisso: 'Ø' }),
    quota('piastra', [PIASTRA.l, PIASTRA.s, 0], [PIASTRA.l, PIASTRA.s, FORI.z[0]], DESTRA, 15, { alt: { dir: SOTTO, dist: PIASTRA.s + 15 } }),
    quota('piastra', [PIASTRA.l, PIASTRA.s, FORI.z[0]], [PIASTRA.l, PIASTRA.s, FORI.z[1]], DESTRA, 15, { alt: { dir: SOTTO, dist: PIASTRA.s + 15 } }),
    quota('piastra', [PIASTRA.l, PIASTRA.s, FORI.z[1]], [PIASTRA.l, PIASTRA.s, PIASTRA.p], DESTRA, 15, { alt: { dir: SOTTO, dist: PIASTRA.s + 15 } }),
    quota('piastra', [PIASTRA.l, PIASTRA.s, 0], [PIASTRA.l, PIASTRA.s, PIASTRA.p], DESTRA, 38, { alt: { dir: SOTTO, dist: PIASTRA.s + 38 } }),
    // Di fronte: lo spessore, i fori lungo la piastra, la lunghezza.
    quota('piastra', [PIASTRA.l, 0, PIASTRA.p], [PIASTRA.l, PIASTRA.s, PIASTRA.p], DESTRA, 15, { staccoTesto: 10 }),
    ...[0, ...xFori, PIASTRA.l].slice(1).map((x, i) =>
      quota('piastra', [[0, ...xFori][i], 0, PIASTRA.p], [x, 0, PIASTRA.p], SOTTO, 15, { alt: { dir: DAVANTI, dist: 15 } }),
    ),
    quota('piastra', [0, 0, PIASTRA.p], [PIASTRA.l, 0, PIASTRA.p], SOTTO, 38, { alt: { dir: DAVANTI, dist: 38 } }),
  ];

  const origine = [xFine + STACCO.x, 0, STACCO.z];
  const pezzi = [...pezziStaffa, ...pezziPiastra.map((p) => sposta(p, origine))];
  const quote = [...quoteStaffa, ...quotePiastra.map((q) => sposta(q, origine))];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio disegna i due oggetti separati e non dice se e come vanno insieme: qui la piastra sta a destra della tavoletta e più avanti, così che nessuna vista le sovrapponga, e la distanza tra loro non è una misura. Il grigio del disegno indica metallo: qui è reso come alluminio.',
    `La staffa è disegnata come un profilo a L ${PROFILO.lato} × ${PROFILO.lato} × ${PROFILO.s}: un'ala sulla tavoletta e l'altra in piedi, lunga ${STAFFA.fuori} mm, con le estremità piegate a U verso destra (angoli tondi). Qui è resa con quattro pezzi dritti a spigolo vivo: ala, fascia e due fianchi.`,
    `Le tre quote «13» sono tre misure diverse: il foro Ø${FORO_FASCIA.d} della fascia dall'alto (vista di lato), il foro Ø${FORO_FIANCO.d} dei fianchi dall'alto e lo stesso foro dalla faccia della fascia (vista frontale). Nel disegno quest'ultima distanza misura circa 14 mm: qui vale la quota scritta.`,
    `La vista di lato del foglio (in alto a sinistra) è ruotata di un quarto di giro, con la tavoletta a sinistra: ripete lo spessore ${TAVOLETTA.s} della tavoletta.`,
    `Non sono quotati, e sono letti dal disegno: di quanto l'ala sporge dalla testa della tavoletta (circa ${SPORGE} mm) e le tre viti (solo le teste: posizione e misura indicative).`,
    `Della piastra non sono quotate la gola sotto la testa sinistra (un quarto di cerchio di circa ${GOLA} mm di raggio, col centro sullo spigolo inferiore: resa a gradini di 1 mm) e le svasature dei fori (circa Ø${FORI.svasatura}, rese come sedi cilindriche profonde ${String(FORI.profondita).replace('.', ',')} mm). I fori sono svasati sulla faccia senza gola.`,
  ];

  return { pezzi, quote, note };
}
