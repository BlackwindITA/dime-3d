// Foglio 46-47 — piano 270 × 320 × 9 con un foro Ø9 e una fessura, accoppiato a una tavola
// 224 × 274 × 15 con una finestra ad angoli tondi dentro cui stanno quattro fori Ø5 (vista grande,
// più due viste di taglio sopra e a sinistra); a parte, un braccio in profilo a L d'alluminio
// 25 × 3 lungo 220, con un'asola da 7 e due cuscinetti Ø19 × 6 su viti M6 (vista frontale e da sotto).
//
// Il piano è sdraiato: largo 270 lungo x, profondo 320 (z da 0 a 320, il davanti a 320). Le viste
// di taglio del foglio, lette in proiezione americana, mettono la tavola da 9 dalla parte di chi
// guarda la vista grande: qui quindi la tavola da 15 sta sotto (y da 0 a 15) e il piano da 9 sopra.
// «Sopra» è la vista grande del foglio. Il braccio sta a destra del piano, come nel foglio: l'ala
// verticale dietro, quella orizzontale verso chi guarda, i cuscinetti appesi sotto.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, sposta, tavola, tondo } from './aiuti.js';
import { stratiConForiVerticali } from './accessori-barra.js';
import { contornoEsagono, rettangoloTondo } from './ferramenta.js';

export const id = 'piano-braccio-320';
export const foglio = '46-47';
export const nome = 'Piano 270 × 320 con foro Ø9 e braccio a L da 220';
export const descrizione = 'Piano 270 × 320 × 9 con foro Ø9 e fessura, su una tavola 224 × 274 × 15 con finestra e quattro fori Ø5; a parte, braccio in profilo a L d\'alluminio 25 × 3 lungo 220 con asola 7 × 175 e due cuscinetti Ø19 × 6 su viti M6.';

export const opzioni = [];

const PIANO = { l: 270, p: 320, s: 9 };
const TAVOLA = { l: 224, p: 274, s: 15, bordo: 23 };
const FORO = { d: 9, x: 135, dalDietro: 95 };
const FESSURA = { oltreIlForo: 10, larghezza: 2 }; // la larghezza è stimata
// Non quotati, letti dal disegno: la finestra e la posizione dei fori Ø5 rispetto al foro Ø9.
const FINESTRA = { l: 68, p: 175, dietroIlForo: 19, raggio: 3 };
const FORI = { d: 5, traX: 53, traZ: 124, davantiAlForo: 8 };

const BRACCIO = { l: 220, h: 25, s: 3, ala: 25 }; // la larghezza dell'ala orizzontale è stimata
const ASOLA = { larghezza: 7, dallAlto: 7, daSinistra: 12, l: 175 };
const VITI = { d: 6, daDestra: 9, tra: 21, dalDavanti: 12, testa: { d: 11, h: 4 }, dado: { chiave: 10, h: 5 }, distanziale: { d: 10, h: 4.5 } };
const CUSCINETTO = { d: 19, s: 6 };
const STACCO = 130; // tra il piano e il braccio, per le quote

