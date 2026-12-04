// Foglio 41 — tavola 160 × 240 in due strati da 12 (quello davanti è un listello largo 50) con
// dietro un piano 450 × 120 × 15 inclinato a 45°, un listello da 30 a squadra col piano e due
// nervature triangolari da 60; una linea rossa corre lungo la tavola (vista frontale, da sotto
// e di fianco).
//
// Come nella vista frontale del foglio: la tavola è in piedi, larga 160 lungo x (da 85 a 245) e
// alta 240, col listello da 50 sulla faccia davanti. Il piano inclinato le sta dietro, lungo
// tutti i 450 mm: parte dalla faccia dietro della tavola e scende a 45° allontanandosi, fino
// a toccare il banco. Il listello da 30 sale a squadra dallo stesso spigolo: insieme fanno una
// culla a V, aperta verso dietro. In profondità z va da 0 (lo spigolo più lontano del piano)
// al davanti del listello da 50. La vista da sotto del foglio qui si guarda da sopra, quindi è
// specchiata in profondità e mostra il listello da 30 al posto delle nervature.
import { DAVANTI, DESTRA, DIETRO, SINISTRA, SOPRA, SOTTO, quota, tavola } from './aiuti.js';

export const id = 'culla-45-450';
export const foglio = '41';
export const nome = 'Culla a 45° lunga 450 con tavola 160 × 240';
export const descrizione = 'Tavola 160 × 240 in due strati da 12 (il secondo largo 50) con dietro un piano 450 × 120 × 15 inclinato a 45°, un listello da 30 a squadra con esso e due nervature triangolari da 60.';

export const opzioni = [];

const R2 = Math.SQRT1_2;
const TAVOLA = { l: 160, h: 240, s: 12, x: 85 };
const BATTUTA = { l: 50, s: 12 }; // il listello davanti alla tavola
const PIANO = { l: 450, largo: 120, s: 15 };
const LISTELLO = { largo: 30, s: 15, l: 160 }; // lo spessore e la lunghezza non sono quotati
const NERVATURA = { lato: 60, s: 15, passo: 90 };
// Linea rossa: non quotata, letta dal disegno.
const TAGLIO = { dalBordo: 19, oltreLaTavola: 28 };

