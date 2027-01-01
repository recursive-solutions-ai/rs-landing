# Decisions

Settled calls for this site. `TEAM_DECISIONS.md` is the July 4, 2026 open-call list these came out of;
it stays as history. Entries below are recorded outcomes (sources: the `[[RS-Website]]` vault page and the
commits named), not new decisions. New decisions go here.

## 2026-07-06: "System" nav label retired (TEAM_DECISIONS #9)
Nav reordered to match scroll order; the header no longer labels `/lucy` "System", matching `GLOSSARY.md`. Commit `3af4727`.
**Superseded by the 2027 site (2026-12-23):** the header is Services, Industries, Our work, Blog and About, with no `/lucy` entry; `/lucy` redirects to `/services/grow`.

## 2026-07-06: Lead magnet is the Friction Audit
"Website Analysis Report" renamed to Friction Audit. Commit `3af4727`.
**Superseded by the 2027 site (2026-12-23):** there is no lead magnet; every page's one call to action is "Talk to our team", which leads to `/contact`.

## 2026-07-10: Production home is Vercel `recursive-solutions/rs-landing`, deployed from GitHub (TEAM_DECISIONS #1, #2)
Local `main` pushed to `recursive-solutions-ai/rs-landing`; the org Vercel project auto-deploys `main` to production. The `rs-landing-kyle` Vercel project was a review sandbox only. Domain is `www.recursive-solutions.com` (TEAM_DECISIONS #3); the apex redirects to `www` (checked December 1, 2026).

## 2026-07-10: English only at launch (TEAM_DECISIONS #6)
The `fr` dictionary is not wired; real French is a project, not a flag.

## 2026-07-10: Google Analytics stays on in production (TEAM_DECISIONS #4, Kyle)
The cookie-policy consent wording still does not match GA loading immediately; open as a copy fix.
**Updated 2026-12-23:** settled by the consent bar (below), once the 2027 site is live. Analytics stays on in production but loads only after a visitor approves it, which is what the policy says.

## 2026-07-10: ROI calculator concept routes deleted (TEAM_DECISIONS #11)
`/test-bot` and all seven ROI concept routes removed. Commit `263499f`.

## 2026-07-10: Privacy policy form-processor line corrected (TEAM_DECISIONS #10)
"Resend" replaced with "Business platform and CRM providers". Commit `e432c2d`.

## 2026-07-18: npm, not Bun
The repo is npm-managed (`package-lock.json`, no Bun lockfile), overriding the Bun default.

## 2026-09-30: Single git remote (Kyle)
`origin` = `recursive-solutions-ai/rs-landing` for fetch and push; the personal fork and dual-push setup are retired.

## 2026-12-21: 2027 redesign stays on `2027-design` until team review and full changeover (Kyle)
V5.4 package (Jake, `Incoming/2026-12-17 Jake/`) reorganizes the site as Grow, Operate, Launch. Work lands only on branch `2027-design`; nothing merges to `main` (every push to `main` is a live publish) until the team reviews the staging preview and the full build and changeover are approved. First deliverable is an 8-route preview; forms run in preview mode and send nothing. Denis's copy suggestions are included (management line as hero subhead, "Are you ready for the age of AI?" over the AI examples). Spec: `.scratch/2027-design/spec.md`.

## 2026-12-23: Jake's brief replaces V5.4 and Denis's copy choices; service order is Launch, Grow, Operate
Jake's December 23 brief (`Incoming/2026-12-23 Jake/recursive-2027-site-changes.md`) supersedes the V5.4 copy and structure and the Denis copy choices recorded on 2026-12-21: "Are you ready for the age of AI?", the AI line on each industry page and the "Management is time-consuming" subhead all go. The services now read Launch, Grow, Operate everywhere, not Grow, Operate, Launch. The V5.4 design system stays, and so does the rule that nothing merges to `main` before the team approves. Where the brief and `.scratch/2027-full-site/spec.md` disagree, the spec wins and lists the difference.
**Updated 2026-12-24:** the page designs, copy and structure are replaced by Jake's final design (below). The service order and the rule about `main` stay.

## 2026-12-23: Analytics waits for consent (Kyle)
A bar at the bottom of the page offers "Approve all" and "Essential only" with equal weight. Google Analytics loads, and sets cookies, only after "Approve all"; ignoring the bar counts as no. "Cookie settings" in the footer reopens it, and moving to "Essential only" stops analytics and deletes its `_ga` cookies. Expect Google Analytics to count fewer visits than before, because visitors who do not approve are not counted. The choice is kept in the browser's localStorage, not a cookie the server reads, so pages stay statically rendered. With no analytics ID set there is nothing to ask about, so neither the bar nor Cookie settings shows. Rules: `src/lib/analytics-consent.ts`.

## 2026-12-24: Jake's final design is matched exactly
Jake's approved pages (`recursive-2027-final`, December 24) replace the December 23 page designs, and win wherever the two differ. Words, sizes, colors, pictures and movement go in as they are; an idea for improving one goes to Jake, not into the code. What changed from the brief: page tops have pop-ups and light runs along the ribbons, where the brief had no movement (page tops have a pause button, and visitors who ask for less motion see none of it); Valxcore is a fifth case study; the footer link says "Terms of Service", like the page it opens. The look is in `src/app/rs-2027.css` and `src/components/rs/`. Pictures in `public/2027/` are plain `<img>` tags on purpose, so they stay as sharp as approved.

## 2026-12-24: Cookie notice with an X, for everyone (Kyle)
Replaces "Analytics waits for consent" (2026-12-23). Analytics runs from the first page and a notice with only an X says so. Opting out is "Cookie settings" in the footer, then "Essential only"; Global Privacy Control also counts as opting out. Reason: opt-in undercounts visits, and showing buttons only where the law is stricter would need the visitor's location, which was judged too much machinery. Accepted risk: visitors in California, the EU and the UK get the same notice, and it is not valid consent in the EU or UK. Not reviewed by a lawyer. Rules: `src/lib/analytics-consent.ts`.

## 2026-12-24: Email-link click recording follows the cookie choice (Kyle)
The Growth Engine SDK records clicks on email links in our own database, with a random visit ID kept in the tab, and does so by default. Here it does only while analytics may run (updated the same day for the notice above: until the visitor opts out). Reason: it stores an ID in the browser to measure behavior, which is what the bar asks about, so recording after "Essential only" would go against the choice we offer. The cost is fewer recorded clicks. Without an analytics ID there is no bar and so no approval, so nothing is recorded: a site that loses its ID also stops recording clicks. The contact form is not affected. Code: `src/components/analytics/ConsentedGrowthEngineProvider.tsx`; the cookie policy describes it.

## 2026-12-23: The privacy policy keeps its "Google connected accounts and Lucy" section
The 2027 site names Lucy nowhere else except in published blog posts, as Jake's brief asks. This section stays, wording unchanged, because it discloses how the Lucy product handles Google account data, including Google's Limited Use statement, and removing the name could make the disclosure wrong. Source: departure 1 in `.scratch/2027-full-site/spec.md`.

## 2026-12-23: The contact form sends only in production
It sends in Vercel production and nowhere else, so that reviewing a preview creates no leads, alerts or automatic replies in Lucy, and so that launch needs no extra step someone could forget, which would drop leads. Elsewhere the form checks the entries, shows the result and says on the page that nothing is sent. `CONTACT_FORM_MODE=live` turns sending on for one deliberate test on a preview: that send is real, so remove the setting afterward. `live` is the only value accepted, so no setting can quietly stop production from sending. Production is recognized by `VERCEL_ENV`, so the Vercel setting "Automatically expose System Environment Variables" must stay on. Sources: stories 16 and 18 in the same spec, `src/lib/contact-form-mode.ts`, `.env.example`.

## 2027-01-01: Old blog topic addresses redirect (Jake's request)
Nine old topic addresses that still get search visits redirect permanently to the closest new topic (`MOVED_PAGES` in `src/proxy.ts`). Any other unused topic address redirects to `/blog`, temporarily, because topics are computed from post keywords and an unused address can become a real page. When the database cannot be read, a topic page fails with a 500 instead of redirecting or answering 404, so search engines retry rather than drop a live topic. If one of the nine keywords becomes a topic again, remove it from `MOVED_PAGES`.

## Not recorded
TEAM_DECISIONS #5 (blog at launch), #7 (client logo approval), #8 (consult promise at volume), and #12 (/contact page shape) have no recorded outcome.
