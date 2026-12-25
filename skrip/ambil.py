"""Ambil isi dari proyek sebelah: karya + CV dari situs portofolio, mesin dan model 3D dari BIM Studio.

  python skrip/ambil.py      (jalankan dari mana saja; folder `situs` dan `11 BIM Studio` harus bersebelahan)

Hasil: app/isi/karya.json, app/public/karya/*.webp, app/public/studio/, app/src/studio.ts, app/src/alat.ts. Jangan ubah hasilnya dengan tangan:
ubah di `situs/konten/karya.json`, atau di BIM Studio, lalu jalankan lagi.
"""
import json
import shutil
from pathlib import Path

from PIL import Image

AKAR = Path(__file__).resolve().parents[1]
SITUS = AKAR.parent / "situs"
BIM = AKAR.parent / "11 BIM Studio"
WEB = "https://geosr-lab.github.io/portofolio"


def karya():
    d = json.loads((SITUS / "konten/karya.json").read_text(encoding="utf-8"))
    p, keluar, dipakai = d["profil"], [], set()
    for k in d["karya"]:
        if k["status"] != "publik":
            continue
        gambar = None
        if k.get("sampul"):
            gambar = f"karya/{k['id']}.webp"
            dipakai.add(f"{k['id']}.webp")
            with Image.open(SITUS / "docs/berkas" / k["id"] / k["sampul"]) as im:
                im = im.convert("RGB")
                im.thumbnail((720, 540))
                im.save(AKAR / "app/public" / gambar, "WEBP", quality=78, method=6)
        keluar.append({"id": k["id"], "judul": k["judul"], "acara": k["acara"], "tahun": k["tahun"], "jenis": k["jenis"],
                       "hasil": k.get("hasil_singkat", ""), "unggulan": bool(k.get("unggulan")),
                       "alat": k.get("perangkat_lunak", []), "gambar": gambar, "url": f"{WEB}/karya/{k['id']}/index.html"})
    for f in (AKAR / "app/public/karya").glob("*.webp"):
        if f.name not in dipakai:
            f.unlink()
    profil = {x: p[x] for x in ("nama", "peran", "pendidikan", "prestasi", "pengalaman", "perangkat_lunak")}
    hasil = {"_sumber": "situs/konten/karya.json lewat skrip/ambil.py", "profil": profil, "jenis": d["jenis"], "karya": keluar}
    (AKAR / "app/isi/karya.json").write_text(json.dumps(hasil, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(len(keluar), "karya,", len(dipakai), "sampul")


def rencana():
    """Minggu [muncul, selesai] tiap elemen. Aturannya sama dengan rencana4d() di BIM Studio, app/src/tab-jadwal.ts."""
    baca = lambda n: json.loads((BIM / "data" / n).read_text(encoding="utf-8"))
    ox, oy, oz = baca("model.json")["koordinat"]["offset_ifc_m"]
    tugas = baca("jadwal.json")["tugas"]
    total = max(t["selesai_minggu"] for t in tugas)
    cocok = lambda f, e: all(not f.get(k) or e[k] in f[k] for k in ("kategori", "kelompok", "lantai"))
    skor = lambda f: (2 if f.get("kelompok") else 0) + (1 if f.get("lantai") else 0) + (0.5 if f.get("kategori") else 0)
    per, plan = {}, {}
    for e in baca("elemen.json")["elemen"]:
        if e["mesh"] == "pohon":
            continue
        kode, terbaik = None, -1
        for t in tugas:
            for f in t["tautan_4d"]:
                if cocok(f, e) and skor(f) > terbaik:
                    terbaik, kode = skor(f), t["kode"]
        if not kode and e["kategori"] == "struktur" and (e["lantai"] == "B1" or e["kelompok"] == "Pelat lantai"):
            kode = "GAL"
        if not kode:
            plan[e["id"]] = [total - 4, total - 3]
            continue
        k = e["kotak_m"]
        per.setdefault(kode, []).append(((k[0] + k[3]) / 2 - ox, (k[2] + k[5]) / 2 - oz, e["level"], e["id"]))
    for t in tugas:
        isi = per.get(t["kode"], [])
        isi.sort(key=(lambda x: (x[0], x[1])) if t["kode"] == "GAL" else (lambda x: (x[2], round(x[1]), x[0])))
        dur = t["durasi_minggu"]
        aktif = min(dur, max(2, dur * 0.25))
        for i, x in enumerate(isi):
            a = t["mulai_minggu"] + (i / (len(isi) - 1) if len(isi) > 1 else 0) * (dur - aktif)
            plan[x[3]] = [round(a, 2), round(a + aktif, 2)]
    return {"tugas": {t["kode"]: [t["mulai_minggu"], t["selesai_minggu"]] for t in tugas}, "elemen": plan}


def studio():
    """Mesin 3D, alat lapangan, dan asetnya: satu sumber di BIM Studio, di sini hanya salinan."""
    for n in ("studio.ts", "alat.ts"):
        isi = (BIM / "app/src" / n).read_text(encoding="utf-8")
        (AKAR / "app/src" / n).write_text(f"// SALINAN dari bim-studio app/src/{n} (skrip/ambil.py). Ubah di sana, bukan di sini.\n" + isi, encoding="utf-8", newline="\n")
    tujuan = AKAR / "app/public/studio"
    shutil.rmtree(tujuan, ignore_errors=True)
    shutil.copytree(BIM / "data/studio", tujuan)
    for n in ("model.glb", "model.json"):
        shutil.copy2(BIM / "data" / n, tujuan / n)
    r = rencana()
    (tujuan / "rencana.json").write_text(json.dumps(r, separators=(",", ":")), encoding="utf-8")
    print("studio", round(sum(f.stat().st_size for f in tujuan.iterdir()) / 1e6, 2), "MB,", len(r["elemen"]), "elemen terjadwal")


if __name__ == "__main__":
    karya()
    studio()
