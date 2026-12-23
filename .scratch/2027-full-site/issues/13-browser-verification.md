# 13 - Browser verification of the full site

**What to build:** The whole site is checked in a real browser and ready for Jake. Runs in BrowserOS neo through its MCP tools, against the local dev server wrapped in `memcap`. Fix what is found; list anything that is a design question instead of deciding it.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 12

**Status:** ready-for-agent

- [ ] Every page in the brief's site map checked at 320, 390, 768 and 1440px: no horizontal scroll, header one row, no overlapping or clipped text
- [ ] axe: no violations on any page at any width
- [ ] Keyboard: skip link, drop-downs, Menu panel, day-section tabs, common questions, contact form; focus is always visible and never under the header
- [ ] Contact form with a fixture definition: errors, success and `@fail.test` failure. Nothing is submitted to Lucy
- [ ] Logo click on a scrolled homepage returns to the top; `/#contact` lands on the closing section
- [ ] Redirects checked in the browser
- [ ] Each page compared with the brief's wording; differences fixed or listed
- [ ] Verification scripts are committed under `scripts/`
- [ ] The report lists what must be checked on the Vercel preview after the push: blog pages, homepage latest posts, the live form definition
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
