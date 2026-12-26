// Semua teks halaman ada di sini. Karya, CV, dan sampul datang dari karya.json (hasil skrip/ambil.py).

export const SITUS = 'https://defsayurinda.github.io/defsa-pusat/';
export const REPO = 'https://github.com/defsayurinda/defsa-pusat';

// Enam tahap studi kasus rumah sakit; angka dari situs/konten/karya.json (rs-batanghari)
export const TAHAP = [
  { judul: 'Data tanah', teks: 'Tujuh kesalahan data penyedia ditemukan sebelum datanya dipakai menghitung.', angka: '7', satuan: 'kesalahan data' },
  { judul: 'Pondasi', teks: 'Tiang bor diameter 800 mm menembus lempung lunak sampai kedalaman sekitar 38 m.', angka: '321', satuan: 'tiang bor' },
  { judul: 'Struktur', teks: 'Rangka enam lantai dimodelkan 3D di OpenSees untuk beban gempa kategori risiko IV.', angka: '6', satuan: 'lantai' },
  { judul: 'Model BIM', teks: 'Arsitektur, struktur, dan MEP digabung dalam satu model IFC, lalu dijadikan gambar kerja.', angka: '64', satuan: 'lembar gambar' },
  { judul: 'Biaya', teks: 'Volume RAB dihitung otomatis dari model, bukan diukur ulang dari gambar.', angka: 'Rp 286,22', satuan: 'miliar' },
  { judul: 'Jadwal', teks: 'Jalur kritis, Gantt, dan kurva S disusun dengan bobot dari RAB.', angka: '98', satuan: 'minggu' },
];

export const TAUTAN = [
  { nama: 'Portofolio', url: 'https://geosr-lab.github.io/portofolio/', teks: 'Semua karya dengan masalah, langkah, hasil, dan berkas unduhan.', repo: 'https://github.com/geosr-lab/portofolio', utama: true },
  { nama: 'BIM Studio', url: 'https://defsayurinda.github.io/bim-studio/', teks: 'Rumah sakit yang sama, bisa diputar, diukur, dan dimasuki: struktur, arsitektur, MEP, jadwal, biaya, dan gambar.', repo: 'https://github.com/defsayurinda/bim-studio', utama: true },
  { nama: 'GeoSR', url: 'https://geosr-lab.github.io/', teks: 'Pengolah data praktikum Mekanika Tanah, kalkulator geoteknik, dan latihan soal.', repo: 'https://github.com/geosr-lab/geosr-lab.github.io', utama: true },
  { nama: 'GeoFEM 3D', url: 'https://geosr-lab.github.io/geofem3d/', teks: 'Aplikasi elemen hingga 3D untuk geoteknik, di Windows dan di browser.', repo: 'https://github.com/geosr-lab/geofem3d' },
  { nama: 'Berkas studi kasus RS', url: 'https://github.com/defsayurinda/studi-kasus-rs-batanghari-publik', teks: 'DWG, Excel, IFC, dan RKS yang boleh diunduh. Data simulasi.' },
  { nama: 'Profil GitHub', url: 'https://github.com/defsayurinda', teks: 'Semua repositori publik saya.' },
];

