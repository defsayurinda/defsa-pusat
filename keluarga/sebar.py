"""Salin menu bersama ke semua web Defsa. Jalankan dari mana saja: python keluarga/sebar.py [--cek]"""
import sys
from pathlib import Path

INI = Path(__file__).resolve().parent
AKAR = INI.parents[1]
TUJUAN = [INI.parent / "app/public", AKAR / "11 BIM Studio/app/public", AKAR / "situs/docs/assets",
          AKAR.parents[1] / "Semster 7/Pratikum Mekanika Tanah/bahan perbaikan web/repo-git/docs/assets"]
isi = (INI / "menu-defsa.js").read_bytes()
beda = 0
for t in TUJUAN:
    p = t / "menu-defsa.js"
    if not t.is_dir():
        print("dilewati (tidak ada):", t)
    elif not p.exists() or p.read_bytes().replace(b"\r\n", b"\n") != isi.replace(b"\r\n", b"\n"):
        beda += 1
        if "--cek" not in sys.argv:
            p.write_bytes(isi)
        print("beda" if "--cek" in sys.argv else "disalin", p)
sys.exit(1 if beda and "--cek" in sys.argv else 0)
