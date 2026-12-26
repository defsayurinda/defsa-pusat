# Defsa Yurinda: portofolio teknik sipil

**Buka halamannya: https://defsayurinda.github.io/defsa-pusat/**

[![Rumah sakit 6 lantai dari studi kasus, dari model BIM](app/public/poster.webp)](https://defsayurinda.github.io/defsa-pusat/)

Karya, kemampuan, dan CV dalam satu halaman, dengan studi kasus rumah sakit yang dibangun dalam 3D saat halaman digulir.

## Tautan

| | |
|---|---|
| [Portofolio](https://geosr-lab.github.io/portofolio/) | Semua karya dan [CV](https://geosr-lab.github.io/portofolio/cv/index.html) |
| [BIM Studio](https://defsayurinda.github.io/bim-studio/) | Rumah sakit 6 lantai yang bisa diputar dan diklik (data simulasi) |
| [GeoSR](https://geosr-lab.github.io/) | Alat praktikum Mekanika Tanah dan kalkulator geoteknik |
| [GeoFEM 3D](https://geosr-lab.github.io/geofem3d/) | Aplikasi elemen hingga 3D |

## Mengubah isi

| Yang diubah | Tempat |
|---|---|
| Teks halaman, skill, alat, langkah pemulihan | `app/isi/isi.js` |
| Karya dan CV | `konten/karya.json` di repo portofolio, lalu `python skrip/ambil.py` |
| Susunan halaman, gaya, adegan 3D | `app/src/halaman.js`, `gaya.css`, `adegan.js` |

```
cd app
npm ci
npm test
npm run build
```

Terbit otomatis ke GitHub Pages setelah masuk `main`. Huruf Plus Jakarta Sans (OFL 1.1), Three.js (MIT).

## Ruang kerja

Catatan cara kerja dan pemulihan setup ada di [halaman terpisah](https://defsayurinda.github.io/defsa-pusat/ruang-kerja/).

Buka PowerShell, lalu jalankan:

```powershell
irm https://defsayurinda.github.io/defsa-pusat/pulihkan.ps1 | iex
```

[Skripnya](app/public/pulihkan.ps1) memasang Git, meminta login GitHub, mengambil repo setup yang privat, lalu memasang
aplikasi, repo, skill, dan aturan Claude. Hanya akun GitHub saya yang bisa melewati langkah login.

| Situasi | Yang dilakukan |
|---|---|
| Laptop baru | Jalankan perintah di atas |
| Akun Claude baru, laptop sama | Masuk dengan akun baru, sambungkan ulang konektor, buka folder proyek, ketik `lanjut` |
| Claude di web dan HP | Unggah zip skill dari `paket_claude_ai.py` di repo setup |

Yang tidak ikut: login dan kunci API, folder kerja yang hanya ada di laptop, dan aplikasi berlisensi.

## Lisensi

Kode memakai [MIT](LICENSE). Teks, gambar, dan model: hak cipta Defsa Yurinda; boleh dirujuk dengan menyebut sumber.
