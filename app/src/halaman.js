// Menyusun seluruh halaman menjadi HTML statis saat build, jadi isinya terbaca tanpa JavaScript.
import { readFileSync } from 'node:fs';
import * as I from '../isi/isi.js';

export const data = JSON.parse(readFileSync(new URL('../isi/karya.json', import.meta.url), 'utf8'));
const BASE = '/defsa-pusat/';
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const luar = (url, isi, kelas = '') => `<a href="${e(url)}"${kelas ? ` class="${kelas}"` : ''}>${isi}</a>`;
const kepala = (id, judul, teks = '') => `<div class="kepala"><h2 id="${id}-j">${judul}</h2>${teks ? `<p>${teks}</p>` : ''}</div>`;
const bagian = (id, kelas, isi) => `<section id="${id}" class="bagian ${kelas}" aria-labelledby="${id}-j"><div class="lebar">${isi}</div></section>`;

export const NAV = [['karya', 'Karya'], ['cv', 'CV'], ['skill', 'Skill'], ['cara', 'Cara kerja'], ['adaptasi', 'Adaptasi'], ['alat', 'Alat'], ['pulihkan', 'Pulihkan']];

const nav = () => `<a class="lompat" href="#isi">Lewati ke isi</a>
<header class="atas"><div class="lebar">
<a class="nama" href="#awal">Defsa Yurinda</a>
<nav aria-label="Utama"><button class="menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu">${NAV.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
</div></header>`;

const awal = () => `<div class="panggung" id="panggung" aria-hidden="true"><img src="${BASE}poster.webp" alt="" width="1600" height="1000" fetchpriority="high"></div>
<section id="awal" class="awal"><div class="lebar">
<h1>Dari data tanah sampai cara saya memakai&nbsp;AI.</h1>
<p>Karya teknik sipil, CV, skill, dan seluruh setup kerja saya. Satu tautan, siap dipasang lagi di laptop mana pun.</p>
<div class="tombol"><a class="utama" href="#pusat">Buka semua karya</a><a class="kedua" href="#pulihkan">Pasang di laptop baru</a></div>
</div></section>`;

const cerita = () => `<section id="cerita" class="cerita" aria-labelledby="cerita-j">
<div class="lebar cerita-kepala"><h2 id="cerita-j">Satu rumah sakit, enam tahap.</h2><a class="kedua kecil" href="#pusat">Lewati cerita</a></div>
<ol>${I.TAHAP.map((t, i) => `<li class="tahap" id="tahap-${i + 1}"><div class="lebar"><div class="kartu-tahap">
<p class="angka"><b>${e(t.angka)}</b> ${e(t.satuan)}</p><h3>${e(t.judul)}</h3><p>${e(t.teks)}</p></div></div></li>`).join('')}</ol>
<p class="lebar catatan-model">Model 3D ini buatan saya untuk studi kasus perencanaan. Datanya simulasi, bukan proyek nyata.
${luar('https://geosr-lab.github.io/portofolio/karya/rs-batanghari/index.html', 'Baca studi kasusnya')}</p>
</section>`;

const pusat = () => bagian('pusat', 'malam', `${kepala('pusat', 'Semua yang saya buat, dari sini.')}
<div class="pusat">${I.TAUTAN.map((t) => `<article class="${t.utama ? 'besar' : ''}"><h3>${luar(t.url, e(t.nama))}</h3><p>${e(t.teks)}</p>${t.repo ? luar(t.repo, 'Kode sumber', 'sumber') : ''}</article>`).join('')}</div>`);

const kartu = (k) => `<li class="karya" data-jenis="${e(k.jenis.join('|'))}"${k.unggulan ? ' data-unggulan' : ''}><a href="${e(k.url)}">
<div class="sampul">${k.gambar ? `<img src="${BASE}${k.gambar}" alt="" loading="lazy" decoding="async">` : `<span>${e(k.jenis[0])}</span>`}</div>
<h3>${e(k.judul)}</h3><p class="hasil">${e(k.hasil)}</p><p class="acara">${e(k.acara)}</p></a></li>`;

