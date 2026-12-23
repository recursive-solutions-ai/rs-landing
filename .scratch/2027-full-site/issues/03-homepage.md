# 03 - Homepage rebuild

**What to build:** The homepage follows brief section 4 from hero to closing section, except the blog section, which ticket 08 adds.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Sections in order: hero, services, results, a day with our team, how we work, team, closing section; wording matches the brief exactly
- [ ] Hero has one button; "Explore services" and the Grow / Operate / Launch row are gone
- [ ] Three equal service boxes keep their photos and link to the three service pages
- [ ] Three result cards in the brief's order; the "31 of 31" card is gone
- [ ] The day section has three tabs with Professional services open first, no links or buttons, the current Professional and Contractors examples, and the new Entrepreneurs example; the Tax tab is gone. It still works by keyboard and with JavaScript off
- [ ] How we work shows By project and Ongoing side by side; the two free offers are gone
- [ ] Team photos are 2 by 2 at every width and the section links to `/about`
- [ ] The closing section has `id="contact"`; the `/#contact` redirect script and the `#final-capture` line are removed
- [ ] Title, description and link preview match brief section 10; "Management is time-consuming" appears nowhere in the site source
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
