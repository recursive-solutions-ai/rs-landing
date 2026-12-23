# 12 - Retire old pages, redirects and the site rules guard

**What to build:** Old addresses land somewhere useful, the old site's code is gone, and a test keeps retired wording from coming back.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 02, 03, 04, 05, 06, 07, 08, 09, 10, 11

**Status:** ready-for-agent

- [ ] The seven retired pages listed in the spec are deleted, along with components, styles, tests, audio and images only they used. The report lists what was deleted
- [ ] `/lucy`, `/lucy-v2` and `/how-lucy-works` permanently redirect in one hop to `/services/grow`, and `/free-seo-geo-review` to `/contact`, query parameters kept; `/referral-review`, `/estimate-follow-up` and `/coming-soon` return 404. Covered by tests
- [ ] The platform landing-page route uses the `contact-us` form and its sending mode, with no Lucy or "Book a Consult" wording in its template
- [ ] `/customer-support` still works and stays noindex
- [ ] Old themes, fonts and focus-ring copies no longer used are removed
- [ ] `llms.txt` describes the new site; sitemap lists the final pages behind the indexing switch
- [ ] The site rules guard test from the spec exists and passes with a short, commented allowlist
- [ ] The not-found and error pages use the 2027 design
- [ ] Every internal link in the built site resolves: a committed script checks it
- [ ] `.scratch/design-debt.md` no longer lists items about deleted code
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
