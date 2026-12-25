// Adegan rumah sakit yang tumbuh mengikuti gulir. Digambar hanya saat perlu supaya laptop tidak panas.
import {
  AmbientLight, BoxGeometry, CircleGeometry, Color, DirectionalLight, Fog, HemisphereLight, Mesh, MeshStandardMaterial, PCFShadowMap,
  PerspectiveCamera, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const WARNA = {
  pondasi: '#f0a63a', struktur: '#cfd3d6', arsitektur: '#f0e4d0', fasad: '#e9e6df', tapak: '#6d9457', mep: '#e2703a', konteks: '#b9b3a6',
  kaca: '#4d86ad', putih: '#f4f2ec', abu: '#a9b0b6', tua: '#3d4654', daun: '#4f8a4a', merah: '#c8452f', hijau: '#3f7f6a', biru: '#1d4e96',
  aspal: '#535a63', paving: '#c0a98a',
};
const TANAH = ['tapak', 'konteks', 'daun', 'aspal', 'paving'];
const LANTAI = { B1: 0, LT1: 1, LT2: 2, LT3: 3, LT4: 4, LT5: 5, LT6: 6, ATAP: 7 };

// p: 0 = pembuka (gedung utuh, senja), 1..6 = tahap, 7 = sesudah cerita
const mulai = (kategori, lantai) => {
  const l = LANTAI[lantai] ?? 0;
  if (kategori === 'tapak' && l === 0) return -1;
  if (kategori === 'konteks' && l === 0) return -1;
  if (kategori === 'pondasi') return 1.45;
  if (kategori === 'struktur') return 2.4 + l * 0.09;
  if (kategori === 'mep') return 3.4;
  if (kategori === 'arsitektur') return 3.45 + l * 0.07;
  if (kategori === 'fasad') return 4.4 + l * 0.07;
  return 4.5 + l * 0.05;
};
// [p, putaran, tinggi kamera, jarak, target y]
const KAMERA = [[0, 0.55, 30, 128, 8], [1, 0.3, 50, 134, 0], [2, 0.12, 6, 138, -15], [3, 0.5, 34, 122, 6], [4, 0.9, 32, 116, 7], [5, 0.62, 44, 126, 7], [6, 0.28, 24, 124, 9], [7, 0.1, 34, 130, 9]];
// [p, langit/kabut, matahari, kuat matahari, kuat langit, terang jendela]
const WAKTU = [[0, '#243a63', '#ffb27a', 2.6, 1.1, 0.75], [1, '#5c7ea3', '#fff0d8', 2.6, 1.6, 0], [3, '#6d93b8', '#fff6e6', 3, 1.8, 0], [4.5, '#4f6f98', '#ffd9a8', 2.7, 1.4, 0.1], [6, '#14264a', '#8fb0ff', 0.9, 0.9, 1.3], [7, '#0c1a33', '#7f9fe8', 0.7, 0.7, 1.4]];
const halus = (t) => t * t * (3 - 2 * t);
const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ambil = (tabel, p) => {
  let i = 0;
  while (i < tabel.length - 2 && p > tabel[i + 1][0]) i++;
  return [tabel[i], tabel[i + 1], halus(jepit((p - tabel[i][0]) / (tabel[i + 1][0] - tabel[i][0])))];
};

export function buatAdegan(wadah, urlModel, hemat) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, hemat ? 1.25 : 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = !hemat;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  scene.background = new Color();
  scene.fog = new Fog('#000', 120, 330);
  const kamera = new PerspectiveCamera(34, 1, 1, 600);
  const matahari = new DirectionalLight('#fff', 2);
  matahari.position.set(70, 80, 60);
  if (!hemat) {
    matahari.castShadow = true;
    matahari.shadow.mapSize.set(1536, 1536);
    matahari.shadow.bias = -0.0006;
    matahari.shadow.normalBias = 0.25;
    Object.assign(matahari.shadow.camera, { left: -95, right: 95, top: 80, bottom: -80, near: 1, far: 260 });
  }
  const langit = new HemisphereLight('#cfe0ff', '#4c4636', 1);
  scene.add(matahari, matahari.target, langit, new AmbientLight('#8fa3c8', 0.35));

  const bahan = Object.fromEntries(Object.entries(WARNA).map(([k, w]) => [k, new MeshStandardMaterial({
    color: w, roughness: k === 'kaca' ? 0.25 : 0.88, metalness: 0,
    ...(k === 'kaca' ? { emissive: '#ffc46b', emissiveIntensity: 0 } : {}),
    ...(TANAH.includes(k) ? { transparent: true } : {}),
  })]));
  // tanah asli: hamparan sampai cakrawala dan dasar galian di bawah gedung
  bahan.galian = new MeshStandardMaterial({ color: '#8a6b4c', roughness: 1, transparent: true });
  const hampar = new Mesh(new CircleGeometry(420, 48), bahan.tapak);
  hampar.rotation.x = -Math.PI / 2;
  hampar.position.set(0, -7, 0);
  const galian = new Mesh(new BoxGeometry(150, 1, 92), bahan.galian);
  galian.position.set(0, -1.6, -26);
  galian.receiveShadow = hampar.receiveShadow = !hemat;
  scene.add(hampar, galian);
  const bagian = [];
  let tuju = 0, kini = 0, jeda = false, terlihat = true, ayun = 0, raf = 0, terakhir = 0, siap = false;
  const pusat = new Vector3(-6, 0, -26);
  const a = new Color(), b = new Color();

  const susun = () => {
    const p = kini;
    for (const m of bagian) {
      const s = p < 0.5 ? 1 - halus(jepit(p * 2 - 0.1)) * (m.mulai > 0 ? 1 : 0) : halus(jepit((p - m.mulai) / 0.5));
      const y = Math.max(s, 0.0001);
      m.mesh.visible = s > 0.002;
      // pondasi dibor dari atas ke bawah, bagian lain naik dari dasarnya
      const poros = m.turun ? m.maks : m.min;
      m.mesh.scale.y = y;
      m.mesh.position.y = poros * (1 - y);
    }
    // tahap pondasi: tanah dibuat tembus pandang supaya tiang terlihat
    const buka = 1 - 0.86 * halus(jepit(1 - Math.abs(p - 2) / 0.7));
    for (const k of [...TANAH, 'galian']) {
      bahan[k].opacity = buka;
      bahan[k].depthWrite = buka > 0.98;
    }
    const [k0, k1, t] = ambil(KAMERA, p);
    const c = k0.map((v, i) => v + (k1[i] - v) * t);
    const sempit = jepit(1.25 / kamera.aspect, 1, 2.1);
    const sudut = c[1] + Math.sin(ayun) * 0.05;
    kamera.position.set(pusat.x + Math.sin(sudut) * c[3] * sempit, c[2] * (sempit > 1.3 ? 1.35 : 1), pusat.z + Math.cos(sudut) * c[3] * sempit);
    kamera.lookAt(pusat.x, c[4], pusat.z);
    const [w0, w1, u] = ambil(WAKTU, p);
    const n = (i) => w0[i] + (w1[i] - w0[i]) * u;
    scene.background.copy(a.set(w0[1])).lerp(b.set(w1[1]), u);
    scene.fog.color.copy(scene.background);
    scene.fog.near = 120 * sempit;
    scene.fog.far = 330 * sempit;
    matahari.color.copy(a.set(w0[2])).lerp(b.set(w1[2]), u);
    matahari.intensity = n(3);
    langit.intensity = n(4);
    bahan.kaca.emissiveIntensity = n(5);
    renderer.render(scene, kamera);
  };

  const langkah = (waktu) => {
    raf = 0;
    if (!siap || !terlihat || document.hidden) return;
    const dt = waktu - terakhir;
    if (dt > 30) { // paling cepat ±30 gambar per detik
      terakhir = waktu;
      const d = Math.min(dt, 100) / 1000;
      const beda = tuju - kini;
      kini = Math.abs(beda) < 0.002 ? tuju : kini + beda * (1 - Math.exp(-d * 5));
      if (!jeda) ayun += d * 0.25;
      susun();
    }
    if (!jeda || kini !== tuju) minta();
  };
  const minta = () => { if (!raf) raf = requestAnimationFrame(langkah); };

  const ukur = () => {
    const { clientWidth: w, clientHeight: h } = wadah;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    kamera.aspect = w / h;
    // di layar lebar gedung digeser ke kanan supaya judul di kiri tetap terbaca
    if (w > 900) kamera.setViewOffset(w, h, -w * 0.24, 0, w, h); else kamera.setViewOffset(w, h, 0, h * 0.21, w, h);
    kamera.updateProjectionMatrix();
    if (siap) { terakhir = 0; minta(); }
  };
  new ResizeObserver(ukur).observe(wadah);
  document.addEventListener('visibilitychange', minta);

  const selesai = new GLTFLoader().loadAsync(urlModel).then((g) => {
    g.scene.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const { kategori, lantai } = o.userData;
      const dasar = bahan[kategori] ?? bahan.konteks;
      o.material = o.userData.grup.map(([nama, awal, jumlah], i) => { o.geometry.addGroup(awal, jumlah, i); return bahan[nama] ?? dasar; });
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      o.geometry.computeBoundingBox();
      o.castShadow = !hemat && kategori !== 'tapak' && kategori !== 'pondasi';
      o.receiveShadow = !hemat && kategori !== 'pondasi';
      bagian.push({ mesh: o, mulai: mulai(kategori, lantai), min: o.geometry.boundingBox.min.y, maks: o.geometry.boundingBox.max.y, turun: kategori === 'pondasi' });
    });
    matahari.target.position.copy(pusat);
    scene.add(g.scene);
    siap = true;
    ukur();
    kini = tuju;
    susun();
    wadah.append(renderer.domElement);
    wadah.classList.add('siap');
    minta();
  });

  return {
    selesai,
    maju(p) { if (p !== tuju) { tuju = p; minta(); } },
    langsung(p) { tuju = kini = p; if (siap) susun(); },
    jeda(x) { jeda = x; minta(); },
    tampak(x) { terlihat = x; if (x) minta(); },
  };
}
