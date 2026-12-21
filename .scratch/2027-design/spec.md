**Branch:** 2027-design

> **Hard rule:** everything in this spec lands on `2027-design` only. Nothing merges to `main` (every push to `main` is a live publish) until the team has reviewed the staging preview and the full 38-route build and changeover are planned and approved (Kyle, 2026-12-21).

## Problem Statement

Recursive Solutions is going into 2027 with a new growth plan: Jake owns inbound leads and wants one paying client from outside the existing network in January. The live site (the Lucy V2 homepage) leads with Lucy and reads as launch-oriented, so an established small-business owner who lands on it cannot quickly tell what they could hand off to us, and there is no inquiry path that fits a contractor with unanswered quotes or a professional-services firm living on referrals.

Jake's V5.4 package (prototype, team review file and design brief, in `Incoming/2026-12-17 Jake/`) reorganizes the site around Grow, Operate and Launch and adds three inquiry paths. Before anyone builds all 38 routes, the team needs to see the homepage and the main inquiry paths working on desktop and mobile, in the real stack, without touching the live site.

## Solution

A responsive staging preview on the `2027-design` branch, deployed as a Vercel branch preview when Kyle pushes it, covering four journeys:

1. Home
2. Industries, then Contractors & trades, then the estimate follow-up offer
3. Industries, then Professional services, then the referral review offer
4. Industries, then Tax & accounting, then Contact (with the industry carried into the form)

It ships 8 routes: `/`, `/industries`, `/industries/contractors`, `/estimate-follow-up`, `/industries/professional-services`, `/referral-review`, `/industries/tax`, `/contact`, plus one shared "coming in the next pass" placeholder for every other new-IA link. The new navy header and footer replace the Lucy V2 chrome site-wide on the branch. The three forms validate for real and show success and failure states, but send nothing: a preview mode, on by default, stops just before delivery.

The copy is the V5.4 prototype's, with Denis's two suggestions added: the management tagline as the hero subhead and AI urgency ("Are you ready for the age of AI?") over the AI examples, plus one AI-urgency line per industry page.

## User Stories

### Visitor: established business owner
1. As an established service-business owner, I want the hero to say plainly that Recursive is a team I can hand work to, so that I understand the offer in one glance.
2. As an owner worried about hiring, I want to read "Management is time-consuming and costly. Outsource it." near the top, so that I recognize my own problem.
3. As an owner, I want three cards directly beneath the hero in the order Grow, Operate, Launch, so that I can pick the need that matches mine.
4. As an owner, I want to see what AI could do for a business like mine, under "Are you ready for the age of AI?", so that the urgency is tied to concrete, reviewable work.
5. As an owner, I want to switch the AI example between Contractors & trades, Professional firms and Tax firms, so that I see a day that looks like mine.
6. As an owner, I want each AI example to show the human review step, so that I trust that nothing goes out without a person deciding.
7. As an owner, I want measured project results shown once with a link to the project, so that I can check the claim.
8. As an owner, I want to see the people behind the service ("More capacity. Less overhead."), so that I know who would handle my work.
9. As an owner, I want two free offers presented as "Bring us one real problem", so that I can try the team at no cost.
10. As an owner, I want a closing prompt and a visible team@ email, so that I can start a conversation without hunting.

### Visitor: industries
11. As a visitor, I want an Industries page listing the industries served, so that I can find the page written for my business.
12. As a contractor, I want a page that opens with "Keep quotes moving while you're on site." and one realistic scope-change situation with three specific tasks, so that I see the help in my own terms.
13. As a contractor, I want one line on why AI matters to my trade now, so that I feel the cost of waiting.
14. As a contractor, I want every call to action on my page to lead to the estimate follow-up offer, so that the next step is obvious.
15. As a professional-services owner, I want a page built around a referral arriving during a client meeting, so that I recognize the moment.
16. As a professional-services owner, I want my page's actions to lead to the referral review, so that I can test the offer on my own site.
17. As a tax-firm owner, I want a page about knowing which files are ready, that keeps sensitive files in my portal, so that I trust the approach with client data.
18. As a tax-firm owner, I want "Discuss client intake" to open Contact with tax intake already selected, so that I do not have to explain my context again.
19. As a visitor on any industry page, I want each task row to link to the related service, so that I can go deeper (those links reach the placeholder in this pass).

