// Elenco delle dime disponibili, nell'ordine dei fogli della serie.
// Per aggiungerne una: creare dime/<id>.js e aggiungerla qui, nel gruppo del suo foglio.

// Fogli 1–23
import * as guidaBoccola from './guida-boccola.js';
import * as bloccoManiglia from './blocco-maniglia.js';
import * as staffaU100 from './staffa-u-100.js';
import * as tavoleCerniera400 from './tavole-cerniera-400.js';
import * as barraM12180 from './barra-m12-180.js';
import * as bloccoFori140 from './blocco-fori-140.js';
import * as blocco45140 from './blocco-45-140.js';
import * as bloccoV140 from './blocco-v-140.js';
import * as piastrinaAsola140 from './piastrina-asola-140.js';
import * as listelliM8400 from './listelli-m8-400.js';
import * as disco150SagomaL from './disco-150-sagoma-l.js';
import * as cassettaRullo57 from './cassetta-rullo-57.js';
import * as pianoGamba400 from './piano-gamba-400.js';
import * as rulli47 from './rulli-47.js';
import * as piastraForo50 from './piastra-foro-50.js';
import * as piastrinaFori160 from './piastrina-fori-160.js';
import * as mensolaAsola350 from './mensola-asola-350.js';
import * as squadrettaT150 from './squadretta-t-150.js';
import * as squadrettaRondella140 from './squadretta-rondella-140.js';

// Fogli 24–33
import * as squadraT280 from './squadra-t-280.js';
import * as squadraT280Taglio45 from './squadra-t-280-taglio-45.js';
import * as squadra45350 from './squadra-45-350.js';
import * as squadraT295 from './squadra-t-295.js';
import * as travettiL500 from './travetti-l-500.js';
import * as squadraT700 from './squadra-t-700.js';
import * as guida1200 from './guida-1200.js';
import * as baseMorsetto410 from './base-morsetto-410.js';

// Fogli 34–41
import * as piastraIncavo274 from './piastra-incavo-274.js';
import * as baseFessura520 from './base-fessura-520.js';
import * as blocco4590 from './blocco-45-90.js';
import * as pianoFinestra360 from './piano-finestra-360.js';
import * as listelloIncavo480 from './listello-incavo-480.js';
import * as pannelloMorsetti600 from './pannello-morsetti-600.js';
import * as slittaSponde400 from './slitta-sponde-400.js';
import * as culla45450 from './culla-45-450.js';

// Fogli 42–54
import * as ponteCanale800 from './ponte-canale-800.js';
import * as pianoPonte400 from './piano-ponte-400.js';
import * as baseAlberi640 from './base-alberi-640.js';
import * as tavoletteFori160 from './tavolette-fori-160.js';
import * as pianoBraccio320 from './piano-braccio-320.js';
import * as piastrineIncavo168 from './piastrine-incavo-168.js';
import * as piastraAsole300 from './piastra-asole-300.js';
import * as battutaGuidaT800 from './battuta-guida-t-800.js';
import * as squadretta140BloccoV from './squadretta-140-blocco-v.js';

// Fogli 55–66
import * as blocchettiLama70 from './blocchetti-lama-70.js';
import * as bloccoDueLame300 from './blocco-due-lame-300.js';
import * as staffaPiatto210 from './staffa-piatto-210.js';
import * as battutaL65 from './battuta-l-65.js';

// Fogli 67–83
import * as dimaT from './dima-t.js';
import * as dima45 from './dima-45.js';
import * as guida600 from './guida-600.js';
import * as supportoCerniera from './supporto-cerniera.js';
import * as piastraAsola from './piastra-asola.js';
import * as tavola400 from './tavola-400.js';
import * as telaioH from './telaio-h.js';
import * as guida700 from './guida-700.js';
import * as banchetto320 from './banchetto-320.js';
import * as piastraAcrilico from './piastra-acrilico.js';
import * as battutaSquadra from './battuta-squadra.js';
import * as battuta45 from './battuta-45.js';
import * as listelloSagoma from './listello-sagoma.js';
import * as cullaV from './culla-v.js';

