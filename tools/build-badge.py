"""Draws site/labs/lab-01/badge.svg with its lettering as outlines, so it looks the same everywhere.
Usage: python tools/build-badge.py   (needs: pip install fonttools; run build-fonts.py first)"""
import pathlib, re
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
block = re.search(r'<g .*</g>', (root / "icon.svg").read_text(), re.S)[0]  # the logo's block B
block = re.sub(r'<!--.*?-->', '', re.sub(r'<g transform="[^"]*">', '<g transform="translate(180 75) scale(1.16)">', block), flags=re.S)
block = re.sub(r'\s+', ' ', block).replace('> <', '><')
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500" role="img" aria-label="PAUSE, course completed, Lab 01, BLOOM Learning Labs">'
 '<path fill="#1A6B69" d="M250 22 452 137V363L250 478 48 363V137z"/>' + block
 + line("PAUSE", "document-serif-600", 78, 278) + line("Course completed", "document-sans-600", 36, 326) + line("Lab 01", "document-sans-400", 34, 372)
 + line("BLOOM Learning Labs", "document-sans-400", 19, 408) + "</svg>")
(root / "labs/lab-01/badge.svg").write_text(svg); print(len(svg))