### Visitor: offers and contact
20. As a contractor, I want the estimate follow-up page to show a worked fence-installation example before the form, so that I know exactly what I will receive.
21. As a contractor, I want to be told we never contact my customer, so that I am comfortable asking.
22. As a contractor, I want a short form (reply email, what I quote, how long buyers take to decide, who handles replies), so that I can finish it in under a minute.
23. As a professional-services owner, I want the referral review form to ask only for reply email, website and the service people ask about, so that it is quick.
24. As a visitor without a website, I want a link from the referral review to Contact, so that I am not stuck.
25. As any visitor, I want to see what reply to expect, and by email, above the form inputs, so that I know what happens after I submit.
26. As any visitor, I want to be told to leave out private details, so that I do not overshare.
27. As a visitor on Contact, I want a service dropdown grouped Grow, Operate, Launch that defaults to "Help me choose", so that I can be precise or not.
28. As a visitor who came from a service or industry page, I want that context preselected and changeable, so that the form fits but does not trap me.
29. As a visitor who reloads or uses back and forward on Contact, I want my preselected context to survive, so that nothing resets unexpectedly.
30. As a visitor, I want errors shown next to the field that needs fixing, with focus moved to the first one, so that I can correct them quickly.
31. As a visitor whose request fails to send, I want my entries kept and an email address offered, so that I do not lose my work.
32. As a visitor whose request succeeds, I want one clear confirmation with no scheduling prompt, so that I know we will reply by email.

### Visitor: navigation and access
33. As a mobile visitor, I want a Menu button that opens the nav, closes on Escape and returns focus, so that I can navigate one-handed and by keyboard.
34. As a keyboard user, I want a skip link, visible focus everywhere and the same reading order as the visual order, so that I can use every page.
35. As a keyboard or screen-reader user, I want the AI example switcher's buttons reachable, the selection shown with a checkmark (not color alone) and announced politely, with focus staying on the button, so that the widget is usable.
36. As a visitor with JavaScript off, I want every AI example and every page's content still readable, so that nothing is hidden behind scripts.
37. As a visitor on a 320px screen or at 400% zoom, I want no horizontal scrolling, so that the pages stay readable.
38. As a visitor who prefers reduced motion, I want no animated effects, so that the pages are comfortable.
39. As a visitor clicking a nav link to a page not built yet, I want a clear "coming in the next pass" page in the new design, not a 404 or the old site.
40. As a visitor following an old `/#contact` link, I want to land on `/contact` with my campaign parameters intact, so that the link still works and attribution survives.
41. As a visitor following an old `/#final-capture` link, I want a target that points me to the existing free SEO + GEO review, so that the old link still leads somewhere useful.

### Team
42. As Jake, I want a preview URL showing the four journeys on desktop and mobile, so that the team can review them before the rest is built.
43. As Jake, I want the forms to demonstrate success and failure without sending anything to Lucy or my inbox, so that review causes no fake leads.
44. As a reviewer, I want a known way to trigger the failure state (a reply email ending in `@fail.test`), so that I can see it on purpose.
45. As Kyle, I want the forms locked to preview mode unless explicitly switched, so that they cannot ship unwired by accident.
46. As Kyle, I want the new pages noindexed and out of the sitemap, so that an early merge could not expose half-built pages to search.
47. As Kyle, I want the live site untouched, so that production keeps working while the team decides.
48. As Denis, I want my management tagline and AI-urgency copy in the preview, so that the team can judge them in context.
49. As Kyle, I want my initials shown on the team row until I send a photo, so that the layout is right while the photo is pending.
50. As the team, I want legacy pages (blog, case studies, `/how-lucy-works`, `/free-seo-geo-review`) to keep working under the new chrome, so that nothing existing breaks on the branch.

## Implementation Decisions

### Scope and routing
- 8 new or replaced routes, listed in the Solution. `/` and `/contact` are replaced in place; the other six are new. Nothing existing is deleted in this pass: Lucy V2 components, `/lucy`, `/how-lucy-works`, the blog, case studies and `/free-seo-geo-review` stay as they are.
- One placeholder route serves every new-IA link not built in this pass: Services, Grow, Operate, Launch and their service pages, Our work, Resources, About, Technology, Blog (in the new nav), Advisors, Startups. Same design system, one short message, a link home and to Contact, noindexed. One placeholder target, not one stub per route.
- Links that already have a final production page use it: homepage result cards go to the existing `/use-cases/my-little-paris`, `/use-cases/livecase`, `/use-cases/mantle-tax`; the footer Privacy link goes to `/privacy`.
- All 8 routes and the placeholder are `noindex` and are not added to the sitemap. Indexing them is part of the cutover, not this spec.
- Legacy hash support on the new homepage: on first load and on hash change, `/#contact` navigates in the browser to `/contact`, preserving query parameters (UTM and other attribution). An element with `id="final-capture"` stays on the homepage and links to `/free-seo-geo-review`.

