# 01 - Shared building blocks and site rules

**What to build:** Pages already in the 2027 design (home, industries hub, three industry pages, contact) draw their styles from one shared module, lose the teal line and small label, lose every arrow, and use one shared "Talk to our team" button and one shared centered closing section. This is the prefactor the later tickets build on; page copy otherwise changes in their own tickets.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** None, can start immediately

**Status:** ready-for-agent

- [ ] One module owns the layout shell, section spacing, button, text link, heading and card styles; the copies in the home, industry, inquiry and referral files are gone
- [ ] Closing section component has the brief section 4 wording, is full width and centered, has no email address and no SEO + GEO line, and accepts an optional `id`
- [ ] The call-to-action label and target are defined once
- [ ] No eyebrow label or arrow remains on the home, industries and contact pages; links and buttons shift color on hover and keep the 3px focus ring
- [ ] One source for team members (Jake Strategy, Luc Operations, Denis Technology, Kyle Engineering; Kyle has initials and no bio) and one for case-study headline figures
- [ ] One indexing switch replaces the per-page noindex lines on 2027 pages and drives their sitemap entries; it is off, and tests cover both positions
- [ ] `GLOSSARY.md` defines Launch, Grow, Operate, industry page, service page and closing section, and qualifies the old "Pillar"; `DECISIONS.md` has the entry named in the spec's Further Notes
- [ ] Entries in `.scratch/design-debt.md` that this ticket resolves are deleted
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
