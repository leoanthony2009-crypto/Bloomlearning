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