### Design system
- New DaisyUI theme `rs-2027`, one token set built from the brief's six colors: navy `#081624` (header, hero, closing bands), blue `#284B73` (metrics, links, focus), turquoise `#65DADD` (buttons with dark text, selected controls), light turquoise `#75DADD` (highlights on navy), warm white `#F9F8F4` (reading surfaces), slate `#EDF1F4` (offer background). Applied to the new routes and the new chrome. Existing `rs` and `rs-dark` themes stay for legacy page content.
- Typography: DM Sans for headings and body, Source Serif 4 italic for the emphasized words in headings (for example "*Our team.*", "*Less overhead.*"). Both self-hosted through `next/font`. Source Serif 4 is already loaded; add its italic.
- Layout: max content width about 1360px, desktop gutters about 6vw, menu collapses at 1050px, service grids stack at 850px. Rebuild the prototype's responsive behavior; do not port its CSS or its stray hard-coded colors.
- No GSAP or other motion on the new pages; hover and focus states only, honoring reduced motion. No autoplay.
- Touch targets about 44px. Visible focus on every control. Non-color selection cues.

### Chrome
- New header: horizontal logo on navy, nav Services, Industries, Our work, Resources, About, and a "Let's talk" button to `/contact` that stays visible on mobile. `aria-current="page"` on the current section. Below 1050px a "Menu" button (`aria-expanded`, `aria-controls`) reveals the nav; opening focuses the first link, Escape closes and returns focus to Menu, following a link closes it. Skip link to main content.
- New footer: Recursive Solutions, Services, Technology, Resources, Blog, Contact, Privacy, Back to top.
- The new chrome replaces the Lucy V2 top bar and footer site-wide on the branch. Legacy pages keep their content.

### Pages and copy
- Source of copy: the V5.4 prototype (`Incoming/2026-12-17 Jake/`), section by section, with the changes below. Each industry page keeps its single realistic situation and three numbered tasks.
- Homepage section order: Hero, Grow/Operate/Launch cards, AI examples, Results, Two free offers, Team ("More capacity. Less overhead."), Closing band.
- Hero: H1 "Your business. *Our team.*" Subhead: "Management is time-consuming and costly. Outsource it." Body: "Our operators and engineers use AI to help you reach new prospects, follow up on quotes and manage client onboarding." CTAs "Talk to our team" (to `/contact`) and "Explore services" (in-page). Jump links Grow, Operate, Launch in that order.
- AI examples: H2 "Are you ready for the age of AI?" with the prototype's body kept ("AI can draft replies and summarize open work. We connect the tools, check the results and flag decisions for your team. Choose an example to see how it works."). Three examples (Contractors & trades default, Professional firms, Tax firms), each with four timed steps and its link (estimate offer, referral offer, tax page). Labeled as illustrative examples.
- AI-urgency line per industry page (drafts; Kyle and the team edit before or at review). Placed in the closing band above its body copy:
  - Contractors: "Buyers expect a fast, clear answer on a quote. AI can keep your follow-up on schedule without adding office staff."
  - Professional services: "Referred prospects expect a personal reply the same day. AI can prepare it so you can send it between meetings."
  - Tax: "Clients expect intake to feel as easy as online banking. AI can keep each checklist current while your staff decide what is ready."
  No statistics, no claims of live automation.
- Results: the three prototype cards (2.7× impressions, 2.3× daily clicks, 31 of 31 pages) with their exact period wording, shown once, linked to the case studies.
- Team: Jake, Luc and Denis portraits from the current site; Kyle Storm, Engineer, as a "KS" initials circle until his photo arrives.
- Industries hub: five cards. Contractors & trades, Professional services and Tax & accounting link to their pages; Financial advisors and Startups link to the placeholder.

### Images
- The four Pexels photos (craftsman, meeting, florist, architect), extracted from the prototype and served from the repo as files through `next/image` (AVIF/WebP output, reserved dimensions, hero prioritized, later images lazy). Real alt text for each. Source URLs recorded alongside the files. Pexels license allows commercial use without attribution; higher-resolution originals and real project photography replace them before production.
- Hero text contrast checked against the actual crop at every breakpoint.

### Inquiry module (the test seam)
One module owns every behavioral rule for the three forms; the form components only render its results.

- `kind`: `contact` | `referral-review` | `estimate-follow-up`.
- One Zod schema per kind:
  - `contact`: service (optional, allowlisted value or "Help me choose"), business or trade (required), reply email (required, email), name (optional), request (required, free text).
  - `referral-review`: reply email (required, email), website address (required, URL), service people ask about (required).
  - `estimate-follow-up`: reply email (required, email), what you quote (required), how long buyers usually take to decide (required), who handles replies (required).
  - Plus a honeypot field on every kind; a filled honeypot reports success and sends nothing, matching the current forms.