// Kemampuan di halaman utama; tiap butir menunjuk karya yang membuktikannya (id di karya.json atau alamat penuh)
export const KEMAMPUAN = [
  { judul: 'Geoteknik dan pondasi', teks: 'Kelompok tiang, tiang bor, lereng bertulang, dan penurunan. Hasil model dibandingkan dengan hitungan tangan.', alat: 'PLAXIS 3D, AllPile, SSAP2010, Excel', bukti: [['igc-2026', 'Juara 2 IGC 2026'], ['lomba-lereng-2026', 'Lereng geogrid 10 m']] },
  { judul: 'Struktur dan gempa', teks: 'Pelat, balok, kolom, dan dinding geser menurut SNI, dengan respons spektrum gempa.', alat: 'OpenSees, ETABS, SAP2000, spColumn', bukti: [['rs-batanghari', 'Rumah sakit 6 lantai'], ['etabs-asrama', 'Gedung asrama']] },
  { judul: 'BIM dan gambar kerja', teks: 'Model gabungan arsitektur, struktur, dan MEP sampai menjadi lembar DED.', alat: 'Revit, AutoCAD, BIMCraft, IfcOpenShell', bukti: [['https://defsayurinda.github.io/bim-studio/', 'BIM Studio'], ['msb2-gedung-4-lantai', '62 lembar gedung 4 lantai']] },
  { judul: 'RAB dan jadwal', teks: 'Volume dari model atau gambar, harga satuan, kurva S, dan jalur kritis.', alat: 'Excel, ProjectLibre', bukti: [['rs-batanghari', 'RAB dan jadwal rumah sakit'], ['rab-rumah-2-lantai', 'Rumah 2 lantai']] },
  { judul: 'Lapangan dan laboratorium', teks: 'Quality control tiang bor, pile cap, dan pembesian. Asisten praktikum mekanika tanah.', alat: 'SPT, sondir, CBR, konsolidasi', bukti: [['kerja-praktik', 'Kerja praktik QC'], ['praktikum-mektan', '15 pengujian tanah']] },
  { judul: 'Aplikasi untuk teknik', teks: 'Kalkulator dan analisis elemen hingga yang bisa dipakai langsung di browser.', alat: 'Python, JavaScript, Git', bukti: [['https://geosr-lab.github.io/', 'GeoSR'], ['https://geosr-lab.github.io/geofem3d/', 'GeoFEM 3D']] },
];

export const PENGALAMAN_TAMBAHAN = [
  { judul: 'Verifikator Pendataan Prasarana, Revitalisasi SMP', waktu: 'untuk program 2027', keterangan: 'Memeriksa dan melaporkan data prasarana sekolah. Keputusan tetap di pihak berwenang.' },
  { judul: 'Fasilitator Revitalisasi SMP', waktu: '2026', keterangan: 'Mendampingi sekolah di lapangan: memantau kemajuan, memverifikasi laporan, berkoordinasi, dan memberi rekomendasi.' },
];

export const SKILL = [
  { grup: 'Cara kerja', isi: [
    { nama: 'lanjut', fungsi: 'Membuka, melanjutkan, dan menutup sesi. Posisi kerja dibaca dari berkas, jadi pindah akun tidak menghilangkan konteks.', coba: 'lanjut' },
    { nama: 'alur-kerja-proyek', fungsi: 'Aturan inti semua proyek: kapan AI berhenti dan bertanya, sumber angka, cek silang, privasi, dan git.', coba: 'kerjakan tahap berikutnya' },
    { nama: 'mulai-proyek', fungsi: 'Menyiapkan folder proyek baru dari templat: aturan, progres, log kerja, keputusan, dan verifikasi.', coba: '/mulai-proyek' },
    { nama: 'rancang-serahkan', fungsi: 'Claude merancang dan memeriksa, AI lain mengerjakan bagian yang panjang supaya jatah hemat.', coba: 'serahkan ke gemini' },
  ] },
  { grup: 'Teknik sipil', isi: [
    { nama: 'defsa-yurinda-skill', fungsi: 'Asisten teknik sipil dengan fokus geoteknik: notasi, rumus, integritas data, dan naskah akademik.', coba: 'hitung daya dukung tiang ini' },
    { nama: 'tiang-lateral-model-skala', fungsi: 'Teori dan prosedur uji model kecil kelompok tiang dengan beban lateral di pasir.', coba: 'skalakan ke prototipe' },
    { nama: 'plaxis-3d-lateral', fungsi: 'Menyusun, menjalankan, dan membaca model PLAXIS 3D untuk tiang dengan beban lateral.', coba: 'verifikasi dengan PLAXIS 3D' },
    { nama: 'run-allpile', fungsi: 'Menjalankan dan mencatat run AllPile, termasuk mengenali run yang gagal.', coba: 'jalankan AllPile' },
  ] },
  { grup: 'Dokumen dan aplikasi', isi: [
    { nama: 'dokumen-unja', fungsi: 'Word, Excel, dan PowerPoint sesuai format Universitas Jambi, dengan pemeriksa format otomatis.', coba: 'rapikan format laporan' },
    { nama: 'audit-berkas', fungsi: 'Memeriksa angka, rujukan, dan identitas sebelum berkas dikirim atau dikumpulkan.', coba: 'cek sebelum kirim' },
    { nama: 'kendali-aplikasi', fungsi: 'Mengendalikan CAD, BIM, Blender, dan QGIS lewat kode dengan jendela yang tetap terlihat.', coba: 'buat denah pondasi di CAD' },
  ] },
];

