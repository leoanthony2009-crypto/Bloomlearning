# BLOOM ecosystem kit 1.0.0

Shared by BLOOM Learning Labs, AISG and GovernorBrief. Built by `python3 course-src/tools/build-ecosystem.py` in the AISG repository. Do not edit the built files by hand.

| File | Use |
|---|---|
| `bloom-tokens.css` | Shared design tokens (`--bf-*`): type, spacing, borders, navigation height, product colours, focus |
| `bloom-ecosystem.css` | Styles for the full graphic (`.be`) and the compact footer list (`.be-mini`). Needs the tokens. No scripts, no remote files |
| `ecosystem-<site>.html` | The full graphic for that site's front page, with that site marked "You are here" |
| `footer-mini-<site>.html` | The compact three-item list for that site's footer |
| `ecosystem-full.svg`, `ecosystem-compact.svg` | Pictures with outlined lettering, for documents and slides only. On websites use the HTML |
| `logos/` | B, A, G blocks for white and navy grounds, all on the grid `14 14 93 96` (B is `14 15 92 92`, its original) |
| `src/` | B and G as supplied by their own sites. A is drawn by the script |

## Rules

- Order is always B, A, G: Develop, Protect, Improve.
- Section title: "One ecosystem. Three complementary capabilities."
- Place the full graphic on the front page only, after the site's own introduction and main action. Never inside a lesson, an assessment, a tool or safeguarding guidance.
- The current site is not a link and says "You are here" in words.
- "The BLOOM Foundation" is plain text until the parent address is confirmed as live. Then set `PARENT_URL` in the script and rebuild.
- Say "Part of The BLOOM Foundation" and nothing more about ownership, charity status or endorsement.
- Each site keeps its own palette and fonts. Map `--bf-font-serif` and `--bf-font-sans` on `.be` if the site's font names differ.
- The sites share no logins, records or tracking. The graphic only links.
- To roll back, remove the section and the two style sheets. Nothing else depends on them.