export function costruisci() {
  const zFronte = PIANO.p; // 320
  const yPiano = TAVOLA.s; // 15
  const ySopra = TAVOLA.s + PIANO.s; // 24
  const xTavolaDx = TAVOLA.bordo + TAVOLA.l; // 247
  const zTavolaDavanti = TAVOLA.bordo + TAVOLA.p; // 297
  const zFinestra = [FORO.dalDietro - FINESTRA.dietroIlForo, FORO.dalDietro - FINESTRA.dietroIlForo + FINESTRA.p]; // 76 e 251
  const xFinestra = [FORO.x - FINESTRA.l / 2, FORO.x + FINESTRA.l / 2]; // 101 e 169
  const xFori = [FORO.x - FORI.traX / 2, FORO.x + FORI.traX / 2]; // 108,5 e 161,5
  const zFori = [FORO.dalDietro + FORI.davantiAlForo, FORO.dalDietro + FORI.davantiAlForo + FORI.traZ]; // 103 e 227
  const zFessura = FORO.dalDietro + FORO.d / 2 + FESSURA.oltreIlForo; // 109,5: dove finisce la fessura

  // Nei pezzi sdraiati il profilo si disegna dall'alto, col davanti in basso: y = profondità − z.
  const daDietro = (z, profondita = PIANO.p) => profondita - z;

  const pezziPiano = [
    {
      ...tavola({ id: 'piano', nome: 'Piano', l: PIANO.l, h: PIANO.p, s: PIANO.s, piano: 'sopra', a: [0, yPiano, 0] }),
      misure: `${PIANO.l} × ${PIANO.p} × ${PIANO.s} mm`,
      esploso: [0, 0.6, 0],
      fori: [
        { x: FORO.x, y: daDietro(FORO.dalDietro), d: FORO.d, testo: `Foro Ø${FORO.d} in mezzeria (${FORO.x} mm per parte), a ${FORO.dalDietro} mm dal bordo dietro.` },
        ...xFori.flatMap((x, i) =>
          zFori.map((z, j) => ({
            x,
            y: daDietro(z),
            d: FORI.d,
            ...(i + j ? { muto: true } : { testo: `Quattro fori Ø${FORI.d} ai vertici di un rettangolo di circa ${FORI.traX} × ${FORI.traZ} mm, in mezzeria: i primi due circa ${FORI.davantiAlForo} mm più avanti del foro Ø${FORO.d} (posizioni lette dal disegno).` }),
          })),
        ),
      ],
      tagli: [[
        [FORO.x - FESSURA.larghezza / 2, daDietro(zFessura)],
        [FORO.x + FESSURA.larghezza / 2, daDietro(zFessura)],
        [FORO.x + FESSURA.larghezza / 2, daDietro(FORO.dalDietro)],
        [FORO.x - FESSURA.larghezza / 2, daDietro(FORO.dalDietro)],
      ]],
      dettagli: [`Dal foro Ø${FORO.d} parte verso il davanti una fessura che arriva ${FESSURA.oltreIlForo} mm oltre il suo bordo; è larga circa ${FESSURA.larghezza} mm (stimata).`],
    },
    {
      ...tavola({ id: 'tavola', nome: 'Tavola con finestra', l: TAVOLA.l, h: TAVOLA.p, s: TAVOLA.s, piano: 'sopra', a: [TAVOLA.bordo, 0, TAVOLA.bordo], materiale: 'legno' }),
      misure: `${TAVOLA.l} × ${TAVOLA.p} × ${TAVOLA.s} mm`,
      esploso: [0, -0.6, 0],
      tagli: [
        rettangoloTondo(
          xFinestra[0] - TAVOLA.bordo,
          daDietro(zFinestra[1] - TAVOLA.bordo, TAVOLA.p),
          xFinestra[1] - TAVOLA.bordo,
          daDietro(zFinestra[0] - TAVOLA.bordo, TAVOLA.p),
          FINESTRA.raggio,
        ),
      ],
      dettagli: [`Finestra passante con gli angoli tondi, circa ${FINESTRA.l} × ${FINESTRA.p} mm, in mezzeria: comincia circa ${FINESTRA.dietroIlForo} mm dietro il centro del foro Ø${FORO.d} (stimata).`],
      montaggio: `Sotto il piano, al centro: il piano sporge di ${TAVOLA.bordo} mm su tutti e quattro i lati.`,
    },
  ];

  const quotePiano = [
    // Larghezze, davanti: i due bordi e la tavola da 15.
    quota('piano', [0, 0, zFronte], [TAVOLA.bordo, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('tavola', [TAVOLA.bordo, 0, zFronte], [xTavolaDx, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piano', [xTavolaDx, 0, zFronte], [PIANO.l, 0, zFronte], SOTTO, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('piano', [0, 0, zFronte], [PIANO.l, 0, zFronte], SOTTO, 45, { alt: { dir: DAVANTI, dist: 45 } }),

    // Profondità, a destra.
    quota('piano', [PIANO.l, ySopra, 0], [PIANO.l, ySopra, TAVOLA.bordo], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('tavola', [PIANO.l, ySopra, TAVOLA.bordo], [PIANO.l, ySopra, zTavolaDavanti], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piano', [PIANO.l, ySopra, zTavolaDavanti], [PIANO.l, ySopra, zFronte], DESTRA, 25, { alt: { dir: SOPRA, dist: 20 } }),
    quota('piano', [PIANO.l, ySopra, 0], [PIANO.l, ySopra, zFronte], DESTRA, 55, { alt: { dir: SOPRA, dist: 45 } }),

    // Spessori.
    quota('tavola', [PIANO.l, 0, zFronte], [PIANO.l, yPiano, zFronte], DESTRA, 20, { staccoTesto: 10, spostaTesto: -3, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: -3 } }),
    quota('piano', [PIANO.l, yPiano, zFronte], [PIANO.l, ySopra, zFronte], DESTRA, 20, { staccoTesto: 10, spostaTesto: 5, alt: { dir: DAVANTI, dist: 20, staccoTesto: 10, spostaTesto: 5 } }),

    // Foro Ø9: in mezzeria, a 95 dal bordo dietro; la fessura continua 10 oltre il suo bordo.
    quota('piano', [0, ySopra, 0], [FORO.x, ySopra, FORO.dalDietro], DIETRO, 25),
    quota('piano', [FORO.x, ySopra, FORO.dalDietro], [PIANO.l, ySopra, 0], DIETRO, 25),
    quota('piano', [0, ySopra, 0], [FORO.x, ySopra, FORO.dalDietro], SINISTRA, 30),
    quota('piano', [FORO.x - FORO.d / 2, ySopra, FORO.dalDietro], [FORO.x + FORO.d / 2, ySopra, FORO.dalDietro], DAVANTI, 32, { prefisso: 'Ø', staccoTesto: 8 }),
    quota('piano', [FORO.x, ySopra, FORO.dalDietro + FORO.d / 2], [FORO.x, ySopra, zFessura], DESTRA, 52, { staccoTesto: 9 }),
    quota('piano', [xFori[0] - FORI.d / 2, ySopra, zFori[1]], [xFori[0] + FORI.d / 2, ySopra, zFori[1]], DAVANTI, 12, { prefisso: 'Ø', staccoTesto: 8 }),

    // Non quotati: il passo dei fori Ø5 e la finestra della tavola.
    quota('piano', [xFori[0], ySopra, zFori[1]], [xFori[1], ySopra, zFori[1]], DIETRO, 14, { testo: `≈${FORI.traX}`, stimata: true }),
    quota('piano', [xFori[0], ySopra, zFori[0]], [xFori[0], ySopra, zFori[1]], SINISTRA, 22, { testo: `≈${FORI.traZ}`, stimata: true }),
    quota('tavola', [xFinestra[0], 0, zFinestra[1]], [xFinestra[1], 0, zFinestra[1]], DAVANTI, 30, { testo: `≈${FINESTRA.l}`, stimata: true }),
    quota('tavola', [xFinestra[1], 0, zFinestra[0]], [xFinestra[1], 0, zFinestra[1]], DESTRA, 22, { testo: `≈${FINESTRA.p}`, stimata: true, spostaTesto: 40 }),
  ];

  // --- Braccio: nel suo sistema l'origine è lo spigolo in basso a sinistra dietro del profilo. ---
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true });
  const muto = (pezzo) => ({ ...pezzo, nome: '', ferramenta: true, nascosto: true });
  const xViti = [BRACCIO.l - VITI.daDestra - VITI.tra, BRACCIO.l - VITI.daDestra]; // 190 e 211
  const zViti = BRACCIO.ala - VITI.dalDavanti; // 13
  const yAsola = BRACCIO.h - ASOLA.dallAlto - ASOLA.larghezza / 2; // 14,5
  const xAsola = [ASOLA.daSinistra, ASOLA.daSinistra + ASOLA.l]; // 12 e 187
  const yCuscinetto = -VITI.distanziale.h; // faccia superiore del cuscinetto
  const ySottoCuscinetto = yCuscinetto - CUSCINETTO.s; // −10,5
  const ySottoTesta = ySottoCuscinetto - VITI.testa.h; // −14,5
  const ySopraDado = BRACCIO.s + VITI.dado.h; // 8

  // Il profilo si estrude da dietro in avanti: prima l'ala verticale con l'asola, poi quella
  // orizzontale (del profilo resta solo la striscia bassa), a fette dove passano le viti.
  const sopraLAla = [[-1, BRACCIO.s], [BRACCIO.l + 1, BRACCIO.s], [BRACCIO.l + 1, BRACCIO.h + 1], [-1, BRACCIO.h + 1]];
  const foriAla = xViti.map((x) => ({ x: zViti - BRACCIO.s, u: x, d: VITI.d + 0.5, da: -1, a: BRACCIO.s + 1 }));
  const strati = [
    { s: BRACCIO.s, asole: [{ da: [xAsola[0] + ASOLA.larghezza / 2, yAsola], a: [xAsola[1] - ASOLA.larghezza / 2, yAsola], larghezza: ASOLA.larghezza }] },
    ...stratiConForiVerticali(BRACCIO.ala - BRACCIO.s, foriAla).map((strato) => ({ ...strato, tagli: [sopraLAla, ...strato.tagli] })),
  ];

  const vite = (n, x) => [
    ferro({
      ...tondo({ id: `cuscinetto-${n}`, nome: 'Cuscinetti Ø19 × 6 (2)', d: CUSCINETTO.d, lunghezza: CUSCINETTO.s, centro: [x, ySottoCuscinetto, zViti], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: VITI.d, muto: true }],
      misure: `Ø${CUSCINETTO.d} × ${CUSCINETTO.s} mm, foro da ${VITI.d}`,
      esploso: [0, -0.6, 0],
      montaggio: `Sotto l'ala orizzontale, su una vite M6, staccati dall'ala di circa ${String(VITI.distanziale.h).replace('.', ',')} mm (stimato): tra l'uno e l'altro restano ${VITI.tra - CUSCINETTO.d} mm.`,
      nascosto: n > 1,
    }),
    ferro({
      ...tondo({ id: `vite-${n}`, nome: 'Viti M6 con dado (2)', d: VITI.d, lunghezza: ySopraDado - ySottoCuscinetto, centro: [x, ySottoCuscinetto, zViti], asse: 'y', materiale: 'acciaio' }),
      misure: 'M6 × 20 circa, testa bombata a croce',
      esploso: [0, -1.2, 0],
      montaggio: `Dal basso, attraverso il cuscinetto e l'ala orizzontale, col dado sopra: a ${VITI.daDestra} e a ${VITI.daDestra + VITI.tra} mm dalla testa destra del braccio, a ${VITI.dalDavanti} mm dal bordo davanti dell'ala.`,
      nascosto: n > 1,
    }),
    muto({ ...tondo({ id: `vite-${n}-testa`, d: VITI.testa.d, lunghezza: VITI.testa.h, centro: [x, ySottoTesta, zViti], asse: 'y', materiale: 'acciaio' }), esploso: [0, -1.2, 0] }),
    muto({ ...tondo({ id: `vite-${n}-distanziale`, d: VITI.distanziale.d, lunghezza: VITI.distanziale.h, centro: [x, yCuscinetto, zViti], asse: 'y', materiale: 'acciaio' }), fori: [{ x: 0, y: 0, d: VITI.d, muto: true }], esploso: [0, -0.3, 0] }),
    muto({
      ...tondo({ id: `vite-${n}-dado`, d: VITI.dado.chiave, lunghezza: VITI.dado.h, centro: [x, BRACCIO.s, zViti], asse: 'y', materiale: 'acciaio' }),
      contorno: contornoEsagono(VITI.dado.chiave),
      fori: [{ x: 0, y: 0, d: VITI.d, muto: true }],
      esploso: [0, 0.6, 0],
    }),
  ];

  const pezziBraccio = [
    {
      ...tavola({ id: 'braccio', nome: 'Braccio: profilo a L in alluminio', l: BRACCIO.l, h: BRACCIO.h, strati, materiale: 'alluminio' }),
      bordoPieno: true,
      misure: `${BRACCIO.h} × ${BRACCIO.ala} × ${BRACCIO.s} mm, lungo ${BRACCIO.l} mm`,
      dettagli: [
        `Nell'ala verticale, alta ${BRACCIO.h} mm, un'asola larga ${ASOLA.larghezza} e lunga ${ASOLA.l} mm, a ${ASOLA.dallAlto} mm dal bordo alto: comincia a ${ASOLA.daSinistra} mm dalla testa sinistra e finisce a ${BRACCIO.l - ASOLA.daSinistra - ASOLA.l} mm dalla destra.`,
        `Nell'ala orizzontale, larga circa ${BRACCIO.ala} mm (stimata), due fori per le viti M6 a ${VITI.daDestra} e a ${VITI.daDestra + VITI.tra} mm dalla testa destra, a ${VITI.dalDavanti} mm dal bordo davanti.`,
      ],
    },
    ...vite(1, xViti[0]),
    ...vite(2, xViti[1]),
  ];

  const zAla = BRACCIO.ala; // 25: bordo davanti dell'ala orizzontale
  const zFaccia = BRACCIO.s; // 3: faccia davanti dell'ala verticale
  const xCuscinettoDx = xViti[1] + CUSCINETTO.d / 2; // 220,5
  const quoteBraccio = [
    // Lunghezza e asola, sopra.
    quota('braccio', [0, BRACCIO.h, zFaccia], [xAsola[0], BRACCIO.h, zFaccia], SOPRA, 18),
    quota('braccio', [xAsola[0], BRACCIO.h, zFaccia], [xAsola[1], BRACCIO.h, zFaccia], SOPRA, 18),
    quota('braccio', [xAsola[1], BRACCIO.h, zFaccia], [BRACCIO.l, BRACCIO.h, zFaccia], SOPRA, 18),
    quota('braccio', [0, BRACCIO.h, zFaccia], [BRACCIO.l, BRACCIO.h, zFaccia], SOPRA, 42, { alt: { dir: DIETRO, dist: 20 } }),

    // Altezza dell'ala verticale e asola, a sinistra.
    quota('braccio', [0, BRACCIO.h, zFaccia], [0, BRACCIO.h - ASOLA.dallAlto, zFaccia], SINISTRA, 12, { staccoTesto: 8, spostaTesto: -4 }),
    quota('braccio', [0, BRACCIO.h - ASOLA.dallAlto, zFaccia], [0, BRACCIO.h - ASOLA.dallAlto - ASOLA.larghezza, zFaccia], SINISTRA, 12, { staccoTesto: 8, spostaTesto: 4 }),
    quota('braccio', [0, 0, zFaccia], [0, BRACCIO.h, zFaccia], SINISTRA, 40),

    // Spessore dell'ala e del cuscinetto, a destra.
    quota('braccio', [BRACCIO.l, 0, zAla], [BRACCIO.l, BRACCIO.s, zAla], DESTRA, 22, { staccoTesto: 8, spostaTesto: 4 }),
    quota('cuscinetto-2', [xCuscinettoDx, ySottoCuscinetto, zViti], [xCuscinettoDx, yCuscinetto, zViti], DESTRA, 22, { staccoTesto: 8, spostaTesto: -2 }),

    // Viti: dalla testa destra, e dal bordo davanti dell'ala.
    quota('vite-1', [xViti[0], ySottoTesta, zViti], [xViti[1], ySottoTesta, zViti], SOTTO, 12, { alt: { dir: DAVANTI, dist: 30 } }),
    quota('vite-2', [xViti[1], ySottoTesta, zViti], [BRACCIO.l, ySottoTesta, zViti], SOTTO, 12, { staccoTesto: 9, alt: { dir: DAVANTI, dist: 30, staccoTesto: 9 } }),
    quota('braccio', [BRACCIO.l, 0, zViti], [BRACCIO.l, 0, zAla], DESTRA, 24, { alt: { dir: SOTTO, dist: 34 } }),

    // Cuscinetti: i due diametri.
    ...xViti.map((x, i) =>
      quota(`cuscinetto-${i + 1}`, [x - CUSCINETTO.d / 2, ySottoCuscinetto, zViti], [x + CUSCINETTO.d / 2, ySottoCuscinetto, zViti], DAVANTI, 52, { prefisso: 'Ø', spostaTesto: i ? 8 : -8, alt: { dir: SOTTO, dist: 34, spostaTesto: i ? 8 : -8 } }),
    ),

    // Non quotata: la larghezza dell'ala orizzontale.
    quota('braccio', [0, 0, 0], [0, 0, zAla], SINISTRA, 14, { testo: `≈${BRACCIO.ala}`, stimata: true }),
  ];

  // Il braccio sta a destra del piano, a filo dietro, alzato quanto basta perché le teste delle viti tocchino il banco.
  const origineBraccio = [PIANO.l + STACCO, -ySottoTesta, 0];
  const pezzi = [...pezziPiano, ...pezziBraccio.map((p) => sposta(p, origineBraccio))];
  const quote = [...quotePiano, ...quoteBraccio.map((q) => sposta(q, origineBraccio))];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `Il foglio colora la tavola da ${TAVOLA.s} come se stesse sopra il piano da ${PIANO.s}, ma le due viste di taglio (sopra e a sinistra della vista grande) mettono il piano da ${PIANO.s} dalla parte di chi guarda: qui il piano da ${PIANO.s} è sopra e la tavola con la finestra sotto. È una lettura: se si preferisce l'altra, basta capovolgere l'insieme.`,
    `Lettura del foglio: sotto il piano, nella finestra della tavola, si fissa coi quattro fori Ø${FORI.d} la suola di un utensile la cui lama sale dal foro Ø${FORO.d}; la tavola da ${TAVOLA.s} entra in un vano di ${TAVOLA.l} × ${TAVOLA.p} mm e il piano vi appoggia col bordo di ${TAVOLA.bordo} mm. Il braccio regge i due cuscinetti, che distano ${VITI.tra - CUSCINETTO.d} mm e guidano la lama da sopra. Il foglio non ha testo: è una lettura.`,
    `Non sono quotati, e sono quindi letti dal disegno: la finestra della tavola (circa ${FINESTRA.l} × ${FINESTRA.p} mm, angoli tondi, in arancione), il passo dei quattro fori Ø${FORI.d} (circa ${FORI.traX} × ${FORI.traZ} mm, in arancione) e la loro posizione (i primi due circa ${FORI.davantiAlForo} mm davanti al foro Ø${FORO.d}), la larghezza della fessura (circa ${FESSURA.larghezza} mm).`,
    `Del braccio il foglio quota l'ala verticale (${BRACCIO.h} mm) e lo spessore (${BRACCIO.s} mm); la larghezza dell'ala orizzontale non è quotata: nella vista da sotto è larga quanto l'altra (circa ${BRACCIO.ala} mm, in arancione). Gli spigoli tondi delle teste del profilo non sono modellati.`,
    `I due dischi Ø${CUSCINETTO.d} spessi ${CUSCINETTO.s} mm su vite M6 hanno le misure di un cuscinetto a sfere 626 (6 × 19 × 6): sono resi come cuscinetti. Dado, distanziale (circa ${String(VITI.distanziale.h).replace('.', ',')} mm tra ala e cuscinetto) e testa della vite sono indicativi.`,
    'I fori delle viti nell\'ala orizzontale sono perpendicolari all\'estrusione del profilo: il modello li rende a gradini.',
    'Il foglio non mostra a che cosa si fissa il braccio (un montante, con una vite nell\'asola) né come sono unite le due tavole.',
  ];

  return { pezzi, quote, note };
}
