// Foglio 9-14, oggetto di sinistra — barra 180 × 40 × 20 con un bullone M12 a 20 mm da una testa
// e, sotto, due fori M8 (vista dall'alto, frontale, da destra e da sotto).
//
// La barra è sdraiata: lunga lungo x, spessa 20 in altezza, profonda 40 (z da 0 a 40, il davanti
// a 40). La testa del bullone è sopra, i due M8 si aprono sulla faccia inferiore.
import { DAVANTI, DESTRA, DIETRO, SOPRA, SOTTO, quota, tavola, tondo } from './aiuti.js';
import { contornoEsagono } from './ferramenta.js';

export const id = 'barra-m12-180';
export const foglio = '9-14';
export const nome = 'Barra 180 × 40 con bullone M12';
export const descrizione = 'Barra 180 × 40 × 20 con un bullone M12 a 20 mm da una testa e due fori M8 sotto, a 40 e 100 mm dall\'altra.';

export const opzioni = [];

const BARRA = { l: 180, p: 40, s: 20 };
const X_M8 = [40, 100];
const M8 = { d: 8, profondita: 12 }; // profondità non indicata
const BULLONE = { d: 12, x: 160, chiave: 19, testa: 7.5, foro: 5 }; // solo la posizione è quotata
const RONDELLA = { d: 26, s: 2 };

export function costruisci() {
  const zFronte = BARRA.p;
  const mezzo = BARRA.p / 2;
  const ySopra = BARRA.s;
  const foroAssiale = [{ x: 0, y: 0, d: BULLONE.foro, muto: true }];
  const ferro = (pezzo) => ({ ...pezzo, ferramenta: true, esploso: [0, 0.8, 0] });

  const pezzi = [
    {
      // Vista dall'alto, in due strati dal basso: nel primo i due M8 ciechi.
      ...tavola({
        id: 'barra',
        nome: 'Barra',
        l: BARRA.l,
        h: BARRA.p,
        strati: [{ s: M8.profondita, fori: X_M8.map((x) => ({ x, y: mezzo, d: M8.d })) }, { s: BARRA.s - M8.profondita }],
        piano: 'sopra',
        materiale: 'legno',
      }),
      fori: [{ x: BULLONE.x, y: mezzo, d: BULLONE.d, testo: `Foro passante per il bullone M12, in mezzeria, a ${BARRA.l - BULLONE.x} mm dall'estremità destra.` }],
      dettagli: [
        `Sotto, due fori M8 in mezzeria, a ${X_M8[0]} e ${X_M8[1]} mm dall'estremità sinistra. Il disegno li mostra solo nella vista da sotto: qui sono ciechi, profondi ${M8.profondita} mm (profondità non indicata).`,
      ],
    },
    ferro({
      ...tondo({ id: 'bullone', nome: 'Bullone M12', d: BULLONE.d, lunghezza: BARRA.s + RONDELLA.s, centro: [BULLONE.x, 0, mezzo], asse: 'y', materiale: 'acciaio' }),
      fori: foroAssiale,
      misure: 'M12, testa esagonale, con rondella',
      dettagli: [
        'Attraversa la barra dall\'alto e arriva a filo della faccia inferiore.',
        `Il disegno gli mette un cerchio bianco al centro, sia sulla testa sia in punta: è inteso come un foro lungo l'asse, di circa ${BULLONE.foro} mm (non quotato).`,
      ],
    }),
    ferro({
      ...tondo({ id: 'rondella', nome: '', d: RONDELLA.d, lunghezza: RONDELLA.s, centro: [BULLONE.x, ySopra, mezzo], asse: 'y', materiale: 'acciaio' }),
      fori: [{ x: 0, y: 0, d: BULLONE.d, muto: true }],
      nascosto: true,
    }),
    ferro({
      ...tondo({ id: 'bullone-testa', nome: '', d: BULLONE.chiave, lunghezza: BULLONE.testa, centro: [BULLONE.x, ySopra + RONDELLA.s, mezzo], asse: 'y', materiale: 'acciaio' }),
      contorno: contornoEsagono(BULLONE.chiave),
      fori: foroAssiale,
      nascosto: true,
    }),
  ];

  const tappe = [[0, zFronte], ...X_M8.map((x) => [x, mezzo]), [BULLONE.x, mezzo], [BARRA.l, zFronte]];
  const quote = [
    // Centri dei fori lungo la barra, sulla faccia inferiore.
    ...tappe.slice(1).map(([x, z], i) => {
      const [x0, z0] = tappe[i];
      return quota('barra', [x0, 0, z0], [x, 0, z], DAVANTI, zFronte + 14 - Math.max(z0, z), { alt: { a: [x0, 0, zFronte], b: [x, 0, zFronte], dir: SOTTO, dist: 14 } });
    }),
    quota('barra', [0, 0, zFronte], [BARRA.l, 0, zFronte], DAVANTI, 30, { alt: { dir: SOTTO, dist: 30 } }),

    // Spessore e mezzeria, sulla testa destra.
    quota('barra', [BARRA.l, 0, zFronte], [BARRA.l, ySopra, zFronte], DESTRA, 14, { alt: { a: [BARRA.l, 0, 0], b: [BARRA.l, ySopra, 0], dir: DIETRO, dist: 14 } }),
    quota('barra', [BARRA.l, ySopra, zFronte], [BARRA.l, ySopra, mezzo], DESTRA, 14, { alt: { dir: SOPRA, dist: 22 } }),
    quota('barra', [BARRA.l, ySopra, mezzo], [BARRA.l, ySopra, 0], DESTRA, 14, { alt: { dir: SOPRA, dist: 22 } }),
  ];

  const note = [
    'Misure in mm, ricavate dal disegno originale.',
    'Sullo stesso foglio sono disegnati quattro accessori lunghi 140 mm con due fori a 60 mm l\'uno dall\'altro, come i due M8 di questa barra: hanno ciascuno una pagina a parte, con la stessa sigla.',
    'Bullone, fori M8 e mezzeria della barra sono sulla stessa linea: il disegno scrive «20 20» sia nella vista di testa sia in quella da sotto, qui la quota compare una volta.',
    `Del bullone M12 il disegno quota solo la posizione: testa (chiave ${BULLONE.chiave}), rondella (Ø${RONDELLA.d}) e foro lungo l'asse (circa ${BULLONE.foro} mm) sono letti dal disegno.`,
    `I due M8 compaiono solo nella vista da sotto, come cerchi Ø8 contornati: sono resi come fori ciechi profondi ${M8.profondita} mm, ma il disegno non dice se sono filettati nel legno, inserti o fori passanti.`,
  ];

  return { pezzi, quote, note };
}
