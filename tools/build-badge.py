"""Draws site/labs/lab-01/badge.svg with its lettering as outlines, so it looks the same everywhere.
Usage: python tools/build-badge.py   (needs: pip install fonttools; run build-fonts.py first)"""
import pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
root = pathlib.Path(__file__).resolve().parent.parent / "site"
def line(text, font, size, y):
    f = TTFont(root / "fonts" / f"{font}.ttf"); cmap, gs, k = f.getBestCmap(), f.getGlyphSet(), size / f["head"].unitsPerEm
    names = [cmap[ord(c)] for c in text]; x = 250 - sum(gs[n].width for n in names) * k / 2; out = []
    for n in names:
        p = SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip(".")); gs[n].draw(TransformPen(p, (k, 0, 0, -k, x, y))); out.append(p.getCommands()); x += gs[n].width * k
    return f'<path fill="#fff" d="{"".join(out)}"/>'
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500" role="img" aria-label="PAUSE, course completed, Lab 01, BLOOM Learning Labs">'
 '<path fill="#1A6B69" d="M250 22 452 137V363L250 478 48 363V137z"/><path fill="#fff" d="M204 104h36v92h-36zM260 104h36v92h-36z"/>'
 + line("PAUSE", "document-serif-600", 78, 278) + line("Course completed", "document-sans-600", 36, 326) + line("Lab 01", "document-sans-400", 34, 372)
 + line("BLOOM Learning Labs", "document-sans-400", 19, 408) + "</svg>")
(root / "labs/lab-01/badge.svg").write_text(svg); print(len(svg))
