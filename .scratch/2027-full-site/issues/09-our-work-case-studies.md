# 09 - Our work page and three case studies

**What to build:** A visitor sees all four projects on one page and opens LiveCase, My Little Paris or Mantle in the new design.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] `/our-work` matches brief section 8: heading and four cards in order, each linked
- [ ] LiveCase: story and numbers unchanged; the "Powered by Lucy" block is replaced by the closing section. The remaining Lucy mention in its intro is reworded with the smallest possible edit and quoted in the report for Jake
- [ ] My Little Paris and Mantle: same story, the brief's four replacements made, "Explore Lucy" block replaced by the closing section. Mentions the brief did not list, metadata included, get the smallest possible edit and are quoted in the report
- [ ] Shared case-study layout pieces are used by all three and ready for ticket 10
- [ ] In-page anchor links land with the heading clear of the sticky header
- [ ] No other wording or figure changes: the report includes a text comparison of before and after
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
