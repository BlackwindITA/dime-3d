// Scena 3D di una dima: pezzi, quote, viste, esploso, evidenziazione. E le miniature per la home.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from '../vendor/CSS2DRenderer.js';
import { LineSegments2 } from '../vendor/lines/LineSegments2.js';
import { LineSegmentsGeometry } from '../vendor/lines/LineSegmentsGeometry.js';
import { LineMaterial } from '../vendor/lines/LineMaterial.js';
import { creaGeometria, creaSpigoli } from './geometria.js';
import { calcolaQuota } from './quote.js';

const INCHIOSTRO = 0x22303c;
const STIMATA = 0xc2410c;
const SPIGOLI = 0x4a3826;

const CAMPO_VISIVO = 35; // gradi, camera prospettica
// Una quota giace in un piano (linea di misura + linee di richiamo). Vista quasi di taglio è
// illeggibile: si nasconde quando lo sguardo forma con quel piano meno di circa 7°.
const SOGLIA_DI_TAGLIO = 0.12;

export const VISTE = {
  '3d': { direzione: [0.55, 0.32, 1], ortogonale: false },
  fronte: { direzione: [0, 0, 1], ortogonale: true },
  lato: { direzione: [1, 0, 0], ortogonale: true },
  // Quasi a piombo: con lo scarto minimo verso z il davanti del pezzo resta in basso sullo schermo.
  sopra: { direzione: [0, 1, 1e-4], ortogonale: true },
};

// Aspetto dei materiali. `strati`: bordo a strati del multistrato; `venatura`: fibra del legno.
const MATERIALI = {
  multistrato: { colori: [0xd9bb8c, 0xe6cda3], venatura: true, strati: true },
  legno: { colori: [0xd2b183], venatura: true },
  legnoScuro: { colori: [0x94714a], venatura: true },
  alluminio: { colori: [0xb9bdc1], ruvidezza: 0.45 },
  acciaio: { colori: [0x8b9097], ruvidezza: 0.4 },
  acrilico: { colori: [0xc4eef3], ruvidezza: 0.15, opacita: 0.42 },
  plastica: { colori: [0x3d3a38], ruvidezza: 0.6 },
  rosso: { colori: [0xc44a44], ruvidezza: 0.7 }, // i pezzi che i disegni colorano di rosso
};

