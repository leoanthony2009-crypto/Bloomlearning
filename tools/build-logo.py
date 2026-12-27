"""Draws site/logo-light.svg, the logo for white paper and white pages, from site/logo.svg.
The block keeps its navy square and the lettering turns navy. Usage: python tools/build-logo.py"""
import pathlib
site = pathlib.Path(__file__).resolve().parent.parent / "site"
start, end = (site / "logo.svg").read_text(encoding="utf-8").split("</g>", 1)
start = start.replace('transform="translate(8, 6) scale(0.9)"', 'transform="translate(29.7 26.7) scale(0.572)"')
start = start.replace('<g class="logo-mark"', '<rect x="20" y="17" width="88" height="88" fill="#15293A"/><g class="logo-mark"', 1)
end = end.replace('fill="#F7F5F0"', 'class="lettering" fill="#163047"').replace('fill="#A9BAC6"', 'class="lettering" fill="#163047"')
end = end.replace('stroke="#F7F5F0" stroke-opacity="0.26"', 'stroke="#163047"')
(site / "logo-light.svg").write_text(start + "</g>" + end, encoding="utf-8")

# For the white lesson bar: the same block in navy and teal with no square behind it, as the full logo and as the block alone.
import re
start, end = (site / "logo.svg").read_text(encoding="utf-8").split("</g>", 1)
start = re.sub(r'<path d="M 20\.2 94\.1[^>]*?/>', "", start, flags=re.S)
for a, b in [('fill="#F7F5F0" stroke="#F7F5F0"', 'fill="#1A6B69" stroke="#FFFFFF"'), ('stroke="#F7F5F0"', 'stroke="#FFFFFF"'), ('fill="#24415A"', 'fill="#3A566E"'), ('fill="#1B3347"', 'fill="#163047"'), ("rgba(21, 41, 58, 0.32)", "rgba(255, 255, 255, 0.4)")]:
    start = start.replace(a, b)
end = end.replace('fill="#F7F5F0"', 'fill="#163047"').replace('fill="#A9BAC6"', 'fill="#163047"').replace('stroke="#F7F5F0" stroke-opacity="0.26"', 'stroke="#163047"')
(site / "logo-on-white.svg").write_text(start + "</g>" + end, encoding="utf-8")
block = start.split(">", 1)[1].replace("translate(8, 6) scale(0.9)", "translate(0 0)")
(site / "mark-on-white.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 15 92 92" width="92" height="92" role="img" aria-label="BLOOM Learning Labs">' + block + "</g></svg>", encoding="utf-8")
