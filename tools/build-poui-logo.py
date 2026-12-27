# Draws the POUI GPT logo in BLOOM's lettered blocks. Every letter is an outline, so no font is needed to show it.
# Usage: python3 tools/build-poui-logo.py <Source Serif 4 semibold .ttf> <Source Sans 3 .ttf> <output folder>
import sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
serif, sans, out = TTFont(sys.argv[1]), TTFont(sys.argv[2]), pathlib.Path(sys.argv[3])
STYLES = {'light': dict(top='#3A566E', side='#1A6B69', face='#163047', line='#F4F1EA', ink='#F4F1EA', word='#163047'),
          'navy': dict(top='#CFC8B8', side='#2DB5A8', face='#F4F1EA', line='#163047', ink='#163047', word='#F4F1EA')}
def path(font, text, x, y, px, fill, centre=False):
    gs, cm, k = font.getGlyphSet(), font.getBestCmap(), px / font['head'].unitsPerEm
    if centre: x -= sum(gs[cm[ord(c)]].width for c in text) * k / 2
    pen = SVGPathPen(gs, lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    for c in text: g = gs[cm[ord(c)]]; g.draw(TransformPen(pen, (k, 0, 0, -k, x, y))); x += g.width * k
    return f'<path d="{pen.getCommands()}" fill="{fill}"/>', x
def block(c, s, x, y):
    return (f'<g transform="translate({x} {y})"><polygon points="8.5,8.9 87.5,3.4 101.9,14.5 22.3,14.5" fill="{s["top"]}"/><polygon points="5.5,10.3 20.5,16.9 20.5,104.8 5.5,91.3" fill="{s["side"]}"/>'
            f'<rect x="22.5" y="16.5" width="83" height="90" rx="1.5" fill="{s["face"]}"/><rect x="27" y="21" width="74" height="81" rx="1.5" fill="none" stroke="{s["line"]}" stroke-opacity=".35" stroke-width="1.2"/>{path(serif, c, 64, 87, 72, s["ink"], True)[0]}</g>')
def svg(name, w, h, body, vb=None):
    (out / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {w} {h}"}" width="{w}" height="{h}" role="img" aria-label="POUI GPT">{body}</svg>\n')
for name, s in STYLES.items():
    row = ''.join(block(c, s, i * 107 - 5, 0) for i, c in enumerate('POUI')); x = 4 * 107 + 18
    gpt, end = path(sans, 'GPT', x + 24, 86, 74, s['word'])
    svg(f'poui-gpt-{name}.svg', round(end + 2), 110, row + f'<path d="M{x} 20V104" stroke="{s["word"]}" stroke-width="2.5"/>' + gpt)
s = STYLES['navy']; m = 1.42
grid = ''.join(block(c, s, (i % 2) * 107, (i // 2) * 107) for i, c in enumerate('POUI'))
svg('poui-gpt-icon.svg', 512, 512, f'<rect width="512" height="512" fill="#163047"/><g transform="translate({256 - 109 * m:.1f} {256 - 108.5 * m:.1f}) scale({m})">{grid}</g>')