/** Generatore di numeri casuali ripetibile, così la venatura è sempre la stessa. */
function casuale(seme) {
  let s = seme;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tramaDaTela(tela) {
  const trama = new THREE.CanvasTexture(tela);
  trama.colorSpace = THREE.SRGBColorSpace;
  trama.wrapS = trama.wrapT = THREE.RepeatWrapping;
  trama.anisotropy = 4;
  return trama;
}

/** Venatura chiara per le facce: 256 mm di legno per lato della trama. */
function tramaVenatura() {
  const lato = 512;
  const tela = document.createElement('canvas');
  tela.width = tela.height = lato;
  const ctx = tela.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, lato, lato);
  const r = casuale(7);
  for (let i = 0; i < 170; i++) {
    const y = r() * lato;
    const ampiezza = 1 + r() * 5;
    // Un numero intero di onde sulla larghezza: la trama si ripete senza giunte.
    const onde = 1 + Math.floor(r() * 3);
    const fase = r() * Math.PI * 2;
    ctx.strokeStyle = `rgba(110, 70, 30, ${0.03 + r() * 0.09})`;
    ctx.lineWidth = 0.6 + r() * 2.4;
    // Ogni tratto è ridisegnato una trama più su e una più giù, per chiudere anche in verticale.
    for (const salto of [-lato, 0, lato]) {
      ctx.beginPath();
      for (let x = 0; x <= lato; x += 16) {
        const yy = y + salto + Math.sin((x / lato) * Math.PI * 2 * onde + fase) * ampiezza;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  }
  const trama = tramaDaTela(tela);
  trama.repeat.set(1 / 256, 1 / 256);
  return trama;
}

/** Strati del multistrato per i bordi: una ripetizione copre esattamente lo spessore. */
function tramaStrati(spessore) {
  const strati = 7;
  const alto = 10;
  const tela = document.createElement('canvas');
  tela.width = 4;
  tela.height = strati * alto;
  const ctx = tela.getContext('2d');
  for (let i = 0; i < strati; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e8d3ad' : '#b8925f';
    ctx.fillRect(0, i * alto, 4, alto);
    ctx.fillStyle = 'rgba(70, 45, 20, 0.45)';
    ctx.fillRect(0, i * alto, 4, 1);
  }
  const trama = tramaDaTela(tela);
  // Sui bordi Three.js usa v = 1 − z (in mm): si riporta lo spessore su una ripetizione intera.
  trama.repeat.set(1 / 40, 1 / spessore);
  trama.offset.y = -1 / spessore;
  return trama;
}

/** Le trame si creano una volta sola e si riusano tra visualizzatore e miniature. */
const trame = {
  venature: null,
  strati: new Map(),
  venatura(verticale) {
    if (!this.venature) {
      const orizzontale = tramaVenatura();
      const ruotata = orizzontale.clone();
      ruotata.rotation = Math.PI / 2;
      ruotata.needsUpdate = true;
      this.venature = { orizzontale, ruotata };
    }
    return verticale ? this.venature.ruotata : this.venature.orizzontale;
  },
  strato(spessore) {
    if (!this.strati.has(spessore)) this.strati.set(spessore, tramaStrati(spessore));
    return this.strati.get(spessore);
  },
};

/** Mesh e spigoli di un pezzo, già nella posizione di montaggio. */
function creaPezzo(pezzo, indice) {
  const aspetto = MATERIALI[pezzo.materiale ?? 'multistrato'];
  const geometria = creaGeometria(pezzo);
  const opacita = aspetto.opacita ?? 1;
  const comune = {
    roughness: aspetto.ruvidezza ?? 0.85,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    transparent: opacita < 1,
    opacity: opacita,
    depthWrite: opacita === 1,
  };
  // `tinta` fissa il tono (per pezzi che devono sembrare uno solo), altrimenti si alternano.
  const colore = aspetto.colori[(pezzo.tinta ?? indice) % aspetto.colori.length];
  const venatura = aspetto.venatura ? trame.venatura(pezzo.h > pezzo.l) : null;
  const spessoreTotale = pezzo.strati ? pezzo.strati.reduce((somma, s) => somma + s.s, 0) : pezzo.s;
  const materiali = [
    new THREE.MeshStandardMaterial({ ...comune, color: colore, map: venatura }),
    // `bordoPieno`: nei profili estrusi le facce grandi sono i fianchi dell'estrusione,
    // quindi niente strati del multistrato ma venatura nel verso della lunghezza.
    aspetto.strati && !pezzo.bordoPieno
      ? new THREE.MeshStandardMaterial({ ...comune, color: 0xffffff, map: trame.strato(spessoreTotale) })
      : new THREE.MeshStandardMaterial({ ...comune, color: colore, map: aspetto.venatura ? trame.venatura(Boolean(pezzo.bordoPieno)) : null }),
  ];
  const spigoli = new LineSegments2(
    new LineSegmentsGeometry().setPositions(creaSpigoli(pezzo)),
    new LineMaterial({ color: SPIGOLI, linewidth: 1.3, transparent: true }),
  );
  const gruppo = new THREE.Group();
  gruppo.add(new THREE.Mesh(geometria, materiali), spigoli);
  return { pezzo, gruppo, materiali, spigoli, geometria, opacita };
}

function eliminaPezzo(p) {
  p.geometria.dispose();
  p.spigoli.geometry.dispose();
  p.spigoli.material.dispose();
  p.materiali.forEach((m) => m.dispose());
}

function aggiungiLuci(scena) {
  // Molta luce diffusa e poca diretta: il legno resta chiaro da ogni lato.
  scena.add(new THREE.HemisphereLight(0xffffff, 0xcdbfa8, 2.1));
  const luce = new THREE.DirectionalLight(0xffffff, 1.2);
  scena.add(luce, luce.target);
  return luce;
}

const scostamentoLuce = new THREE.Vector3();
/** La luce segue chi guarda, così il pezzo è leggibile da ogni lato. */
function puntaLuce(luce, camera, centro, raggio) {
  camera.updateMatrixWorld();
  scostamentoLuce.set(0.3, 0.5, 0).transformDirection(camera.matrixWorld).multiplyScalar(raggio);
  luce.position.copy(camera.position).add(scostamentoLuce);
  luce.target.position.copy(centro);
  luce.target.updateMatrixWorld();
}

/**
 * Orienta la camera lungo `direzione` e misura l'ingombro sugli assi dello schermo.
 * Restituisce il mezzo ingombro (l, h) e la distanza minima perché tutto stia nel cono visivo.
 */
function misuraInquadratura(camera, scatola, direzione, aspetto) {
  const sfera = scatola.getBoundingSphere(new THREE.Sphere());
  const centro = sfera.center;
  const raggio = Math.max(sfera.radius, 1);
  camera.position.copy(centro).addScaledVector(direzione, raggio * 4);
  camera.lookAt(centro);
  camera.updateMatrixWorld();
  const destra = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const su = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  const tangenteV = Math.tan(THREE.MathUtils.degToRad(CAMPO_VISIVO) / 2);
  const tangenteH = tangenteV * aspetto;
  const spigolo = new THREE.Vector3();
  let l = 0;
  let h = 0;
  let distanza = 0;
  for (const x of [scatola.min.x, scatola.max.x]) {
    for (const y of [scatola.min.y, scatola.max.y]) {
      for (const z of [scatola.min.z, scatola.max.z]) {
        spigolo.set(x, y, z).sub(centro);
        const aDestra = Math.abs(spigolo.dot(destra));
        const inAlto = Math.abs(spigolo.dot(su));
        l = Math.max(l, aDestra);
        h = Math.max(h, inAlto);
        distanza = Math.max(distanza, spigolo.dot(direzione) + Math.max(aDestra / tangenteH, inAlto / tangenteV));
      }
    }
  }
  return { centro, raggio, l, h, distanza };
}

function geometriaSegmenti(segmenti) {
  return new LineSegmentsGeometry().setPositions(segmenti.flat(2));
}

export function creaVisualizzatore(contenitore) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.classList.add('tela__modello');
  contenitore.append(renderer.domElement);

  const etichette = new CSS2DRenderer();
  etichette.domElement.classList.add('tela__etichette');
  contenitore.append(etichette.domElement);

  const scena = new THREE.Scene();
  const luce = aggiungiLuci(scena);

  const prospettica = new THREE.PerspectiveCamera(CAMPO_VISIVO, 1, 1, 10000);
  const ortogonale = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 10000);
  const comandi = new Map(
    [prospettica, ortogonale].map((camera) => {
      const c = new OrbitControls(camera, renderer.domElement);
      c.addEventListener('change', richiedi);
      return [camera, c];
    }),
  );
  let camera = prospettica;

  const materialeLinea = (colore, tratteggio) =>
    new LineMaterial({
      color: colore,
      linewidth: 1.4,
      dashed: tratteggio,
      dashSize: 2.5,
      gapSize: 2,
      depthTest: false,
      transparent: true,
    });
  const lineeQuota = new Map(
    [INCHIOSTRO, STIMATA].map((colore) => [
      colore,
      { continua: materialeLinea(colore, false), tratteggiata: materialeLinea(colore, true) },
    ]),
  );

  // Stato che sopravvive al cambio di modello (per esempio quando si toglie l'asola).
  let pezziAttivi = [];
  let quoteAttive = [];
  let ingombroScena = new THREE.Box3();
  let quoteVisibili = true;
  let esploso = 0;
  let evidenziato = null;
  let vistaCorrente = null;
  let mezzoIngombroVista = { l: 1, h: 1 };
  let richiesto = false;

  function creaVariante(q) {
    const calcolo = calcolaQuota(q);
    const linee = lineeQuota.get(q.stimata ? STIMATA : INCHIOSTRO);
    const continui = new LineSegments2(geometriaSegmenti([calcolo.linea, ...calcolo.tacche]), linee.continua);
    const richiami = new LineSegments2(geometriaSegmenti(calcolo.richiami), linee.tratteggiata);
    richiami.computeLineDistances();
    for (const linea of [continui, richiami]) linea.renderOrder = 10;

    const elemento = document.createElement('div');
    elemento.className = q.stimata ? 'quota quota--stimata' : 'quota';
    elemento.textContent = calcolo.testo;
    const etichetta = new CSS2DObject(elemento);
    etichetta.position.set(...calcolo.etichetta);

    const gruppo = new THREE.Group();
    gruppo.add(continui, richiami, etichetta);
    return {
      gruppo,
      elemento,
      geometrie: [continui.geometry, richiami.geometry],
      normale: new THREE.Vector3(...calcolo.verso).cross(new THREE.Vector3(...q.dir).normalize()).normalize(),
      centro: new THREE.Vector3(...calcolo.etichetta),
      punti: [...calcolo.linea, ...calcolo.richiami.flat()],
    };
  }

  function svuota() {
    for (const p of pezziAttivi) {
      scena.remove(p.gruppo);
      eliminaPezzo(p);
    }
    for (const q of quoteAttive) {
      for (const v of q.varianti) {
        v.elemento.remove();
        v.geometrie.forEach((g) => g.dispose());
      }
    }
    pezziAttivi = [];
    quoteAttive = [];
  }

  /** Mostra un modello { pezzi, quote }. Alla prima chiamata inquadra la vista 3D. */
  function mostra(modello) {
    svuota();
    ingombroScena = new THREE.Box3();
    pezziAttivi = modello.pezzi.map(creaPezzo);
    for (const p of pezziAttivi) {
      scena.add(p.gruppo);
      p.geometria.computeBoundingBox();
      ingombroScena.union(p.geometria.boundingBox);
    }
    quoteAttive = modello.quote.map((q) => {
      const padre = pezziAttivi.find((p) => p.pezzo.id === q.pezzo) ?? pezziAttivi[0];
      const varianti = [q, ...(q.alt ? [{ ...q, ...q.alt }] : [])].map(creaVariante);
      for (const v of varianti) {
        padre.gruppo.add(v.gruppo);
        v.punti.forEach((p) => ingombroScena.expandByPoint(new THREE.Vector3(...p)));
      }
      return { padre, varianti };
    });
    applicaEsploso();
    applicaEvidenza();
    if (vistaCorrente) richiedi();
    else impostaVista('3d');
  }

  function applicaEsploso() {
    for (const p of pezziAttivi) {
      p.gruppo.position.fromArray(p.pezzo.esploso ?? [0, 0, 0]).multiplyScalar(esploso);
    }
  }

  function applicaEvidenza() {
    for (const p of pezziAttivi) {
      const attenuato = evidenziato !== null && evidenziato !== p.pezzo.id;
      const opacita = attenuato ? Math.min(0.14, p.opacita) : p.opacita;
      for (const m of p.materiali) {
        m.transparent = opacita < 1;
        m.opacity = opacita;
        m.depthWrite = opacita === 1;
        m.needsUpdate = true;
      }
      p.spigoli.material.opacity = attenuato ? 0.25 : 1;
    }
  }

  function aggiornaProiezione() {
    const larghezza = Math.max(contenitore.clientWidth, 1);
    const altezza = Math.max(contenitore.clientHeight, 1);
    const aspetto = larghezza / altezza;
    prospettica.aspect = aspetto;
    prospettica.updateProjectionMatrix();
    const mezzaAltezza = Math.max(mezzoIngombroVista.h, mezzoIngombroVista.l / aspetto) * 1.06;
    ortogonale.top = mezzaAltezza;
    ortogonale.bottom = -mezzaAltezza;
    ortogonale.right = mezzaAltezza * aspetto;
    ortogonale.left = -mezzaAltezza * aspetto;
    ortogonale.updateProjectionMatrix();
    return aspetto;
  }

  function impostaVista(nome) {
    const vista = VISTE[nome];
    if (!vista) return;
    vistaCorrente = nome;
    const direzione = new THREE.Vector3(...vista.direzione).normalize();
    camera = vista.ortogonale ? ortogonale : prospettica;
    for (const [altra, c] of comandi) c.enabled = altra === camera;

    const misura = misuraInquadratura(camera, ingombroScena, direzione, aggiornaProiezione());
    let distanza = misura.distanza * 1.05;
    if (vista.ortogonale) {
      mezzoIngombroVista = { l: misura.l, h: misura.h };
      distanza = misura.raggio * 4;
      aggiornaProiezione();
    }
    camera.position.copy(misura.centro).addScaledVector(direzione, distanza);
    camera.zoom = 1;
    camera.near = distanza / 100;
    camera.far = distanza * 10;
    camera.updateProjectionMatrix();

    const c = comandi.get(camera);
    c.target.copy(misura.centro);
    c.minDistance = misura.raggio * 0.3;
    c.maxDistance = misura.raggio * 8;
    c.minZoom = 0.4;
    c.maxZoom = 12;
    c.update();
    richiedi();
  }

  const direzioneVista = new THREE.Vector3();
  const centroQuota = new THREE.Vector3();
  function aggiornaQuote() {
    for (const q of quoteAttive) {
      let scelta = null;
      // Con un pezzo evidenziato restano solo le sue quote.
      const delPezzoInVista = evidenziato === null || evidenziato === q.padre.pezzo.id;
      if (quoteVisibili && delPezzoInVista) {
        for (const v of q.varianti) {
          if (camera.isOrthographicCamera) camera.getWorldDirection(direzioneVista);
          else direzioneVista.copy(centroQuota.copy(v.centro).add(q.padre.gruppo.position)).sub(camera.position).normalize();
          const diTaglio = Math.abs(v.normale.dot(direzioneVista)) < SOGLIA_DI_TAGLIO;
          if (!diTaglio) {
            scelta = v;
            break;
          }
        }
      }
      for (const v of q.varianti) v.gruppo.visible = v === scelta;
    }
  }

  function richiedi() {
    if (richiesto) return;
    richiesto = true;
    requestAnimationFrame(disegna);
  }

  function disegna() {
    richiesto = false;
    const sfera = ingombroScena.getBoundingSphere(new THREE.Sphere());
    puntaLuce(luce, camera, sfera.center, Math.max(sfera.radius, 1));
    aggiornaQuote();
    renderer.render(scena, camera);
    etichette.render(scena, camera);
  }

  new ResizeObserver(() => {
    const larghezza = contenitore.clientWidth;
    const altezza = contenitore.clientHeight;
    if (!larghezza || !altezza) return;
    renderer.setSize(larghezza, altezza);
    etichette.setSize(larghezza, altezza);
    aggiornaProiezione();
    // Il ridisegno è immediato: aspettando il prossimo fotogramma la tela lampeggerebbe vuota.
    disegna();
  }).observe(contenitore);

  return {
    mostra,
    impostaVista,
    impostaQuote(visibili) {
      quoteVisibili = visibili;
      richiedi();
    },
    impostaEsploso(mm) {
      esploso = mm;
      applicaEsploso();
      richiedi();
    },
    evidenzia(idPezzo) {
      evidenziato = idPezzo;
      applicaEvidenza();
      richiedi();
    },
  };
}