export const SKILL_LUAR = [
  { nama: 'adaptasi', oleh: 'buatan sendiri', url: 'https://github.com/defsayurinda/adaptasi', fungsi: 'Menyaring koreksi menjadi pelajaran berskor.' },
  { nama: 'graphify', oleh: 'Graphify-Labs', url: 'https://github.com/Graphify-Labs/graphify', fungsi: 'Mengubah folder kerja menjadi peta pengetahuan yang bisa ditanya.' },
  { nama: 'bang-motion', oleh: 'bangtutorial', url: 'https://github.com/bangtutorial/bang-motion', fungsi: 'Animasi judul dan video pendek di browser.' },
  { nama: 'ui-ux-pro-max', oleh: 'nextlevelbuilder', url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill', fungsi: 'Aturan warna, huruf, dan daftar periksa antarmuka. Dipakai untuk menyelaraskan semua web saya.' },
  { nama: 'frontend-design', oleh: 'Anthropic', url: 'https://github.com/anthropics/skills', fungsi: 'Panduan desain antarmuka.' },
  { nama: 'prompt-master', oleh: 'nidhinjs', url: 'https://github.com/nidhinjs/prompt-master', fungsi: 'Menulis perintah untuk alat AI lain.' },
  { nama: 'ponytail', oleh: 'DietrichGebert', url: 'https://github.com/DietrichGebert/ponytail', fungsi: 'Menjaga kode tetap kecil. Terpasang, sekarang dimatikan.' },
];

// Skill resmi Anthropic yang ikut di aplikasi Claude dan sering dipakai
export const SKILL_BAWAAN = [
  ['docx, xlsx, pptx, pdf', 'Membuat dan mengubah berkas Office dan PDF'],
  ['deep-research', 'Riset banyak sumber sampai jadi laporan'],
  ['dataviz', 'Grafik yang terbaca dan konsisten'],
  ['code-review, simplify', 'Memeriksa dan merapikan kode sebelum digabung'],
  ['skill-creator', 'Membuat dan menguji skill baru'],
  ['loop, schedule', 'Tugas berulang dan terjadwal'],
];

// Contoh nyata: dari kalimat biasa sampai hasil
export const RESEP = [
  { tugas: 'Melanjutkan pekerjaan kemarin', ketik: 'lanjut', terjadi: 'AI membaca progres dan langsung mengerjakan langkah berikutnya.', pakai: 'lanjut' },
  { tugas: 'Menghitung pondasi', ketik: 'Hitung daya dukung tiang bor 800 mm dari data SPT ini, cek dengan dua metode', terjadi: 'Hitungan dengan sumber rumus, tabel pembanding, dan Excel berumus hidup.', pakai: 'defsa-yurinda-skill, dokumen-unja' },
  { tugas: 'Menggambar DED', ketik: 'Buat denah pondasi di CAD dari tabel ini', terjadi: 'Jendela CAD terbuka, gambar berkop dibuat, lalu teks bertumpuk diperiksa.', pakai: 'kendali-aplikasi + MCP CADCraft' },
  { tugas: 'Membuat model BIM', ketik: 'Bangun struktur lantai 1 sampai 6 dan ekspor IFC', terjadi: 'Model 3D dibangun dari data, volumenya dibandingkan dengan RAB.', pakai: 'kendali-aplikasi + MCP BIMCraft' },
  { tugas: 'Merapikan laporan', ketik: 'Rapikan laporan ini sesuai format UNJA, lalu cek sebelum kirim', terjadi: 'Margin, judul, tabel, dan rujukan dibetulkan. Temuannya didaftar.', pakai: 'dokumen-unja, audit-berkas' },
  { tugas: 'Membuat situs atau video', ketik: 'Buat halaman untuk karya ini, cek di HP dan laptop', terjadi: 'Halaman dibuat, dibuka di browser sungguhan, dan difoto sebagai bukti.', pakai: 'ui-ux-pro-max, bang-motion' },
];

export const MCP_ALUR = [
  { judul: 'Saya meminta', teks: 'Kalimat biasa, misalnya "buat denah pondasi di CAD".' },
  { judul: 'Claude memilih alat', teks: 'Tiap server MCP punya daftar alat. Claude memilih yang cocok dan mengisi datanya.' },
  { judul: 'Server MCP menerjemahkan', teks: 'Program kecil di laptop mengubah permintaan itu menjadi perintah aplikasi.' },
  { judul: 'Aplikasi bekerja', teks: 'CAD, BIM, atau Blender menggambar di jendela yang terlihat. Hasilnya dikirim balik untuk diperiksa.' },
];

export const MCP = [
  { nama: 'BIMCraft', jenis: 'Di laptop', fungsi: 'Membangun dan memeriksa model BIM, menyimpan IFC.', coba: 'tambah kolom K1 di as A sampai H' },
  { nama: 'CADCraft', jenis: 'Di laptop', fungsi: 'Menggambar DWG di jendela yang terbuka: garis, ukuran, arsir, dan kop.', coba: 'gambar detail pile cap PC-4' },
  { nama: 'Blender', jenis: 'Di laptop', fungsi: 'Menyusun adegan, bahan, kamera, dan render.', coba: 'render gedung ini saat senja' },
  { nama: 'Google Drive', jenis: 'Konektor akun', fungsi: 'Mencari dan membaca berkas di Drive.', coba: 'cari berkas RAB terbaru di Drive' },
  { nama: 'Canva', jenis: 'Konektor akun', fungsi: 'Membuat dan menyunting desain.', coba: 'buat poster dari ringkasan ini' },
  { nama: 'Browser', jenis: 'Bawaan aplikasi', fungsi: 'Membuka situs, mengisi formulir uji, dan memotret hasilnya.', coba: 'cek situs saya di ukuran HP' },
  { nama: 'Kendali layar', jenis: 'Bawaan aplikasi', fungsi: 'Mengeklik aplikasi yang belum punya MCP, setelah saya izinkan.', coba: 'buka QGIS dan ekspor petanya' },
];

export const MCP_PASANG = [
  'Letakkan berkas .mcp.json di folder proyek. Isinya nama server dan perintah untuk menjalankannya.',
  'Buka folder itu di Claude, setujui servernya sekali.',
  'Buka aplikasinya lebih dulu bila servernya menyambung ke jendela.',
  'Ketik /mcp di terminal Claude untuk melihat status atau menyambung ulang.',
];
export const MCP_CONTOH = `{
  "mcpServers": {
    "blender": {
      "command": "uvx",
      "args": ["mcp-for-blender"]
    }
  }
}`;

export const SESI = [
  { judul: 'Buka', teks: 'Ketik "lanjut". AI membaca posisi terakhir dari berkas progres, bukan dari ingatannya.' },
  { judul: 'Rencanakan', teks: 'Model terkuat menyusun rencana. Keputusan yang milik saya dikumpulkan jadi satu pertanyaan.' },
  { judul: 'Kerjakan', teks: 'Satu cabang git per tugas, satu commit per langkah selesai.' },
  { judul: 'Periksa', teks: 'Angka penting dihitung dengan dua cara. Yang gagal tetap dicatat.' },
  { judul: 'Catat', teks: 'Progres ditimpa, log ditambah, keputusan diberi nomor dan tanggal.' },
  { judul: 'Serahkan', teks: 'Jatah hampir habis? Posisi ditulis ke berkas, lalu akun lain melanjutkan.' },
];

export const PANDUAN = [
  { judul: 'Dua mode kerja', html: `<div class="gulir"><table><thead><tr><th></th><th>Belajar</th><th>Delegasi</th></tr></thead><tbody>
<tr><th>Hitungan inti</th><td>Saya mencoba dulu, AI memberi petunjuk bertingkat</td><td>AI menghitung dan memberi label "atas delegasi"</td></tr>
<tr><th>Keputusan teknis</th><td>Saya</td><td>AI, dengan alasan dan pilihan cadangan</td></tr>
<tr><th>Rencana tahap</th><td>Menunggu persetujuan</td><td>Diusulkan sekali, lalu jalan</td></tr></tbody></table></div>` },
  { judul: 'Memilih model', html: `<div class="gulir"><table><thead><tr><th>Pekerjaan</th><th>Model</th><th>Effort</th></tr></thead><tbody>
<tr><td>Metode baru, keputusan besar, review akhir</td><td>Opus</td><td>high</td></tr>
<tr><td>Hitungan desain rutin, skrip dan Excel</td><td>Opus</td><td>medium</td></tr>
<tr><td>Skrip murni, format dokumen, gambar rutin</td><td>Sonnet</td><td>medium</td></tr>
<tr><td>Rapikan berkas, commit, baca status</td><td>Haiku</td><td>low</td></tr></tbody></table></div>` },
  { judul: 'Aturan yang tidak boleh dilanggar', html: `<ul><li>Tidak mengarang angka, pasal, sumber, atau hasil uji. Yang belum ada diberi penanda.</li>
<li>Setiap angka punya sumber: SNI dan pasal, buku dan halaman, atau data uji.</li>
<li>Data diberi label: uji sendiri, literatur, asumsi, atau simulasi.</li>
<li>Data pribadi, nama orang lain, dan data proyek nyata tidak diterbitkan.</li>
<li>Hasil AI berstatus draf sampai saya menyetujuinya.</li></ul>` },
  { judul: 'Kapan AI harus bertanya', html: `<ul><li>Sebelum menghapus, mengirim pesan, membayar, atau mengubah berkas orang lain.</li>
<li>Saat keputusannya memang milik saya. Pertanyaannya dikumpulkan jadi satu, dengan rekomendasi.</li>
<li>Untuk hal kecil, AI memutuskan sendiri dan memberi tahu dalam satu baris.</li></ul>` },
  { judul: 'Menghemat jatah', html: `<ul><li>Satu sesi per tahap, supaya konteksnya kecil.</li><li>Cari dulu, baru baca bagian yang perlu.</li>
<li>Uji hanya berkas yang disentuh. Seluruh uji sekali di akhir.</li><li>Hasil hitungan berat disimpan, tidak diulang.</li>
<li>Jatah 5 jam menyentuh 96%: berhenti di titik aman dan pindah akun.</li></ul>` },
  { judul: 'Gaya jawaban', html: `<ul><li>Jawaban di kalimat pertama, alasan sesudahnya.</li><li>Tabel untuk angka, langkah bernomor untuk prosedur.</li>
<li>Klaim "selesai" disertai bukti: hasil uji, angka cek, atau tangkapan layar.</li></ul>` },
];

export const ADAPTASI = [
  { judul: 'Tangkap', teks: 'Koreksi dan pujian dicatat otomatis setiap AI selesai menjawab.' },
  { judul: 'Saring', teks: 'Catatan disaring menjadi pelajaran, yang kembar digabung.' },
  { judul: 'Ingat', teks: 'Sesi baru dibuka dengan pelajaran terbaik untuk folder itu.' },
  { judul: 'Nilai', teks: 'Skor naik bila terbukti, turun bila gagal.' },
  { judul: 'Tetapkan', teks: 'Yang terus terbukti menjadi aturan tetap, setelah saya setujui.' },
];

// Lisensi diperiksa ke GitHub API 25 Des 2026; null = tidak dibaca sebagai SPDX tunggal, lihat repo
export const ALAT = [
  { grup: 'BIM, CAD, dan peta', isi: [
    ['BIMCraft', 'IPedrax/BIMCraft', 'Apache-2.0', 'Model BIM studi kasus'],
    ['IfcOpenShell dan Bonsai', 'IfcOpenShell/IfcOpenShell', 'LGPL-3.0', 'Membaca IFC, menghitung volume'],
    ['Blender', 'https://www.blender.org/', 'GPL', 'Render dan animasi'],
    ['Blender MCP', 'ahujasid/mcp-for-blender', 'GPL-3.0', 'AI mengendalikan Blender'],
    ['FreeCAD', 'FreeCAD/FreeCAD', 'LGPL-2.1', 'Alat bantu studi kasus RS'],
    ['LibreCAD', 'LibreCAD/LibreCAD', null, 'Gambar 2D lomba lereng'],
    ['QGIS', 'qgis/QGIS', 'GPL-2.0', 'Peta'],
  ] },
  { grup: 'Hitungan teknik', isi: [
    ['OpenSees', 'OpenSees/OpenSees', null, 'Analisis struktur dan gempa'],
    ['Gmsh', 'https://gmsh.info/', 'GPL', 'Jaring elemen hingga GeoFEM 3D'],
    ['concreteproperties', 'robbievanleeuwen/concrete-properties', 'MIT', 'Penampang beton bertulang'],
    ['OpenPile', 'TchilDill/openpile', 'GPL-3.0', 'Hitungan tiang'],
    ['Groundhog', 'snakesonabrain/groundhog', 'GPL-3.0', 'Hitungan geoteknik'],
    ['opstool', 'yexiang92/opstool', 'GPL-3.0', 'Pra dan pasca-proses OpenSees'],
    ['SciPy', 'scipy/scipy', 'BSD-3-Clause', 'Komputasi numerik'],
    ['ezdxf', 'mozman/ezdxf', 'MIT', 'Membaca dan menulis DXF'],
  ] },
  { grup: 'Web dan aplikasi', isi: [
    ['Three.js', 'mrdoob/three.js', 'MIT', 'Adegan 3D, termasuk halaman ini'],
    ['Vite', 'vitejs/vite', 'MIT', 'Pembangun situs'],
    ['Pyodide', 'pyodide/pyodide', 'MPL-2.0', 'GeoFEM 3D di browser'],
    ['PyVista', 'pyvista/pyvista', 'MIT', 'Tampilan 3D aplikasi Windows'],
    ['Playwright', 'microsoft/playwright-python', 'Apache-2.0', 'Uji tampilan otomatis'],
    ['pytest', 'pytest-dev/pytest', 'MIT', 'Uji hitungan'],
    ['uv', 'astral-sh/uv', 'Apache-2.0', 'Paket Python'],
  ] },
  { grup: 'Video animasi', isi: [
    ['FFmpeg', 'FFmpeg/FFmpeg', null, 'Potong dan gabung video'],
    ['Remotion', 'remotion-dev/remotion', null, 'Video dari kode. Lisensinya bersyarat'],
    ['faceless-shorts-creator', 'hassancs91/claude-faceless-shorts-creator', 'MIT', 'Dasar studio video'],
    ['video-director', 'SallyRS/video-director', 'MIT', 'Referensi alur video'],
    ['agent-video-toolkit', 'digitalsamba/agent-video-toolkit', 'MIT', 'Referensi alur video'],
    ['claude-animated-shorts', 'mromidev/claude-animated-shorts', 'MIT', 'Referensi animasi'],
    ['rea-video', 'JuneYaooo/rea-video', 'Apache-2.0', 'Referensi analisis video'],
  ] },
];

export const PERINTAH = 'irm https://defsayurinda.github.io/defsa-pusat/pulihkan.ps1 | iex';

export const PULIHKAN = [
  { id: 'laptop', tab: 'Laptop baru', langkah: [
    'Buka PowerShell di Windows, lalu jalankan perintah di atas.',
    'Masuk ke GitHub saat jendela login muncul. Isi yang privat baru terunduh setelah ini.',
    'Tunggu sampai selesai: aplikasi, repo, skill, aturan, dan memori proyek dipasang berurutan.',
    'Masuk ke aplikasi Claude, buka folder proyek, ketik "lanjut".',
  ] },
  { id: 'akun', tab: 'Akun Claude baru', langkah: [
    'Di laptop yang sama, cukup masuk dengan akun baru. Setup tersimpan di Windows, bukan di akun Claude.',
    'Sambungkan ulang konektor seperti Google Drive dan Canva di pengaturan Claude.',
    'Buka folder proyek, ketik "lanjut". Posisi kerja dibaca dari berkas.',
  ] },
  { id: 'web', tab: 'Claude di web dan HP', langkah: [
    'Di laptop, buka folder defsa-claude-setup lalu jalankan: python paket_claude_ai.py',
    'Unggah berkas zip skill satu per satu di pengaturan Skills claude.ai.',
    'Tempel teks profil ke instruksi Project. Aplikasi HP dengan akun yang sama ikut terisi.',
  ] },
];

export const IKUT = [
  'Aplikasi: Git, Python, Node, FFmpeg, Claude, Blender, QGIS, dan alat CAD',
  'Skill, plugin, hook, dan aturan global Claude',
  'Profil AI, gaya jawaban, dan data pelajaran Adaptasi',
  'Memori tiap proyek dan tugas terjadwal',
  'Repo kerja: portofolio, studi kasus, BIM Studio, GeoFEM 3D, dan GeoSR',
];
export const TIDAK_IKUT = [
  'Login, kata sandi, dan kunci API. Masuk ulang sendiri',
  'Folder kuliah, kerja praktik, dan lomba yang hanya ada di laptop',
  'Aplikasi berlisensi: PLAXIS, AllPile, dan Microsoft Office',
];

export const TANYA = [
  { t: 'Siapa yang bisa menjalankan pemulihan?', j: 'Hanya pemilik akun GitHub ini. Halaman dan skripnya terbuka, tetapi repo setup, profil, dan plugin bersifat privat. Orang lain akan berhenti di langkah login.' },
  { t: 'Bagaimana bila akun Claude hilang?', j: 'Tidak ada yang hilang. Aturan, skill, dan catatan kerja ada di GitHub dan di laptop. Akun baru tinggal membukanya.' },
  { t: 'Bagaimana bila akun GitHub yang hilang?', j: 'Itu risiko terbesarnya, karena semua isi privat ada di sana. Karena itu verifikasi dua langkah harus aktif dan kode pemulihannya disimpan di luar laptop.' },
  { t: 'Apakah karya di sini dikerjakan AI?', j: 'Sebagian. Hitungan, kode, dan gambar banyak dikerjakan dengan bantuan AI, lalu diperiksa silang. Peran saya ditulis di tiap halaman karya.' },
  { t: 'Bolehkah skillnya dipakai orang lain?', j: 'Adaptasi boleh, lisensinya MIT. Skill lain di sini ditampilkan sebagai ringkasan, isinya privat.' },
];
