// Foglio 39 — pannello 600 × 225 × 12 con un listello 45 × 30 lungo un bordo, sulla faccia
// opposta a due morsetti a leva dal braccio lungo, a 220 mm dalle teste e a 160 l'uno dall'altro;
// lungo il bordo opposto una linea rossa (vista in pianta e di fianco).
//
// Il pannello è sdraiato sul banco: lungo x, profondo 225 (z da 0, il bordo col listello e con
// le piastre dei morsetti, a 225, il bordo della linea rossa: il davanti), spesso 12 (y da 30 a
// 42). Il listello gli sta sotto (y da 0 a 30, z da 0 a 45), come il dente di un gancio da banco.
// I morsetti sono avvitati sopra, col braccio verso il davanti. La vista «Sopra» è quella grande
// del foglio; quella di fianco del foglio è la vista «Lato» ruotata di un quarto di giro.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { morsettoALeva, orienta } from './ferramenta.js';

export const id = 'pannello-morsetti-600';
export const foglio = '39';
export const nome = 'Pannello 600 × 225 con listello e due morsetti a leva';
export const descrizione = 'Pannello 600 × 225 × 12 con un listello 45 × 30 sotto un bordo lungo e, sopra, due morsetti a leva dal braccio lungo a 220 mm dalle teste.';

export const opzioni = [];

const PANNELLO = { l: 600, p: 225, s: 12 };
const LISTELLO = { p: 45, s: 30 }; // la lunghezza non si vede in nessuna vista: qui è quella del pannello
const MORSETTI = [220, 220 + 160]; // distanza dei due morsetti dalla testa sinistra
const TAGLIO = 12; // distanza della linea rossa dal bordo davanti: non quotata, letta dal disegno

// Morsetto: non quotato. Misure lette dal disegno (vedi MORSETTO_A_LEVA in ferramenta.js); le
// distanze lungo il braccio si contano dal centro della piastra, che è a 20 mm dal bordo.
const MORSETTO = {
  piastra: { l: 41, p: 40, s: 3 },
  supporto: { l: 14, h: 47, p: 40 },
  leva: { l: 14, h: 35, p: 14, versoIlBraccio: 12 },
  impugnatura: { d: 20, lunghezza: 61 },
  braccio: { l: 14, s: 12, y: 38, da: 20, a: 158, fessura: { larghezza: 6.5, lunghezza: 132 } },
  vite: { d: 8, y: 26.5, lunghezza: 53.5, dalSupporto: 170.5 },
  tampone: { d: 18, lunghezza: 15.5 },
};
const TESTA = { l: 26, p: 26, s: 19.5, y: 34 }; // blocchetto in punta al braccio, attraversato dalla vite
const DADI = { d: 18, lunghezza: 34.5 }; // dadi della vite di pressione, resi come un collare
const VITI = { d: 7, s: 2, x: 14, z: [11, -11] }; // le quattro viti della piastra