/**
 * Prepara un disegnatore di miniature: una sola tela WebGL riusata per tutte le dime.
 * La funzione restituita disegna i pezzi in vista 3D e ne dà l'immagine come indirizzo `data:`.
 */
export function creaMiniature(larghezza = 640, altezza = 400) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(larghezza, altezza, false);
  const scena = new THREE.Scene();
  const luce = aggiungiLuci(scena);
  const camera = new THREE.PerspectiveCamera(CAMPO_VISIVO, larghezza / altezza, 1, 10000);
  const direzione = new THREE.Vector3(...VISTE['3d'].direzione).normalize();

  return function miniatura(pezzi) {
    const scatola = new THREE.Box3();
    const oggetti = pezzi.map(creaPezzo);
    for (const o of oggetti) {
      scena.add(o.gruppo);
      o.geometria.computeBoundingBox();
      scatola.union(o.geometria.boundingBox);
    }
    const misura = misuraInquadratura(camera, scatola, direzione, larghezza / altezza);
    const distanza = misura.distanza * 1.08;
    camera.position.copy(misura.centro).addScaledVector(direzione, distanza);
    camera.near = distanza / 100;
    camera.far = distanza * 10;
    camera.updateProjectionMatrix();
    puntaLuce(luce, camera, misura.centro, misura.raggio);
    renderer.render(scena, camera);
    const immagine = renderer.domElement.toDataURL('image/png');
    for (const o of oggetti) {
      scena.remove(o.gruppo);
      eliminaPezzo(o);
    }
    return immagine;
  };
}