const karya = () => {
  const urut = [...data.karya].sort((a, b) => b.unggulan - a.unggulan);
  return bagian('karya', 'terang', `${kepala('karya', `${data.karya.length} karya, dari praktikum sampai lomba nasional.`, 'Tiap karya punya halaman sendiri berisi masalah, langkah, hasil, dan peran saya.')}
<div class="saring" role="group" aria-label="Saring karya"><button type="button" aria-pressed="true" data-saring="">Semua</button>${data.jenis.filter((j) => data.karya.some((k) => k.jenis.includes(j))).map((j) => `<button type="button" aria-pressed="false" data-saring="${e(j)}">${e(j)}</button>`).join('')}</div>
<p class="jumlah" role="status" aria-live="polite"></p>
<ul class="daftar-karya">${urut.map(kartu).join('')}</ul>
<button type="button" class="lagi" hidden>Tampilkan semua karya</button>`);
};

const cv = () => {
  const p = data.profil;
  const baris = (x) => `<li><p class="waktu">${e(x.waktu)}</p><div><h4>${e(x.judul)}</h4>${x.tempat ? `<p class="tempat">${e(x.tempat)}</p>` : ''}${x.keterangan ? `<p>${e(x.keterangan)}</p>` : ''}</div></li>`;
  return bagian('cv', 'terang alas', `${kepala('cv', 'CV singkat')}
<div class="cv"><div><h3>Prestasi</h3><ul class="riwayat">${p.prestasi.map(baris).join('')}</ul>
<h3>Pengalaman</h3><ul class="riwayat">${[...I.PENGALAMAN_TAMBAHAN, ...p.pengalaman].map(baris).join('')}</ul></div>
<aside><h3>Pendidikan</h3>${p.pendidikan.map((x) => `<p><b>${e(x.judul)}</b><br>${e(x.tempat)}<br>${e(x.waktu)}</p>`).join('')}
<h3>Perangkat lunak</h3><dl>${p.perangkat_lunak.map((x) => `<dt>${e(x.tingkat)}</dt><dd>${e(x.daftar)}</dd>`).join('')}</dl>
<a class="utama" href="https://geosr-lab.github.io/portofolio/cv/index.html">Buka CV untuk dicetak</a></aside></div>`);
};

const skill = () => bagian('skill', 'malam', `${kepala('skill', 'Skill yang membuat AI bekerja dengan cara saya.', 'Skill adalah panduan yang dibaca AI saat tugasnya cocok. Teks di dalam kotak adalah contoh kalimat yang memanggilnya.')}
${I.SKILL.map((g) => `<h3 class="grup">${e(g.grup)}</h3><ul class="skill" style="--kolom:${g.isi.length}">${g.isi.map((s) => `<li><h4>${e(s.nama)}</h4><p>${e(s.fungsi)}</p><code>${e(s.coba)}</code></li>`).join('')}</ul>`).join('')}
<h3 class="grup">Skill dan plugin tambahan</h3><ul class="skill-luar">${I.SKILL_LUAR.map((s) => `<li>${luar(s.url, e(s.nama))} <span>${e(s.oleh)}</span><p>${e(s.fungsi)}</p></li>`).join('')}</ul>`);

const cara = () => bagian('cara', 'terang', `${kepala('cara', 'Cara saya bekerja dengan Claude', 'Folder adalah sumber kebenaran, bukan ingatan AI. Karena itu pekerjaan bisa dilanjutkan dari akun mana pun.')}
<ol class="sesi">${I.SESI.map((s) => `<li><h3>${e(s.judul)}</h3><p>${e(s.teks)}</p></li>`).join('')}</ol>
<div class="panduan">${I.PANDUAN.map((p, i) => `<details${i ? '' : ' open'}><summary>${e(p.judul)}</summary><div>${p.html}</div></details>`).join('')}</div>`);

