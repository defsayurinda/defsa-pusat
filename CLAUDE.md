# Pusat (satu tautan)

Plugin: defsa. Mode: Delegasi. Repo: `defsayurinda/defsa-pusat` (PUBLIK), Pages: https://defsayurinda.github.io/defsa-pusat/

- Dua halaman: Vite + Three.js. HTML disusun saat build oleh `app/src/halaman.js` dari `app/isi/isi.js` dan
  `app/isi/karya.json`. Karya, mesin 3D (`studio.ts`, `alat.ts`), dan model
  diambil dengan `python skrip/ambil.py` (butuh `../situs` dan `../11 BIM Studio`); salinannya jangan diedit.
- Menu bersama semua web: `keluarga/menu-defsa.js`, sebarkan dengan `python keluarga/sebar.py` (`--cek` untuk memeriksa).
- Keputusan Defsa 25 Des 2026: halaman utama = portofolio untuk perekrut dan konsultan, tanpa sebutan AI (dijaga uji).
  Skill, cara memakai AI, MCP, Adaptasi, dan pemulihan hanya di `ruang-kerja/` (noindex, tautan kecil di kaki halaman).
- Uji: `cd app; npm test; npx.cmd vite build`. Tampilan dicek di 1280 dan 375 px.
- Keputusan Defsa 25 Des 2026: isi skill hanya ringkasan; pekerjaan revitalisasi hanya peran, tanpa nama sekolah, orang,
  foto, atau anggaran; akun konten video tidak disebut namanya.
- `app/public/pulihkan.ps1` hanya pintu masuk. Logika pemulihan ada di repo privat setup; jangan disalin ke sini.
- Skill, alat, atau repo baru: perbarui `isi.js`, dan `repos.json` di repo setup.
