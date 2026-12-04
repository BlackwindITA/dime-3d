// Che cosa dice ogni disegno, ricopiato a mano: i test lo confrontano col modello.
// Le dime sono nell'ordine dei fogli, come in dime/indice.js.

// Le quote scritte su ciascun disegno, ricopiate a mano: devono coincidere con quelle
// calcolate dal modello (escluse le misure stimate, che nel disegno non ci sono).
export const QUOTE_DEL_DISEGNO = {
  // Fogli 1–23
  'guida-boccola': [12, 10, 30, 10, 20, 80, 22, 50],
  'blocco-maniglia': [70, 30, 3, 30, 30, 180, 30],
  'staffa-u-100': [12, 76, 12, 9, 12, 100, 30, 6, 6, 6, 21],
  'tavole-cerniera-400': [15, 15, 15, 80, 15, 15, 15, 200, 200],
  'barra-m12-180': [20, 20, 20, 40, 60, 60, 20, 180],
  'blocco-fori-140': [30, 40, 20, 9, 40, 60, 40],
  'blocco-45-140': [40, 40, 20, 9, 40, 60, 40],
  'blocco-v-140': [30, 15, 40, 20, 9, 40, 60, 40, 140],
  'piastrina-asola-140': [15, 40, 20, 9, 20, 100, 20, 140],
  'listelli-m8-400': [15, 35, 35, 40, 35, 35, 35, 150, 90, 400, 10, 35, 70],
  'disco-150-sagoma-l': [10, 70, 20, 15, 105, 150, 30, 160, 80, 240, 140, 60, 200],
  'cassetta-rullo-57': [26, 10, 3.5, 35, 15, 70, 15, 100, 9, 30, 35, 75, 190, 15, 10, 57, 70, 145, 15, 230],
  'piano-gamba-400': [170, 15, 20, 150, 185, 20, 150, 165, 20, 50, 165, 400],
  'rulli-47': [10, 47, 70, 75, 145, 10, 47, 80, 90, 130, 300, 10, 26, 47, 15, 18],
  'piastra-foro-50': [15, 130, 70, 200, 50, 150, 150, 300],
  'piastrina-fori-160': [9, 35, 60, 20, 160],
  'mensola-asola-350': [90, 220, 40, 8, 35, 35, 70, 20, 330, 350, 50, 90, 12, 20, 200, 220, 20, 50],
  'squadretta-t-150': [10, 8, 10, 30, 50, 30, 30, 100, 20, 20, 20, 73, 60, 150, 93],
  'squadretta-rondella-140': [10, 10, 10, 35, 30, 30, 60, 20, 80, 40, 100, 35, 70, 140, 20],

  // Fogli 24–33
  'squadra-t-280': [30, 80, 57, 80, 280, 9, 9, 90, 80, 110, 280],
  'squadra-t-280-taglio-45': [30, 57, 80, 280, 9, 9, 90, 80, 110, 280],
  'squadra-45-350': [350, 80, 70, 350, 80, 9, 9],
  'squadra-t-295': [280, 90, 9, 90, 90, 80, 125, 295],
  'travetti-l-500': [90, 90, 200, 90, 90, 500],
  'squadra-t-700': [110, 150, 140, 400, 30, 23, 23, 155, 250, 15, 9, 80, 700],
  'guida-1200': [1200, 110, 40, 150, 15, 15],
  'base-morsetto-410': [150, 25, 9, 9, 250, 300, 110, 410, 40],

  // Fogli 34–41
  'piastra-incavo-274': [71, 168, 35, 12, 5, 15, 31.5, 46.5, 9, 9, 15, 259, 274],
  'base-fessura-520': [5, 125, 7, 125, 257, 9, 9, 40, 520, 60, 9, 9, 450],
  'blocco-45-90': [10, 40, 40, 90],
  'piano-finestra-360': [25, 10, 30, 5, 30, 300, 30, 160, 120, 80, 360, 35, 30, 40, 258, 62, 360, 38, 12, 12, 85],
  'listello-incavo-480': [165, 150, 165, 480, 45, 15, 15, 15, 1, 46],
  'pannello-morsetti-600': [220, 160, 220, 600, 45, 180, 225, 12, 30],
  'slitta-sponde-400': [30, 240, 30, 300, 60, 9, 12, 20, 20, 400],
  'culla-45-450': [160, 50, 110, 240, 120, 30, 15, 60, 12, 12, 15, 90, 15, 85, 365, 450],

  // Fogli 42–54

  // Fogli 55–66

  // Fogli 67–83
  'dima-t': [8, 45, 30, 20, 50, 70, 80, 200, 130, 70, 200, 9, 9],
  'dima-45': [70, 250, 20, 70, 70, 30, 115, 360, 9, 9],
  'guida-600': [9, 9, 9, 600, 70, 8, 20, 30, 80, 70, 50, 200],
  'piastra-asola': [
    ...[7, 20, 30, 190, 80, 300, 90, 10, 36], // piastra (7 sta per "6–8")
    ...[10, 30, 25, 5, 70, 4, 20, 3], // cursore col perno
    ...[10, 30, 20, 40, 100, 80, 20, 80, 180, 10, 3], // squadretta
  ],
  'tavola-400': [10, 30, 10, 80, 200, 200, 15, 15, 100, 200, 100, 20, 20, 400, 332, 400],
  'piastra-acrilico': [15, 36, 15, 15, 15, 130, 10, 260, 90, 30],
  // Nei disegni a più viste la stessa misura è ripetuta in ogni vista: qui compare una volta.
  'supporto-cerniera': [26, 30, 90, 40, 160, 15, 15, 90, 30, 12, 80, 25, 7],
  'telaio-h': [40, 15, 80, 40, 80, 200, 40, 40, 480, 480, 120, 12, 12, 30, 6, 12, 30, 6],
  'guida-700': [700, 70, 70, 45, 3, 90, 3, 30, 30, 240, 30, 30],
  'banchetto-320': [320, 15, 90, 30, 135, 9, 9, 30, 200, 30, 260, 110, 320, 35, 15, 45, 45, 30],
  // Le quattro parti del foglio delle battute hanno tre pagine separate.
  'battuta-squadra': [260, 30, 200, 30, 15, 15, 15, 10, 50, 15, 15, 9, 9, 15, 15, 60, 10],
  // La nervatura è quotata 35 ma dalle altre quote (60 e 10 a 45°) risulta 35,36.
  'battuta-45': [260, 30, 200, 30, 15, 15, 15, 15, 15, 9, 9, 60, 10, 10, 35.355339, 100, 15],
  'listello-sagoma': [...[200, 25, 15, 100, 30], ...[130, 60, 125, 100, 15, 15]],
  'culla-v': [400, 140, 120, 140, 15, 90, 15, 45, 100, 100, 200, 9, 9, 15, 15, 80, 30],

  // Fogli 84–91

  // Fogli 92–100
};

// Ingombro atteso (larghezza × altezza × profondità) dove il disegno lo dà senza ambiguità.
export const INGOMBRO = {
  'dima-t': [200, 200, 18],
  'guida-600': [600, 200, 27],
  'tavola-400': [400, 400, 30],
  'guida-700': [700, 240, 60],
  'banchetto-320': [320, 338, 135],
};