- `validateInquiry(kind, rawInput)` returns either the clean data or errors keyed by field, with human-readable messages.
- `submitInquiry(kind, data, mode)` returns `success` or `failure`. Mode `preview` sends nothing: a reply email ending in `@fail.test` returns `failure`, everything else `success`. Mode `live` refuses (throws, fails loud) until the later wiring ticket implements it, so it cannot half-work.
- Mode comes from an environment flag that defaults to `preview` when unset. No code path reaches Lucy or the Growth Engine SDK in this spec.
- `contactContextFromParams(searchParams)` reads `?service=<slug>` (one of the prototype's 15 option values: the 3 pillars Grow, Operate, Launch and their 12 services) or `?industry=tax|advisors`; returns the option to preselect. `industry=tax` adds and selects "Client intake for a tax firm"; `industry=advisors` adds "Client service for an advisory firm". Anything unknown returns "Help me choose". Only these allowlisted values ever appear in URLs; no free text or personal data.
- `legacyHashTarget(url)` returns `/contact` plus the original query string for `#contact`, nothing for other hashes.
- Form UI: browser validation off; inline error under each invalid field, linked with `aria-describedby`; focus moves to the first invalid field; entries kept on error and on failure; the expected email reply described above the inputs; button labels from the brief ("Send my inquiry", "Get my free referral review", "Get my two messages"). Preview forms carry a small "Preview only. Use sample details. Nothing is sent." note.
- Success copy: "We received your request. We'll reply by email." Failure copy: "We couldn't send your request. Your entries are still here. Try again, or email team@recursive-solutions.com." No scheduling link anywhere.

### AI example switcher
Three native buttons with `aria-pressed`, a visible checkmark on the selected one, a polite live region for the example panel, focus stays on the pressed button. The first example renders on the server. With JavaScript off, all three examples are readable (headings or native disclosures).

## Testing Decisions

- A good test exercises the inquiry module's public functions with realistic input and asserts on returned outcomes and messages, never on internal structure. No component-render tests; the repo has no setup for them and this spec does not add one.
- Inquiry module unit tests (Vitest), one file beside the module:
  - Each kind: valid input passes; each required field missing yields an error for that field; bad email and bad URL rejected; optional fields may be omitted; honeypot filled yields success with nothing sent.
  - `submitInquiry`: preview success; `@fail.test` failure; `live` mode refuses loudly; mode defaults to preview when the flag is unset.
  - `contactContextFromParams`: each of the 15 allowlisted values; both industries; unknown, empty, multiple and hostile values fall back to "Help me choose".
  - `legacyHashTarget`: `#contact` with and without UTM parameters; other hashes and no hash return nothing.
- Existing page metadata test extended to the 8 new routes and the placeholder (title and description length limits) and asserts each is `noindex`.
- Prior art: the existing `*.unit.test.ts` files beside their modules (env status, contact details, sitemap, metadata limits).
- Browser verification (not unit tests), required before calling the preview done: axe scan and a keyboard pass on all 8 routes and the placeholder at 320, 390, 768 and 1440px; no horizontal scroll; mobile menu with keyboard and Escape; AI switcher with Space and Enter; form error, success and failure states; Contact preselection via direct entry, reload, back and forward; `/#contact` and `/#final-capture`.
- Gate: `npm run typecheck`, `npm test` and `npm run build` green.

## Out of Scope

- Any merge to `main`, any production deploy, and any change to Lucy forms, flows, campaigns or settings.
- Wiring forms to Lucy (live mode), creating the `referral-review` and `estimate-follow-up` Lucy forms, revising the `free-growth-audit` Contact Form, and the Lucy follow-up sequences (Denis).
- The remaining 30 routes: Services, Grow, Operate, Launch and their service pages, Advisors, Startups, Our work, the case-study redesign, About, Technology, Resources, Blog and articles, the assessment.
- Analytics events, consent changes, structured data, sitemap entries for new routes, the redirect map and the URL migration.
- Retiring or redirecting `/lucy`, `/lucy-v2`, `/customer-support`, `/use-cases/roadmap-tax`; removing Lucy V2 components.
- GSAP or any motion; video.
- Screen-reader testing on physical devices (VoiceOver, NVDA), forced colors and Core Web Vitals field data; these are on the brief's release checklist before production.
- The `npm audit` fixes (a separate small change on `main`).

## Further Notes

- Pushing `2027-design` to GitHub triggers a Vercel branch preview, not production. The push is Kyle's call each time.
- Denis's copy changes depart from V5.4; flag them to Jake at the first review.
- Kyle's photo: swap the initials circle when he sends one.
- Before production: confirm image rights and replace repeated stock photos, re-verify the three case-study figures and permissions (Denis leads case studies), and confirm team names and roles with Jake.
- The brief's server-side submission design (queue, idempotency, contact matching) is deferred to the wiring ticket and should reuse Lucy and the Growth Engine handler as the durable store rather than add a second handler.
- Source package and email thread: `Incoming/2026-12-17 Jake/`. Kickoff captured on the `[[RS-Website]]` vault page.
