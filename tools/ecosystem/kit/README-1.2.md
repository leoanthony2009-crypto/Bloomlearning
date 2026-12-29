# BLOOM ecosystem compact panel 1.2.1 (PREVIEW, from the critique of 29 December 2026)

A quiet panel for the foot of each home page, last before the footer. It replaces the navy and green framed section (1.1.1) only if Wendell approves the previews. Until then 1.1.1 stays live.

- `bloom-ecosystem-compact.css`: needs `bloom-tokens.css` (1.0.1, unchanged). No scripts, no inline styles, no remote files.
- `ecosystem-compact-<site>.html`: the panel for each site, with that site marked "You are here". Section id is `ecosystem`, so the top bar link keeps working. The h2 has tabindex="-1" for focus after a menu click.
- Blocks are the light-ground ones (`logos/*-on-white.svg`), drawn at 3rem. The G is the navy, ivory and teal one.
- Descriptions: "Short professional learning for school staff." / "Plain guidance on AI, safeguarding and governance." / "Briefings and an IDSR tool for governing boards." Each site's thread should check its own line is accurate and tell the AISG thread if not.
- Class names: bec, bec-head, bec-list, bec-item, bec-mark, bec-t, bec-go.
- White ground, one hairline above. Put it inside your page wrapper. The footer list (1.0.1) is unchanged.
- 1.2.1 (21:40): heading is now "Explore the BLOOM ecosystem" and the lead is "Three separate services. They share no logins and no school records." The words "The BLOOM Foundation" are no longer in the panel, so it can sit beside a paid offer. Take the HTML files again.