// Fogli 84–91
import * as tavolette220BloccoForo65 from './tavolette-220-blocco-foro-65.js';
import * as tavole400Foro38 from './tavole-400-foro-38.js';
import * as pannelli500Disco350 from './pannelli-500-disco-350.js';
import * as piastra385StaffaU82 from './piastra-385-staffa-u-82.js';
import * as piastra200ProfiliL200 from './piastra-200-profili-l-200.js';
import * as battutaL314ProfiliAsola from './battuta-l-314-profili-asola.js';
import * as basamento308Pannelli120 from './basamento-308-pannelli-120.js';

// Fogli 92–100
import * as profiloL90AsolaSpigolo from './profilo-l-90-asola-spigolo.js';
import * as squadretta100PiastraC150 from './squadretta-100-piastra-c-150.js';
import * as piatto500Foro44 from './piatto-500-foro-44.js';
import * as rullo46TubiQuadriMolla from './rullo-46-tubi-quadri-molla.js';
import * as lamiere135AsoleAngolare65 from './lamiere-135-asole-angolare-65.js';
import * as piano400PiastraL160Rullo55 from './piano-400-piastra-l-160-rullo-55.js';
import * as base400Piano200Squadra160 from './base-400-piano-200-squadra-160.js';

export const dime = [
  // 1–23
  guidaBoccola,
  bloccoManiglia,
  staffaU100,
  tavoleCerniera400,
  barraM12180,
  bloccoFori140,
  blocco45140,
  bloccoV140,
  piastrinaAsola140,
  listelliM8400,
  disco150SagomaL,
  cassettaRullo57,
  pianoGamba400,
  rulli47,
  piastraForo50,
  piastrinaFori160,
  mensolaAsola350,
  squadrettaT150,
  squadrettaRondella140,

  // 24–33
  squadraT280,
  squadraT280Taglio45,
  squadra45350,
  squadraT295,
  travettiL500,
  squadraT700,
  guida1200,
  baseMorsetto410,

  // 34–41
  piastraIncavo274,
  baseFessura520,
  blocco4590,
  pianoFinestra360,
  listelloIncavo480,
  pannelloMorsetti600,
  slittaSponde400,
  culla45450,

  // 42–54
  ponteCanale800,
  pianoPonte400,
  baseAlberi640,
  tavoletteFori160,
  pianoBraccio320,
  piastrineIncavo168,
  piastraAsole300,
  battutaGuidaT800,
  squadretta140BloccoV,

  // 55–66
  blocchettiLama70,
  bloccoDueLame300,
  staffaPiatto210,
  battutaL65,

  // 67–83
  dimaT,
  dima45,
  guida600,
  supportoCerniera,
  piastraAsola,
  tavola400,
  telaioH,
  guida700,
  banchetto320,
  piastraAcrilico,
  battutaSquadra,
  battuta45,
  listelloSagoma,
  cullaV,

  // 84–91
  tavolette220BloccoForo65,
  tavole400Foro38,
  pannelli500Disco350,
  piastra385StaffaU82,
  piastra200ProfiliL200,
  battutaL314ProfiliAsola,
  basamento308Pannelli120,

  // 92–100
  profiloL90AsolaSpigolo,
  squadretta100PiastraC150,
  piatto500Foro44,
  rullo46TubiQuadriMolla,
  lamiere135AsoleAngolare65,
  piano400PiastraL160Rullo55,
  base400Piano200Squadra160,
].map((modulo) => ({
  id: modulo.id,
  foglio: modulo.foglio,
  nome: modulo.nome,
  descrizione: modulo.descrizione,
  modulo,
}));

export const trovaDima = (id) => dime.find((d) => d.id === id);
