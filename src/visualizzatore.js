// Scena 3D di una dima: pezzi in legno, quote, viste, esploso, evidenziazione.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from '../vendor/CSS2DRenderer.js';
import { LineSegments2 } from '../vendor/lines/LineSegments2.js';
import { LineSegmentsGeometry } from '../vendor/lines/LineSegmentsGeometry.js';
import { LineMaterial } from '../vendor/lines/LineMaterial.js';
import { creaGeometria } from './geometria.js';
import { calcolaQuota } from './quote.js';

const INCHIOSTRO = 0x22303c;
const STIMATA = 0xc2410c;
const SPIGOLI = 0x4a3826;
const LEGNO = [0xd9bb8c, 0xe6cda3];

const CAMPO_VISIVO = 35; // gradi, camera prospettica
// Una quota vista quasi di taglio è illeggibile: oltre questa soglia si nasconde.
const SOGLIA_DI_TAGLIO = 0.92;

export const VISTE = {
  '3d': { direzione: [0.55, 0.32, 1], ortogonale: false },
  fronte: { direzione: [0, 0, 1], ortogonale: true },
  lato: { direzione: [1, 0, 0], ortogonale: true },
  // Quasi a piombo: con lo scarto minimo verso z il davanti del pezzo resta in basso sullo schermo.
  sopra: { direzione: [0, 1, 1e-4], ortogonale: true },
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
    const passo = 90 + r() * 220;
    const fase = r() * Math.PI * 2;
    ctx.strokeStyle = `rgba(110, 70, 30, ${0.03 + r() * 0.09})`;
    ctx.lineWidth = 0.6 + r() * 2.4;
    ctx.beginPath();
    for (let x = 0; x <= lato; x += 16) {
      const yy = y + Math.sin(x / passo + fase) * ampiezza;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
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
  // Molta luce diffusa e poca diretta: il legno resta chiaro da ogni lato.
  scena.add(new THREE.HemisphereLight(0xffffff, 0xcdbfa8, 2.1));
  const luce = new THREE.DirectionalLight(0xffffff, 1.2);
  scena.add(luce, luce.target);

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

  const venatura = tramaVenatura();
  const venaturaVerticale = venatura.clone();
  venaturaVerticale.rotation = Math.PI / 2;
  venaturaVerticale.needsUpdate = true;
  const stratiPerSpessore = new Map();
  const strati = (s) => {
    if (!stratiPerSpessore.has(s)) stratiPerSpessore.set(s, tramaStrati(s));
    return stratiPerSpessore.get(s);
  };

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

  function creaPezzo(pezzo, indice) {
    const geometria = creaGeometria(pezzo);
    const comune = { roughness: 0.85, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 };
    const materiali = [
      new THREE.MeshStandardMaterial({
        ...comune,
        color: LEGNO[indice % LEGNO.length],
        map: pezzo.h > pezzo.l ? venaturaVerticale : venatura,
      }),
      new THREE.MeshStandardMaterial({ ...comune, color: 0xffffff, map: strati(pezzo.s) }),
    ];
    const spigoli = new LineSegments2(
      new LineSegmentsGeometry().fromEdgesGeometry(new THREE.EdgesGeometry(geometria, 25)),
      new LineMaterial({ color: SPIGOLI, linewidth: 1.3, transparent: true }),
    );
    const gruppo = new THREE.Group();
    gruppo.add(new THREE.Mesh(geometria, materiali), spigoli);
    return { pezzo, gruppo, materiali, spigoli, geometria };
  }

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
      verso: new THREE.Vector3(...calcolo.verso),
      dir: new THREE.Vector3(...q.dir).normalize(),
      centro: new THREE.Vector3(...calcolo.etichetta),
      punti: [...calcolo.linea, ...calcolo.richiami.flat()],
    };
  }

  function svuota() {
    for (const p of pezziAttivi) {
      scena.remove(p.gruppo);
      p.geometria.dispose();
      p.spigoli.geometry.dispose();
      p.spigoli.material.dispose();
      p.materiali.forEach((m) => m.dispose());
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
      for (const m of p.materiali) {
        m.transparent = attenuato;
        m.opacity = attenuato ? 0.14 : 1;
        m.depthWrite = !attenuato;
        m.needsUpdate = true;
      }
      p.spigoli.material.opacity = attenuato ? 0.25 : 1;
    }
  }

  function centroERaggio() {
    const sfera = ingombroScena.getBoundingSphere(new THREE.Sphere());
    return { centro: sfera.center, raggio: Math.max(sfera.radius, 1) };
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
    const { centro, raggio } = centroERaggio();
    const direzione = new THREE.Vector3(...vista.direzione).normalize();
    camera = vista.ortogonale ? ortogonale : prospettica;
    for (const [altra, c] of comandi) c.enabled = altra === camera;

    // Prima si orienta la camera, poi si misura l'ingombro sugli assi dello schermo
    // per riempire bene il riquadro, qualunque sia la sua proporzione.
    camera.position.copy(centro).addScaledVector(direzione, raggio * 4);
    camera.lookAt(centro);
    camera.updateMatrixWorld();
    const destra = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const su = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    const aspetto = aggiornaProiezione();
    const tangenteV = Math.tan(THREE.MathUtils.degToRad(CAMPO_VISIVO) / 2);
    const tangenteH = tangenteV * aspetto;

    const { min, max } = ingombroScena;
    const spigolo = new THREE.Vector3();
    let l = 0;
    let h = 0;
    let distanza = 0;
    for (const x of [min.x, max.x]) {
      for (const y of [min.y, max.y]) {
        for (const z of [min.z, max.z]) {
          spigolo.set(x, y, z).sub(centro);
          const aDestra = Math.abs(spigolo.dot(destra));
          const inAlto = Math.abs(spigolo.dot(su));
          l = Math.max(l, aDestra);
          h = Math.max(h, inAlto);
          // Distanza minima perché questo spigolo resti dentro il cono visivo.
          distanza = Math.max(distanza, spigolo.dot(direzione) + Math.max(aDestra / tangenteH, inAlto / tangenteV));
        }
      }
    }
    if (vista.ortogonale) {
      mezzoIngombroVista = { l, h };
      distanza = raggio * 4;
      aggiornaProiezione();
    } else {
      distanza *= 1.05;
    }
    camera.position.copy(centro).addScaledVector(direzione, distanza);
    camera.zoom = 1;
    camera.near = distanza / 100;
    camera.far = distanza * 10;
    camera.updateProjectionMatrix();

    const c = comandi.get(camera);
    c.target.copy(centro);
    c.minDistance = raggio * 0.3;
    c.maxDistance = raggio * 8;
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
          const diTaglio =
            Math.abs(v.verso.dot(direzioneVista)) > SOGLIA_DI_TAGLIO ||
            Math.abs(v.dir.dot(direzioneVista)) > SOGLIA_DI_TAGLIO;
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

  const scostamentoLuce = new THREE.Vector3();
  function disegna() {
    richiesto = false;
    // La luce segue chi guarda, così il pezzo è leggibile da ogni lato.
    const { centro, raggio } = centroERaggio();
    camera.updateMatrixWorld();
    scostamentoLuce.set(0.3, 0.5, 0).transformDirection(camera.matrixWorld).multiplyScalar(raggio);
    luce.position.copy(camera.position).add(scostamentoLuce);
    luce.target.position.copy(centro);
    luce.target.updateMatrixWorld();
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