export function costruisci() {
  // Sezione vista da destra: u è la distanza dietro la tavola, y l'altezza dal banco.
  const corsa = PIANO.largo * R2; // 84,85: quanto il piano si allontana e quanto scende
  const t = PIANO.s * R2; // 10,61
  const yApice = corsa + t; // 95,46: dove la faccia superiore del piano tocca la tavola
  const ySotto = corsa - t; // 74,25: dove la tocca la faccia inferiore
  const sezionePiano = [[0, ySotto], [corsa - t, 0], [corsa, t], [0, yApice]];
  const alzata = LISTELLO.largo * R2; // 21,21
  const tl = LISTELLO.s * R2; // 10,61
  const sezioneListello = [[0, yApice], [alzata, yApice + alzata], [alzata - tl, yApice + alzata + tl], [0, yApice + 2 * tl]];
  const yNervatura = ySotto - NERVATURA.lato; // 14,25
  const sezioneNervatura = [[0, yNervatura], [NERVATURA.lato, yNervatura], [0, ySotto]];

  const zMuro = corsa; // faccia dietro della tavola
  const zTavola = zMuro + TAVOLA.s; // faccia davanti della tavola
  const zFronte = zTavola + BATTUTA.s; // faccia davanti del listello da 50
  const versoZ = (u) => zMuro - u;
  const x0 = TAVOLA.x; // 85
  const x1 = x0 + TAVOLA.l; // 245
  const xBattuta = x0 + BATTUTA.l; // 135
  const xNervature = [x0, x0 + NERVATURA.s + NERVATURA.passo]; // 85 e 190
  const xTaglio = x1 - TAGLIO.dalBordo; // 226

  // Un profilo disegnato di fianco (u verso dietro, y in alto) ed estruso lungo x.
  const profilo = (pezzo, contorno, x, lunghezza) => ({
    ...tavola({ ...pezzo, l: zMuro, h: Math.max(...contorno.map((p) => p[1])), s: lunghezza, piano: 'lato', a: [x, 0, 0] }),
    contorno,
  });

  const pezzi = [
    {
      ...tavola({ id: 'tavola', nome: 'Tavola', l: TAVOLA.l, h: TAVOLA.h, s: TAVOLA.s, a: [x0, 0, zMuro] }),
      esploso: [0, 0, 0.5],
      dettagli: [`A circa ${TAGLIO.dalBordo} mm dal bordo destro, cioè a circa ${xTaglio - xBattuta} mm dal listello da ${BATTUTA.l}, il disegno segna una linea rossa di taglio per tutta l'altezza: non è modellata.`],
      montaggio: `In piedi davanti al piano inclinato, a ${x0} mm dalla sua testa sinistra e ${PIANO.l - x1} dalla destra.`,
    },
    {
      ...tavola({ id: 'battuta', nome: 'Listello da 50', l: BATTUTA.l, h: TAVOLA.h, s: BATTUTA.s, a: [x0, 0, zTavola] }),
      esploso: [0, 0, 1],
      montaggio: 'Sulla faccia davanti della tavola, a filo del bordo sinistro, alto quanto essa.',
    },
    {
      ...profilo({ id: 'piano', nome: 'Piano inclinato a 45°' }, sezionePiano, 0, PIANO.l),
      bordoPieno: true,
      misure: `${PIANO.l} × ${PIANO.largo} × ${PIANO.s} mm`,
      esploso: [0, 0, -0.5],
      dettagli: [
        `Largo ${PIANO.largo} mm misurati sulla faccia superiore, dalla tavola allo spigolo lontano. Il bordo contro la tavola è tagliato a 45° per appoggiarvi in piano; lo spigolo basso arriva al livello del piede della tavola.`,
      ],
    },
    {
      ...profilo({ id: 'listello', nome: 'Listello da 30', materiale: 'legno' }, sezioneListello, x0, LISTELLO.l),
      bordoPieno: true,
      misure: `${LISTELLO.largo} × ${LISTELLO.s} mm, lungo circa ${LISTELLO.l} mm`,
      esploso: [0, 0.5, -0.5],
      dettagli: [
        `Dietro la tavola, a squadra col piano inclinato: la sua faccia da ${LISTELLO.largo} sale a 45° dallo stesso spigolo da cui il piano scende. Un bordo è tagliato a 45° contro la tavola.`,
        `Lo spessore (qui ${LISTELLO.s} mm, letto dal disegno) e la lunghezza non sono quotati: nella vista frontale non si vede ai lati della tavola, quindi qui è lungo quanto la tavola è larga.`,
      ],
    },
    ...xNervature.map((x, i) => ({
      ...profilo({ id: `nervatura-${i + 1}`, nome: 'Nervature (2)' }, sezioneNervatura, x, NERVATURA.s),
      misure: `triangolo ${NERVATURA.lato} × ${NERVATURA.lato}, spessore ${NERVATURA.s} mm`,
      esploso: [0, -0.5, -0.5],
      montaggio: `Dietro la tavola, sotto il piano inclinato: una a filo del bordo sinistro della tavola, l'altra ${NERVATURA.passo} mm più in là.`,
      nascosto: i > 0,
    })),
  ];

  // Punti della sezione portati nell'assieme, alla testa destra del piano.
  const inTesta = (x, [u, y]) => [x, y, versoZ(u)];
  const [xN1, xN2] = xNervature;
  // Le etichette dei due spessori da 12 sono vicine: si scalano lungo la linea di misura.
  const spessore = (sposta) => ({ staccoTesto: 14, spostaTesto: sposta, alt: { dir: SOPRA, dist: 20, staccoTesto: 10, spostaTesto: sposta } });
  const quote = [
    // Di fronte: la tavola e il listello da 50.
    quota('tavola', [x0, TAVOLA.h, zFronte], [x1, TAVOLA.h, zFronte], SOPRA, 45, { alt: { dir: DAVANTI, dist: 45 } }),
    quota('battuta', [x0, TAVOLA.h, zFronte], [xBattuta, TAVOLA.h, zFronte], SOPRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('tavola', [xBattuta, TAVOLA.h, zFronte], [x1, TAVOLA.h, zFronte], SOPRA, 20, { alt: { dir: DAVANTI, dist: 20 } }),
    quota('tavola', [x0, 0, zFronte], [x0, TAVOLA.h, zFronte], SINISTRA, x0 + 25, { alt: { dir: DAVANTI, dist: 20 } }),

    // Da sotto: nervature, posizione della tavola lungo il piano, spessori.
    quota('nervatura-1', [xN1, yNervatura, zMuro], [xN1 + NERVATURA.s, yNervatura, zMuro], SOTTO, yNervatura + 18, { staccoTesto: 9, alt: { dir: DIETRO, dist: zMuro + 18, staccoTesto: 9 } }),
    quota('piano', [xN1 + NERVATURA.s, yNervatura, zMuro], [xN2, yNervatura, zMuro], SOTTO, yNervatura + 18, { alt: { dir: DIETRO, dist: zMuro + 18 } }),
    quota('nervatura-2', [xN2, yNervatura, zMuro], [xN2 + NERVATURA.s, yNervatura, zMuro], SOTTO, yNervatura + 18, { staccoTesto: 9, alt: { dir: DIETRO, dist: zMuro + 18, staccoTesto: 9 } }),
    quota('piano', [0, 0, t], [x0, 0, t], SOTTO, 45, { alt: { dir: DIETRO, dist: t + 45 } }),
    quota('piano', [x0, 0, t], [PIANO.l, 0, t], SOTTO, 45, { alt: { dir: DIETRO, dist: t + 45 } }),
    quota('piano', [0, 0, t], [PIANO.l, 0, t], SOTTO, 72, { alt: { dir: DIETRO, dist: t + 72 } }),
    quota('tavola', [x1, TAVOLA.h, zMuro], [x1, TAVOLA.h, zTavola], DESTRA, PIANO.l - x1 + 25, spessore(-5)),
    quota('battuta', [xBattuta, TAVOLA.h, zTavola], [xBattuta, TAVOLA.h, zFronte], DESTRA, PIANO.l - xBattuta + 25, spessore(5)),

    // Di fianco: il piano inclinato, il listello da 30, la nervatura.
    quota('piano', inTesta(PIANO.l, sezionePiano[3]), inTesta(PIANO.l, sezionePiano[2]), [0, R2, -R2], 70),
    quota('piano', inTesta(PIANO.l, sezionePiano[1]), inTesta(PIANO.l, sezionePiano[2]), [0, -R2, -R2], 25, { staccoTesto: 9 }),
    quota('listello', inTesta(x1, sezioneListello[0]), inTesta(x1, sezioneListello[1]), [0, -R2, -R2], 30),
    quota('nervatura-2', [xN2 + NERVATURA.s, yNervatura, zMuro], [xN2 + NERVATURA.s, yNervatura, versoZ(NERVATURA.lato)], SOTTO, yNervatura + 25),

    // Non quotata: la linea rossa di taglio, letta dal disegno.
    quota('tavola', [xTaglio, 0, zFronte], [x1, 0, zFronte], SOTTO, 18, { testo: `≈${TAGLIO.dalBordo}`, stimata: true, staccoTesto: -9 }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    `A circa ${TAGLIO.dalBordo} mm dal bordo destro della tavola (distanza non quotata, letta dal disegno: in arancione), cioè a circa ${xTaglio - x0} mm dal sinistro e a circa ${xTaglio - xBattuta} dal listello da ${BATTUTA.l}, il disegno segna una linea rossa di taglio alta quanto la tavola, e colora la tavola solo fino a lì. Nella vista da sotto la linea attraversa la tavola ed entra per circa ${TAGLIO.oltreLaTavola} mm oltre la sua faccia dietro, nello spigolo della culla. Qui la tavola è intera, larga ${TAVOLA.l} come da quote (${BATTUTA.l} + ${TAVOLA.l - BATTUTA.l}), e il taglio non è modellato.`,
    `Lettura del foglio: la sega scorre sulla faccia davanti della tavola, guidata dal listello da ${BATTUTA.l}, e taglia di traverso ciò che sta nella culla a V formata dal piano inclinato e dal listello da ${LISTELLO.largo}, per esempio lo spigolo di una cornice giuntata a 45°, per una fessura da linguetta. Il foglio non ha testo: è una lettura, e non dice in che posizione si usa.`,
    `Il listello da ${LISTELLO.largo} compare solo nella vista di fianco: lo spessore (circa ${LISTELLO.s} mm) è letto dal disegno; la lunghezza non si vede in nessuna vista. Nella vista frontale non spunta ai lati della tavola, quindi qui sta tutto dietro di essa (${LISTELLO.l} mm, da ${x0} a ${x1}): è una stima.`,
    `Non quotati e ricavati dalla geometria a 45°: lo spigolo da cui partono piano e listello è a ${yApice.toFixed(1).replace('.', ',')} mm dal piede della tavola (così lo spigolo basso del piano arriva al livello del piede, come nel disegno); le nervature, triangoli rettangoli coi cateti da ${NERVATURA.lato}, hanno il lato basso a ${yNervatura.toFixed(1).replace('.', ',')} mm dal piede.`,
    'La vista in basso sul foglio è da sotto (mostra le nervature e non il listello da 30): la vista «Sopra» di questa pagina guarda invece dall\'alto.',
    'Il disegno non indica come sono uniti i pezzi (colla o viti).',
  ];

  return { pezzi, quote, note };
}
