# 10 - One-row header and 2px focus ring

**What to build:** keep the 2027 `SiteHeader` on a single row at every width and zoom level, and draw the focus ring at 2px. Both are the owner's calls from ticket 09's verification (December 21, 2026): the header wrapped to two rows (109px) at a 305px layout width and around 400px, covering 43% of the viewport at 400% zoom (79% with the menu open); the ring computed to 1.6px, under WCAG 2.4.13 (AAA).

How the header stays on one row is the implementer's choice within the existing design (for example, moving nav items or the CTA into the Menu below a breakpoint, or tightening the logo and spacing); nothing is removed from the site's navigation. Note the choice in the report.

Verify in BrowserOS neo through its `mcp__browseros-neo__*` tools only (the run's Browser brief), against the local dev server.

**Blocked by:** 09

**Status:** ready-for-agent

- [ ] Header is one row at its resting height at 305, 320, 390, 400, 768 and 1440px, and at 400% zoom (emulated as in ticket 09)
- [ ] Every nav link and the CTA stay reachable at every width (in the bar or the Menu); no truncated label, no horizontal scroll
- [ ] Mobile menu still works by keyboard; Escape returns focus to Menu
- [ ] Focus ring renders at 2px or more (computed, in neo) on light and navy surfaces, with contrast still 3:1 or better
- [ ] axe: no violations on all 8 routes and the placeholder at 320, 390, 768, 1440px
- [ ] WCAG 2.4.11 backward-focus sweep: no focused control fully hidden under the header, including at 400% zoom
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
