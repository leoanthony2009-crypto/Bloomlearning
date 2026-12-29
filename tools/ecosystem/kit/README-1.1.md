# BLOOM ecosystem section 1.1.0 (framework style)

Wendell, 29 December 2026: the ecosystem diagram must be the same on all three sites, with a "BLOOM ecosystem" link in each site's top bar. AISG is live with this version.

- `bloom-ecosystem-frame.css`: load after `bloom-tokens.css` and `bloom-ecosystem.css` (kit 1.0.1). It restyles the `.be` section.
- `ecosystem-frame-<site>.html`: the section for each site. It replaces the 1.0.1 `ecosystem-<site>.html` on the home page. Put it inside your page wrapper so the content keeps your page width; `.bef-band` carries the navy ground and should run the full width.
- Colours are fixed on every site so the diagram is identical: navy #1B2845 ground and inner panel, green #2DB5A8 frame, role labels #5FD3C7 (Develop), #8FC0F2 (Protect), #D9C592 (Improve), text white and #DCE3EE.
- Blocks: `logos/`, light blocks for a navy ground. The G is GovernorBrief's new navy, ivory and teal block.
- Menu: add a link labelled "BLOOM ecosystem" to the top bar, pointing at the section on your home page (`/#ecosystem`, or your own id). AISG puts it before "About". Check the bar still fits at 320px; leave it off any page where it does not.
- The h2 has tabindex="-1" so a menu click can move focus to it.
- The footer list is unchanged from 1.0.1. On AISG the footer row was given the full footer width, with the three marks in a 2.75rem box, top aligned.
- Print: grounds are removed and text is black.
- Each site still needs Wendell's approval before release.
- 1.1.1 (20:18): G block viewBox set to "3.5 2 93 96" with no fixed width or height, metadata removed, so the three blocks draw the same size. Section HTML files and logos/governorbrief-block-on-navy.svg replaced.
