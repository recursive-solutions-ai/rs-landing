# 09 - Browser verification of the full preview

**What to build:** the spec's required browser verification across the whole preview, fixing whatever it finds, so the branch is ready for the team review push.

Run in BrowserOS neo against the local dev server (wrapped in `memcap`), on all 8 routes and the placeholder, at 320, 390, 768 and 1440px. Fixes land in this ticket; anything that is a design question for Kyle or Jake is listed in the report rather than decided.

**Blocked by:** 03, 04, 05, 06, 07, 08

**Status:** ready-for-agent

- [ ] axe scan: no violations on any route at any width
- [ ] Keyboard pass: skip link, visible focus everywhere, reading order matches visual order
- [ ] No horizontal scroll at 320px or at 400% zoom
- [ ] Mobile menu works by keyboard, Escape returns focus to Menu
- [ ] AI switcher works with Space and Enter
- [ ] Each form: error, success and `@fail.test` failure states
- [ ] Contact preselection via direct entry, reload, back and forward
- [ ] `/#contact` (with UTM) reaches `/contact` with parameters; `#final-capture` links to the free SEO + GEO review
- [ ] Legacy pages (blog, a case study, `/how-lucy-works`, `/free-seo-geo-review`) render under the new chrome
- [ ] Reduced-motion: no animated effects on new pages
- [ ] Every page is `noindex` and absent from the sitemap
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
