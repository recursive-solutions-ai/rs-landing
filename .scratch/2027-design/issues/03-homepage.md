# 03 - Homepage (all sections except AI examples)

**What to build:** the new `/` replacing the Lucy V2 homepage on the branch, with section order Hero, Grow/Operate/Launch cards, AI examples (a marked slot filled by ticket 04), Results, Two free offers, Team, Closing band. Copy from the V5.4 prototype with Denis's change:

- Hero: H1 "Your business. *Our team.*"; subhead "Management is time-consuming and costly. Outsource it."; body "Our operators and engineers use AI to help you reach new prospects, follow up on quotes and manage client onboarding."; CTAs "Talk to our team" (to `/contact`) and "Explore services" (in-page); jump links Grow, Operate, Launch in that order.
- Grow, Operate, Launch cards directly beneath the hero, in that order.
- Results: the three prototype cards (2.7x impressions, 2.3x daily clicks, 31 of 31 pages) with exact period wording, shown once, linking to `/use-cases/my-little-paris`, `/use-cases/livecase`, `/use-cases/mantle-tax`.
- Two free offers under "Bring us one real problem", linking to `/estimate-follow-up` and `/referral-review`.
- Team "More capacity. Less overhead.": Jake, Luc and Denis portraits from the current site; Kyle Storm, Engineer, as a "KS" initials circle.
- Closing band with a closing prompt and a visible team@recursive-solutions.com.
- Images: the four Pexels photos extracted from the prototype, served from the repo via `next/image` (reserved dimensions, hero prioritized, later images lazy), real alt text, source URLs recorded beside the files. Hero text contrast checked against the actual crop at every breakpoint.
- Legacy hashes: on first load and on hash change, `/#contact` navigates to `/contact` preserving the query string (uses `legacyHashTarget`). An element with `id="final-capture"` stays on the page and links to `/free-seo-geo-review`.
- `noindex`, not in the sitemap.

**Blocked by:** 01 (`legacyHashTarget`), 02 (theme and chrome)

**Status:** ready-for-agent

- [ ] Sections render in the order above with the copy above
- [ ] `/#contact?utm_source=x` style links (and `/?utm_source=x#contact`) land on `/contact` with the query intact, on load and on hash change
- [ ] `#final-capture` target exists and links to `/free-seo-geo-review`
- [ ] Results cards link to the three existing case studies; offers link to the two offer routes
- [ ] Images served from the repo through `next/image` with alt text and recorded source URLs
- [ ] No horizontal scroll at 320px; no motion
- [ ] Metadata test covers `/` and asserts `noindex`
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
