// Adegan pembuka: studi kasus RS dibangun mengikuti gulir, memakai mesin, model, alat, dan jadwal yang sama dengan BIM Studio.
// Digambar hanya saat ada gerak supaya laptop tidak panas.
import { Box3, PerspectiveCamera, WebGLRenderer } from 'three';
import { buatStudio } from './studio.ts';
import { buatLapangan } from './alat.ts';

// p: 0 = pembuka (gedung jadi, senja), 1..6 = tahap cerita, 7 = sesudahnya
// [p, minggu jadwal, sudut kamera (derajat), tinggi, jarak, tinggi titik pandang]
const ALUR = [
  [0, 98, 50, 15, 126, 11], [0.55, 98, 62, 28, 130, 8], [1, 4, 84, 40, 126, 2], [1.5, 9, 100, 38, 116, 1],
  [2, 17, 112, 32, 100, 1], [2.5, 22, 100, 24, 88, 0], [3, 36, 72, 34, 122, 8], [3.5, 46, 60, 34, 126, 10],
  [4, 56, 46, 26, 124, 11], [4.6, 70, 62, 30, 126, 10], [5, 80, 86, 42, 134, 8], [5.6, 90, 70, 32, 126, 9], [6, 98, 54, 20, 126, 11], [7, 98, 44, 15, 124, 11],
];
const SENJA = [0.42, 6.35]; // sebelum yang pertama dan sesudah yang kedua: senja
const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const alur = (p) => {
  let i = 0;
  while (i < ALUR.length - 2 && p > ALUR[i + 1][0]) i++;
  const a = ALUR[i], b = ALUR[i + 1], u = jepit((p - a[0]) / (b[0] - a[0])), t = u * u * (3 - 2 * u);
  return a.map((v, k) => v + (b[k] - v) * (k === 1 ? u : t));
};

export function buatAdegan(wadah, dasar, hemat) {
  const renderer = new WebGLRenderer({ antialias: hemat, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, hemat ? 1.5 : 1.25));
  const url = (n) => `${dasar}${n}`;
  const studio = buatStudio(renderer, url, hemat ? 'hemat' : 'tinggi');
  const kamera = new PerspectiveCamera(32, 1, 1, 2600);
  let lapangan = null, tuju = 0, kini = 0, jeda = false, terlihat = true, ayun = 0, raf = 0, terakhir = 0, siap = false, langit = '';

  const susun = (cepat) => {
    const [, minggu, sudut, tinggi, jarak, pandang] = alur(kini);
    const senja = kini < SENJA[0] || kini > SENJA[1] ? 'senja' : 'siang';
    if (senja !== langit) { langit = senja; void studio.suasana(senja).then(minta); }
    const sempit = jepit(1.3 / kamera.aspect, 1, 1.7); // layar tegak: mundur supaya gedung tetap utuh
    const s = ((sudut + Math.sin(ayun) * 5) * Math.PI) / 180;
    kamera.position.set(-10 + Math.cos(s) * jarak * sempit, tinggi * (sempit > 1.3 ? 1.35 : 1), -22 + Math.sin(s) * jarak * sempit);
    kamera.lookAt(-8, pandang, -22);
    studio.pohonTapak.visible = minggu >= 94;
    studio.minggu(minggu);
    lapangan?.update(minggu, performance.now(), false);
    studio.waktu(performance.now() / 1000);
    studio.render(kamera, cepat);
    return minggu;
  };
  const langkah = (waktu) => {
    raf = 0;
    if (!siap || !terlihat || document.hidden) return;
    const dt = waktu - terakhir;
    const bergerak = Math.abs(tuju - kini) > 0.002;
    if (dt > (bergerak ? 15 : 32)) { // halus saat digulir, ±30 gambar per detik saat hanya mengayun
      terakhir = waktu;
      const d = Math.min(dt, 100) / 1000;
      kini = bergerak ? kini + (tuju - kini) * (1 - Math.exp(-d * 4.5)) : tuju;
      if (!jeda) ayun += d * 0.16;
      susun(!jeda || bergerak);
    }
    if (!jeda || kini !== tuju) minta();
  };
  function minta() { if (!raf) raf = requestAnimationFrame(langkah); }

  const ukur = () => {
    const { clientWidth: w, clientHeight: h } = wadah;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    studio.ukuran(w, h);
    kamera.aspect = w / h;
    kamera.fov = kamera.aspect < 0.8 ? 46 : 32;
    // di layar lebar gedung digeser ke kanan supaya judul di kiri tetap terbaca
    if (w > 900) kamera.setViewOffset(w, h, -w * 0.23, -h * 0.02, w, h); else kamera.setViewOffset(w, h, 0, h * 0.2, w, h);
    kamera.updateProjectionMatrix();
    if (siap) { terakhir = 0; minta(); }
  };
  new ResizeObserver(ukur).observe(wadah);
  document.addEventListener('visibilitychange', minta);

  const selesai = Promise.all([studio.siap, fetch(url('rencana.json')).then((r) => r.json())]).then(async ([, r]) => {
    const kotak = new Box3(), satu = new Box3();
    const gedung = ['struktur', 'arsitektur', 'fasad'];
    for (const m of studio.meshes) if (gedung.includes(m.userData.kategori)) kotak.union(satu.setFromObject(m));
    lapangan = buatLapangan(kotak, -1, -3.8, r.tugas, studio.bahan);
    studio.scene.add(lapangan.root);
    studio.jadwal(new Map(Object.entries(r.elemen)));
    await studio.suasana('senja');
    siap = true;
    ukur();
    // siapkan semua bahan (siang, alat proyek, gedung jadi) sebelum tampil supaya guliran pertama tidak tersendat
    await studio.suasana('siang');
    for (const p of [1, 2, 3, 4.5, 5.5]) { kini = p; susun(true); }
    kini = tuju;
    susun(true);
    susun(false);
    wadah.append(renderer.domElement);
    wadah.classList.add('siap');
    minta();
  });

  return {
    selesai,
    maju(p) { if (p !== tuju) { tuju = p; minta(); } },
    langsung(p, cepat = false) { tuju = kini = p; return siap ? susun(cepat) : 0; },
    jeda(x) { jeda = x; minta(); },
    tampak(x) { terlihat = x; if (x) minta(); },
  };
}
