"""Ambil isi dari proyek sebelah: karya + CV dari situs portofolio, model 3D dari BIM Studio.

  python skrip/ambil.py      (jalankan dari mana saja; folder `situs` dan `11 BIM Studio` harus bersebelahan)

Hasil: app/isi/karya.json, app/public/karya/*.webp, app/public/model/rs.glb. Jangan ubah hasilnya dengan tangan:
ubah di `situs/konten/karya.json`, lalu jalankan lagi.
"""
import json
import struct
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


# tipe elemen di model -> nama bahan di app/src/adegan.js; yang tidak ada di sini memakai warna kategorinya
BAHAN = [("FS-Kaca", "kaca"), ("FS-PanelPutih", "putih"), ("FS-PanelAbuTua", "tua"), ("FS-PanelAbu", "abu"),
         ("RSTB Pohon", "daun"), ("RSTB Mobil:Merah", "merah"), ("RSTB Mobil:Hitam", "tua"), ("RSTB Mobil:Hijau", "hijau"),
         ("RSTB Mobil", "putih"), ("RSTB Motor", "tua"), ("RSTB Lampu", "abu"), ("RSTB Huruf", "biru"), ("RSTB Logo", "merah"),
         ("TP-Aspal", "aspal"), ("TP-Beton", "abu"), ("TP-Paving", "paving"), ("TP-Marka", "putih"), ("TP-Atap", "abu"),
         ("TP-Kanopi", "putih"), ("TP-Overstek", "putih"), ("PG-", "putih"), ("BT-", "abu")]


def model():
    """Urutkan segitiga per bahan (dari tipe elemen), lalu buang daftar ID elemen supaya unduhan lebih kecil."""
    b = (BIM / "data/model.glb").read_bytes()
    tipe = {x["id"]: x.get("tipe") or "" for x in json.loads((BIM / "data/elemen.json").read_text(encoding="utf-8"))["elemen"]}
    n = struct.unpack("<I", b[12:16])[0]
    j, kepala, biner = json.loads(b[20:20 + n]), b[20 + n:28 + n], bytearray(b[28 + n:])
    for x in j["nodes"]:
        prim = j["meshes"][x["mesh"]]["primitives"]
        assert len(prim) == 1, "model berubah: lebih dari satu primitif per mesh"
        a = j["accessors"][prim[0]["indices"]]
        v = j["bufferViews"][a["bufferView"]]
        lebar = {5123: 2, 5125: 4}[a["componentType"]] * 3  # byte per segitiga
        awal = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        lama = bytes(biner[awal:awal + a["count"] // 3 * lebar])
        kotak, terpakai = {}, 0
        for id_, mulai, jumlah in x["extras"].pop("elemen"):
            nama = next((w for t, w in BAHAN if tipe.get(id_, "").startswith(t)), "")
            kotak.setdefault(nama, []).append(lama[mulai * lebar:(mulai + jumlah) * lebar])
            terpakai += jumlah
        assert terpakai == a["count"] // 3, f"{x['name']}: rentang elemen tidak menutup semua segitiga"
        baru, grup = b"", []
        for nama, potong in kotak.items():
            isi = b"".join(potong)
            grup.append([nama, len(baru) // lebar * 3, len(isi) // lebar * 3])
            baru += isi
        biner[awal:awal + len(baru)] = baru
        x["extras"]["grup"] = grup
    t = json.dumps(j, separators=(",", ":"), ensure_ascii=False).encode()
    t += b" " * (-len(t) % 4)
    isi = b[:8] + struct.pack("<I", 28 + len(t) + len(biner)) + struct.pack("<I", len(t)) + b[16:20] + t + kepala + bytes(biner)
    (AKAR / "app/public/model/rs.glb").write_bytes(isi)
    print("model", len(b), "->", len(isi), "byte")


if __name__ == "__main__":
    karya()
    model()
