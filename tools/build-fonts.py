"""Builds the TrueType fonts embedded in certificate PDFs (jsPDF cannot read WOFF2).
Merges the latin and latin-ext subsets, drops layout tables jsPDF ignores, and renames the
family, because the SIL Open Font Licence reserves the name "Source" for unmodified fonts.
Usage: python tools/build-fonts.py   (needs: pip install fonttools brotli)"""
import pathlib
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
root = pathlib.Path(__file__).resolve().parent.parent / "site" / "fonts"
JOBS = [("source-serif-4", 600, "Bloom Document Serif", "document-serif-600"),
        ("source-sans-3", 400, "Bloom Document Sans", "document-sans-400"),
        ("source-sans-3", 600, "Bloom Document Sans Semibold", "document-sans-600")]
for src, weight, family, out in JOBS:
    parts = []
    for sub in ("latin", "latin-ext"):
        f = TTFont(root / f"{src}-{sub}-{weight}-normal.woff2"); f.flavor = None
        for t in ("GSUB", "GPOS", "GDEF", "STAT", "gasp", "prep", "fpgm", "cvt ", "HVAR", "MVAR", "avar", "fvar"):
            if t in f: del f[t]
        p = f"/tmp/{src}-{sub}-{weight}.ttf"; f.save(p); parts.append(p)
    m = Merger().merge(parts)
    for rec in m["name"].names:
        if rec.nameID in (1, 4, 16): rec.string = family
        if rec.nameID == 6: rec.string = family.replace(" ", "")
    m.save(root / f"{out}.ttf")
    print(out, (root / f"{out}.ttf").stat().st_size)
