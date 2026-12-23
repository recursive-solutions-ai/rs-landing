# 10 - Roadmap Tax case study rewrite

**What to build:** The Roadmap Tax story leads with everyone working from the same information and three current numbers.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 09

**Status:** ready-for-agent

- [ ] Heading, intro, three numbers and five sections match brief section 8
- [ ] Address, customer details, Jesse's quote and the "Full disclosure" note are kept
- [ ] The website, blog and Google review sections stay below, with three days a week and "116 tax strategy articles as of September 22, 2026."
- [ ] "How we measured" matches the brief word for word
- [ ] No "14 hrs" or "14 hours" anywhere, metadata included; the "Explore Lucy" link and the old closing prompt are replaced by the closing section
- [ ] Nothing left in the lower half contradicts the new top half; any leftover the brief did not settle is listed in the report
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