const adaptasi = () => bagian('adaptasi', 'terang alas', `<div class="dua">${kepala('adaptasi', 'Adaptasi: koreksi yang sama tidak perlu diulang.', 'Plugin buatan saya. AI mencatat koreksi, menilainya, dan memakainya lagi di sesi berikutnya. Yang gagal dibuang.')}
<div><p>Pasang di Claude Code:</p><div class="perintah"><pre><code>/plugin marketplace add defsayurinda/adaptasi
/plugin install adaptasi@adaptasi</code></pre><button type="button" class="salin">Salin</button></div>
${luar('https://github.com/defsayurinda/adaptasi', 'Baca dokumentasi Adaptasi')}</div></div>
<ol class="putaran">${I.ADAPTASI.map((s) => `<li><h3>${e(s.judul)}</h3><p>${e(s.teks)}</p></li>`).join('')}</ol>`);

const repo = (r) => (r.startsWith('http') ? r : `https://github.com/${r}`);
const alat = () => bagian('alat', 'terang', `${kepala('alat', 'Alat open source yang saya pakai')}
<div class="alat">${I.ALAT.map((g) => `<div><h3>${e(g.grup)}</h3><ul>${g.isi.map(([n, r, l, u]) => `<li>${luar(repo(r), e(n))}<span class="lisensi">${l ? e(l) : 'lihat repo'}</span><p>${e(u)}</p></li>`).join('')}</ul></div>`).join('')}</div>`);

const pulihkan = () => bagian('pulihkan', 'malam', `${kepala('pulihkan', 'Laptop baru, cara kerja yang sama.', 'Satu perintah memasang aplikasi, menarik semua repo, lalu mengembalikan skill dan aturan Claude.')}
<div class="perintah besar"><pre><code>${e(I.PERINTAH)}</code></pre><button type="button" class="salin">Salin</button></div>
<p class="kecil-teks">${luar(`${I.REPO}/blob/main/app/public/pulihkan.ps1`, 'Baca isi skripnya')} sebelum menjalankan.</p>
<div class="tab"><div role="tablist" aria-label="Situasi">${I.PULIHKAN.map((p, i) => `<button type="button" role="tab" id="t-${p.id}" aria-controls="p-${p.id}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${e(p.tab)}</button>`).join('')}</div>
${I.PULIHKAN.map((p) => `<div role="tabpanel" id="p-${p.id}" aria-labelledby="t-${p.id}"><h3>${e(p.tab)}</h3><ol>${p.langkah.map((l) => `<li>${e(l)}</li>`).join('')}</ol></div>`).join('')}</div>
<div class="ikut"><div><h3>Ikut terpasang</h3><ul>${I.IKUT.map((x) => `<li>${e(x)}</li>`).join('')}</ul></div>
<div><h3>Harus disiapkan sendiri</h3><ul>${I.TIDAK_IKUT.map((x) => `<li>${e(x)}</li>`).join('')}</ul></div></div>`);

const tanya = () => bagian('tanya', 'malam', `<div class="dua">${kepala('tanya', 'Tanya jawab')}<div class="panduan">${I.TANYA.map((x) => `<details><summary>${e(x.t)}</summary><div><p>${e(x.j)}</p></div></details>`).join('')}</div></div>`);

const kaki = () => `<footer class="kaki"><div class="lebar"><p><b>Defsa Yurinda</b><br>${e(data.profil.peran)}</p>
<ul>${NAV.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul>
<p>Kontak lewat ${luar('https://github.com/defsayurinda', 'GitHub')}. ${luar(I.REPO, 'Kode halaman ini')}.<br>Huruf Plus Jakarta Sans (OFL 1.1), adegan 3D dengan Three.js (MIT).</p></div></footer>
<button type="button" id="jeda" class="jeda" aria-pressed="false" hidden>Jeda animasi</button>`;

export const halaman = () => [nav(), '<main id="isi">', awal(), cerita(), pusat(), karya(), cv(), skill(), cara(), adaptasi(), alat(), pulihkan(), tanya(), '</main>', kaki()].join('\n');
