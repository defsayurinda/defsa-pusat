const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');

// menu HP
const menu = $('.menu');
const buka = (x) => { menu.setAttribute('aria-expanded', x); $('.atas').classList.toggle('terbuka', x); };
menu.addEventListener('click', () => buka(menu.getAttribute('aria-expanded') !== 'true'));
$('#menu').addEventListener('click', (e) => e.target.closest('a') && buka(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { buka(false); menu.focus(); } });

// salin perintah
for (const b of $$('.salin')) b.addEventListener('click', async () => {
  const kode = $('code', b.parentElement);
  try { await navigator.clipboard.writeText(kode.textContent); b.textContent = 'Tersalin'; }
  catch { getSelection().selectAllChildren(kode); b.textContent = 'Tekan Ctrl+C'; }
  setTimeout(() => (b.textContent = 'Salin'), 2000);
});

// saring karya; awalnya hanya karya unggulan
if ($('.karya')) {
  const kartu = $$('.karya'), lagi = $('.lagi'), saring = $$('[data-saring]');
  let jenis = '', semua = false;
  const tampil = () => {
    let n = 0;
    for (const k of kartu) {
      const ya = jenis ? k.dataset.jenis.split('|').includes(jenis) : semua || 'unggulan' in k.dataset;
      k.hidden = !ya;
      n += ya;
    }
    lagi.hidden = Boolean(jenis) || semua;
    $('.jumlah').textContent = jenis || semua ? `${n} karya` : `${n} karya pilihan dari ${kartu.length}`;
  };
  for (const b of saring) b.addEventListener('click', () => {
    jenis = b.dataset.saring; semua = !jenis;
    saring.forEach((x) => x.setAttribute('aria-pressed', x === b));
    tampil();
  });
  lagi.addEventListener('click', () => { semua = true; tampil(); $('.karya:not([data-unggulan]) a').focus({ preventScroll: true }); });
  tampil();
}

// tab pemulihan
if ($('[role=tab]')) {
  const tab = $$('[role=tab]');
  const pilih = (t) => tab.forEach((x) => {
    const ya = x === t;
    x.setAttribute('aria-selected', ya); x.tabIndex = ya ? 0 : -1;
    $(`#${x.getAttribute('aria-controls')}`).hidden = !ya;
  });
  tab.forEach((t, i) => {
    t.addEventListener('click', () => pilih(t));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { const u = tab[(i + d + tab.length) % tab.length]; pilih(u); u.focus(); }
    });
  });
  pilih(tab[0]);
}

// adegan 3D: tanpa WebGL atau saat pengguna meminta gerak dikurangi, gambar diam tetap dipakai
if ($('#panggung')) {
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bisa3d = () => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } };
  const panggung = $('#panggung'), cerita = $('#cerita'), atas = $('.atas');
  const posisi = () => {
    const tinggi = innerHeight;
    const tahap = $$('.tahap').map((t) => t.getBoundingClientRect());
    if (tahap[0].top > tinggi * 0.5) return Math.max(0, 1 - (tahap[0].top - tinggi * 0.5) / (tinggi * 0.75)) * 0.98;
    const i = tahap.findIndex((r) => r.bottom > tinggi * 0.5);
    return i < 0 ? 7 : i + 1 + ((tinggi * 0.5 - tahap[i].top) / tahap[i].height - 0.5) * 0.98;
  };
  // teks tahap memudar sebelum menyentuh judul cerita yang menempel di atas
  const judulCerita = $('.cerita-kepala'), kartu = $$('.kartu-tahap');
  const pudarkan = () => {
    if (getComputedStyle(judulCerita).position !== 'sticky') return;
    const batas = judulCerita.getBoundingClientRect().bottom;
    for (const k of kartu) for (const x of k.children) x.style.opacity = Math.min(1, Math.max(0, (x.getBoundingClientRect().top - batas) / 70));
  };
  let adegan = null;
  const gulir = () => {
    atas.classList.toggle('padat', scrollY > 40);
    const usai = cerita.getBoundingClientRect().bottom <= 0;
    panggung.classList.toggle('usai', usai);
    $('#jeda').hidden = !adegan || cerita.getBoundingClientRect().bottom < innerHeight; // tidak menutupi bagian sesudah cerita
    adegan?.tampak(!usai);
    if (!usai) { pudarkan(); adegan?.maju(posisi()); }
  };
  addEventListener('scroll', gulir, { passive: true });
  addEventListener('resize', gulir);
  gulir();
  if (!tenang && !navigator.connection?.saveData && bisa3d()) {
    const { buatAdegan } = await import('./adegan.js');
    const a = buatAdegan(panggung, `${import.meta.env.BASE_URL}studio/`, innerWidth < 900);
    a.selesai.then(() => {
      adegan = a;
      if (new URLSearchParams(location.search).has('uji')) window.adegan = a;
      gulir();
    }).catch((err) => console.error('Model 3D tidak termuat', err));
    $('#jeda').addEventListener('click', (e) => {
      const x = e.target.getAttribute('aria-pressed') !== 'true';
      e.target.setAttribute('aria-pressed', x);
      e.target.textContent = x ? 'Lanjutkan animasi' : 'Jeda animasi';
      a.jeda(x);
    });
  }
}
else $('.atas').classList.add('padat');