export function costruisci() {
  const zFronte = PANNELLO.p; // 225
  const ySotto = LISTELLO.s; // 30: faccia inferiore del pannello
  const ySopra = ySotto + PANNELLO.s; // 42
  const zTaglio = zFronte - TAGLIO; // 213
  const zPiede = MORSETTO.piastra.p / 2; // 20: la piastra è a filo col bordo dietro
  const zTampone = zPiede + MORSETTO.vite.dalSupporto; // 190,5
  const sporgenza = MORSETTO.piastra.s + MORSETTO.supporto.h + MORSETTO.leva.h + MORSETTO.impugnatura.lunghezza; // 146
  const luce = MORSETTO.vite.y - MORSETTO.tampone.lunghezza; // 11: tra il tampone e il pannello

  const morsetto = (x, i) => {
    const piede = [x, ySopra, zPiede];
    const idPezzo = `morsetto-${i + 1}`;
    const comune = { ferramenta: true, nome: '', nascosto: true, esploso: [0, 1, 0] };
    // Nel sistema del morsetto: y si allontana dal pannello, il braccio va verso −z.
    const aggiunte = [
      { ...tavola({ id: `${idPezzo}-testa`, l: TESTA.l, h: TESTA.p, s: TESTA.s, piano: 'sopra', a: [-TESTA.l / 2, TESTA.y, -MORSETTO.braccio.a - TESTA.p], materiale: 'acciaio' }), ...comune },
      { ...tondo({ id: `${idPezzo}-dadi`, d: DADI.d, lunghezza: DADI.lunghezza, centro: [0, MORSETTO.vite.y, -MORSETTO.vite.dalSupporto], asse: 'y', materiale: 'acciaio' }), ...comune },
      ...[-VITI.x, VITI.x].flatMap((vx, j) => VITI.z.map((vz, k) => ({
        ...tondo({ id: `${idPezzo}-vite-piastra-${2 * j + k + 1}`, d: VITI.d, lunghezza: VITI.s, centro: [vx, MORSETTO.piastra.s, vz], asse: 'y', materiale: 'acciaio' }),
        ...comune,
      }))),
    ];
    return [
      ...morsettoALeva(idPezzo, piede, {
        nome: 'Morsetti a leva dal braccio lungo (2)',
        misure: `piastra circa ${MORSETTO.piastra.l} × ${MORSETTO.piastra.p} mm, braccio lungo circa ${MORSETTO.braccio.a - MORSETTO.braccio.da} mm, alto circa ${sporgenza} mm`,
        esploso: [0, 1, 0],
        nascosto: i > 0,
        dettagli: [
          `Avvitati sopra il pannello con quattro viti, con la piastra a filo del bordo dietro, a ${MORSETTI[0]} mm dalle due teste (${MORSETTI[1] - MORSETTI[0]} mm l'uno dall'altro).`,
          `Il braccio, a forcella, va verso il davanti e porta in punta la vite di pressione: il tampone nero preme verso il pannello a circa ${Math.round(zTampone)} mm dal bordo dietro e, come è disegnato, si ferma a circa ${luce} mm dal pannello. Forma semplificata; misure e posizione non quotate, lette dal disegno.`,
        ],
      }, { braccio: DAVANTI, misure: MORSETTO }),
      ...aggiunte.map((pezzo) => orienta(pezzo, piede, SOPRA, DIETRO)),
    ];
  };

  const pezzi = [
    {
      ...tavola({ id: 'pannello', nome: 'Pannello', l: PANNELLO.l, h: PANNELLO.p, s: PANNELLO.s, piano: 'sopra', a: [0, ySotto, 0] }),
      misure: `${PANNELLO.l} × ${PANNELLO.p} × ${PANNELLO.s} mm`,
      dettagli: [`A circa ${TAGLIO} mm dal bordo davanti il disegno segna una linea rossa di taglio per tutta la lunghezza: non è modellata.`],
    },
    {
      ...tavola({ id: 'listello', nome: 'Listello', l: PANNELLO.l, h: LISTELLO.p, s: LISTELLO.s, piano: 'sopra', materiale: 'legno' }),
      misure: `${PANNELLO.l} × ${LISTELLO.p} × ${LISTELLO.s} mm`,
      esploso: [0, -0.8, 0],
      montaggio: `Sotto il pannello, a filo col bordo dietro: il pannello sporge di ${PANNELLO.p - LISTELLO.p} mm verso il davanti. La lunghezza non si vede sul disegno: qui è quella del pannello.`,
    },
    ...MORSETTI.flatMap(morsetto),
  ];

  // Le etichette dei due spessori sono vicine: si scalano lungo la linea di misura.
  const spessore = (sposta) => ({ staccoTesto: 14, spostaTesto: sposta, alt: { dir: DIETRO, dist: 20, staccoTesto: 8 } });
  const [x1, x2] = MORSETTI;
  const quote = [
    // In pianta: i due morsetti lungo il pannello.
    quota('pannello', [0, ySotto, zFronte], [x1, ySotto, zFronte], DAVANTI, 25, { alt: { dir: SOTTO, dist: ySotto + 20 } }),
    quota('pannello', [x1, ySotto, zFronte], [x2, ySotto, zFronte], DAVANTI, 25, { alt: { dir: SOTTO, dist: ySotto + 20 } }),
    quota('pannello', [x2, ySotto, zFronte], [PANNELLO.l, ySotto, zFronte], DAVANTI, 25, { alt: { dir: SOTTO, dist: ySotto + 20 } }),
    quota('pannello', [0, ySotto, zFronte], [PANNELLO.l, ySotto, zFronte], DAVANTI, 55, { alt: { dir: SOTTO, dist: ySotto + 48 } }),

    // Di fianco: profondità del listello e del pannello, spessori.
    quota('listello', [PANNELLO.l, 0, 0], [PANNELLO.l, 0, LISTELLO.p], DESTRA, 25, { alt: { dir: SOTTO, dist: 20 } }),
    quota('pannello', [PANNELLO.l, ySotto, LISTELLO.p], [PANNELLO.l, ySotto, zFronte], DESTRA, 25, { alt: { dir: SOTTO, dist: ySotto + 20 } }),
    quota('pannello', [PANNELLO.l, ySotto, 0], [PANNELLO.l, ySotto, zFronte], DESTRA, 55, { alt: { dir: SOTTO, dist: ySotto + 48 } }),
    quota('pannello', [0, ySotto, 0], [0, ySopra, 0], SINISTRA, 25, spessore(5)),
    quota('listello', [0, 0, 0], [0, ySotto, 0], SINISTRA, 25, spessore(-5)),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('pannello', [0, ySopra, zTaglio], [0, ySopra, zFronte], SINISTRA, 25, { testo: `≈${TAGLIO}`, stimata: true, alt: { dir: SOPRA, dist: 20 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Il foglio mostra il pannello in pianta e, a destra, di fianco (ruotato di un quarto di giro). Qui è sdraiato come un gancio da banco: il listello sotto, contro il bordo del banco, i morsetti sopra. Il foglio non dice come si usa: è una lettura.',
    `A circa ${TAGLIO} mm dal bordo opposto al listello il disegno segna una linea rossa di taglio lunga quanto il pannello (distanza non quotata, letta dal disegno: in arancione) e colora il legno solo fino a lì; nella vista di fianco la testa tagliata è rossa. Qui il pannello è intero, profondo ${PANNELLO.p} come da quote (${LISTELLO.p} + ${PANNELLO.p - LISTELLO.p}).`,
    `I due morsetti a leva non sono quotati, salvo la posizione lungo il pannello (${MORSETTI[0]} + ${MORSETTI[1] - MORSETTI[0]} + ${PANNELLO.l - MORSETTI[1]}): forma semplificata e misure lette dal disegno. Piastra di circa ${MORSETTO.piastra.l} × ${MORSETTO.piastra.p} mm con quattro viti, a filo del bordo; impugnatura rossa Ø${MORSETTO.impugnatura.d} perpendicolare al pannello, che arriva a circa ${sporgenza} mm da esso; braccio a forcella largo circa ${MORSETTO.braccio.l} mm che finisce a circa ${zPiede + MORSETTO.braccio.a} mm dal bordo, con in punta un blocchetto di circa ${TESTA.l} × ${TESTA.p} mm e la vite di pressione; tampone nero Ø${MORSETTO.tampone.d} a circa ${Math.round(zTampone)} mm dal bordo, cioè a circa ${Math.round(zTaglio - zTampone)} mm dalla linea rossa, fermo a circa ${luce} mm dal pannello (lo spessore del pezzo da tenere).`,
    'La lunghezza del listello non si vede in nessuna delle due viste (in pianta sta sotto il pannello): qui è lungo quanto il pannello.',
    'Il disegno non indica come sono uniti pannello e listello (colla o viti).',
  ];

  return { pezzi, quote, note };
}
