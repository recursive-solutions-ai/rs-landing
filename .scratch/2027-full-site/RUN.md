# Run ledger: 2027-full-site

- **Goal:** build the full 2027 site for review (spec `.scratch/2027-full-site/spec.md`), tickets 01-13.
- **Run branch:** `ticket-loop/2027-full-site`
- **Base branch:** `2027-design` (from the spec's Branch line). Never `main`.
- **Stop condition:** frontier empty.
- **Checks:** `npm run typecheck`, `npm test` (via `stop-gate.py --gate`, about 6 s), then `npm run build` (authoritative). No `lint`, no `check` script. Typecheck and tests may run side by side; the build runs alone, because it rewrites `.next/types`, which typecheck reads.
- **Setup:** `npm ci --allow-git=root`, then one `npm run build`: `next-env.d.ts` is generated and ignored by git, and typecheck is red on image imports until it exists. No `.env.local` (LAUNCH.md).
- **Vault:** Recursive Solutions, `[[RS-Website]]` and `[[rs-landing-2027]]`.

## Approved at launch

`LAUNCH.md` in this folder, items 1-8, plus its hard limits.

## Sweep questions, settled by the lead from the spec and LAUNCH.md

- **A (04).** 04 deletes `/referral-review` and `/estimate-follow-up` with their forms and tests: the spec's Contact form section deletes "the two offer forms", its retired list names both pages, and LAUNCH 3 approves the deletion. Only the timing moves from 12. Links to them from industry pages may dangle until 06.
- **B (03, 07).** The brief's own titles are used as written even past 60 characters (Home, Tax); the spec applies the length limits to "the rest". The metadata test gets a commented exemption for exactly those.
- **C (01 and later).** Every final page follows the indexing switch once it is in the 2027 design, except individual blog posts, which the spec leaves unchanged. The preview is the only place this shows before launch.
- **D (09, 10).** Small labels and link arrows are design, so they go (spec "Rules for every page"). Arrows inside data ("518 → 592") stay.
- **E (12).** The internal `dev-preview/village-map` page exists only to preview a retired component, so it is deleted with it (LAUNCH 3). **For the owner to confirm**; git history keeps it.
- **04** also adds a development-only way to load a fixture form definition (13 needs it), impossible to enable in Vercel production, and keeps `/contact` fresh so a form edit in Lucy shows without a deploy.
- **12** also covers `dev-preview/landing`, which loads `free-growth-audit`; the guard leaves out the unused French dictionary (French is out of scope).
- **Order:** 03 comes before 04 and 06 (shared `inquiry.ts`, matching service boxes). `PLACEHOLDER_PATH` stays exported until its last user is gone.

## Owner's answers during the run (2026-12-23, recorded on the vault thread page)

- Structured data uses the team roles (Strategy, Operations, Technology, Engineering) and includes all four people; Services and Industries menu buttons get a small down-chevron; the link-preview image and alt text say "Your business. Our team." These are **one follow-up after this run**, on its branch, not work for tickets 11-13.
- `dev-preview/village-map` is deleted in 12 (sweep question E confirmed).

## Tickets

| # | Title | Blocked by | Lenses | Outcome |
|---|---|---|---|---|
| 01 | Shared building blocks and site rules | none | pages | done `6781ccf`. No repair. Standards, Spec, Direction, Correctness, UX, UI all PASS round 1 (UX and UI by code and curl, no browser). 5 backlog lines to design-debt.md. **Decision for the owner:** `ORG_PEOPLE` in `src/lib/seo-config.ts` publishes a second people list (CEO/COO/CTO founder titles, Kyle absent) in structured data on every page; keep those titles, or use the team roles (Strategy, Operations, Technology, Engineering)? Nits let through: disabled submit button still shifts color on hover; text-link hover underline is faint on off-white; `#final-capture` removed here rather than in 03. |
| 02 | Header and footer | 01 | pages, browser | done `c552531`. No repair. All six lenses PASS round 1 (keyboard, widths and logo click checked by the implementer in BrowserOS neo; UX and UI by code and its evidence). 4 backlog lines to design-debt.md. **Decision for the owner:** Services and Industries show no sign that they open a menu, because the spec bans icons on buttons; keep, or allow a small down-chevron there? For 13: recheck the scripts-off header (CSS changed after its only check) and the Menu panel at 375px. Links to pages that later tickets build 404 until then. |
| 03 | Homepage rebuild | 01 | pages, browser | done `8a08c22`. No repair. All six lenses PASS round 1; served copy matches brief section 4 word for word; tabs, scripts-off, widths and `#contact` checked by the implementer in BrowserOS neo. 4 backlog lines to design-debt.md. **Decision for the owner:** the generated link-preview image and its alt text still say "Modern systems for growing businesses." on every page (`SOCIAL_TAGLINE`, older than this run and not in the brief); keep it, or replace it with the new hero line? By project and Ongoing stack below 600px (the brief asks for side by side on phones only for the team photos). |
| 04 | Contact page with the Lucy contact-us form | 01, 03 | security, pages | done `9a8348a`. 1 repair (Standards hard: fallback to default form wording was not logged; Correctness bug: an unreadable number was dropped with success shown). Round 2: Standards found one em dash in a README line, fixed by the lead (one character); Spec, Direction, Correctness, Security, UX PASS; UI PASS round 1 (the repair changed no styling). 7 backlog lines to design-debt.md. A missing `VERCEL_ENV` in a production build now logs an error. See Launch checks above. Suspects left open: autofill filling the spam field, and the SDK spam screen. Industry pages link to the two deleted offer pages until 06. |
| 05 | Service pages | 01 | pages | done `b915ee9`. No repair. All six lenses PASS round 1; served copy matches brief sections 6 and 10 word for word. 3 backlog lines to design-debt.md. Two additions the brief does not list, for the team to see at review: a "Talk to our team" button in each intro, and client screenshots beside the Launch and Grow results. |
| 06 | Industries core | 01, 03 | pages | done `3a7ad42`. No repair. All six lenses PASS round 1; served copy matches brief section 7 word for word. 2 backlog lines added, resolved ones removed. The links to the two deleted offer pages are gone. The link text on the three industries boxes was drafted by the implementer (not in the brief). Links to startups, financial services and consultants 404 until 07. |
| 07 | New industry pages | 06 | pages | done `dd1177c`. No repair. All six lenses PASS round 1; served copy matches brief sections 7 and 10. 3 backlog lines to design-debt.md. For the team to see at review: client names head the result sections, and the Startups title and description were drafted (the brief gives none). |
| 08 | Blog | 01, 03 | security, pages | done `75cf313`. No repair. All seven lenses PASS round 1; build green. 6 backlog lines to design-debt.md, one resolved line removed. Suspect left open (deliberate, logged, tested): a failed database read during a homepage refresh hides "Latest from the blog" until the next good refresh, instead of keeping the last good page. Nits: changing blog page does not scroll to the top; page changes and "No posts found" are not announced to screen readers; topic descriptions still say "professional services firms". The implementer took its screenshots with a separate headless Chromium on a throwaway profile, against the owner's neo-only browser rule; neo was not touched, and later dispatches forbid it. Real posts can only be checked on the preview. |
| 09 | Our work and case studies | 01 | pages, browser | done `6ef0bb7`. No repair. All six lenses PASS round 1; the Spec reviewer compared every case-study sentence and figure with the old version itself: only the brief's edits and two small Lucy edits differ. Build green. 5 backlog lines to design-debt.md, four older ones narrowed to the Roadmap page. For the team to see at review: the Our work cards carry client screenshots and drafted link text the brief does not list. For 13: LiveCase and My Little Paris have no phone-width check yet. |
| 10 | Roadmap case study | 09 | pages | done `349d5eb`. No repair. All six lenses PASS round 1; the Spec reviewer checked the new copy against brief section 8 and every other figure against the old page. No "14 hrs" is left anywhere. Build green. 3 backlog lines to design-debt.md, one older line removed and three narrowed. For the team to see at review: the brief's "How we measured" text drops two old cautions about the search figures (the 419-query base, average position), and "Full disclosure" does not say who "I" is. For 13: five short sections in a row may look sparse, and the "One website. An ongoing operation." box holds only that line. |
| 11 | About and legal | 01 | pages | done `823b5cc`. No repair. Standards, Spec, Direction, Correctness and UX PASS round 1. UI asked for a change (backticks printed around the cookie names); the lead measured it in BrowserOS neo and they are `display: none`, so the finding was dismissed. The Spec reviewer compared the three legal pages word for word with the old ones: identical. Build green. 2 backlog lines to design-debt.md, one older line removed. Open for the owner, older than this run: the cookie policy says analytics waits for consent, but analytics loads at once (also in `DECISIONS.md`, 2026-07-10). For 13: cookie tables at phone width, and the longest surname on /about at 320px. |
| 12 | Retire old pages, redirects, guard | 02-11 | security, pages | done (SHA in the next commit). 1 repair (Standards hard: packages, a config block and dictionary keys orphaned by the deletions; Correctness: 4 gaps in the new guard test and link checker). Round 2 Standards and Correctness PASS; Spec, Direction, Security, UX and UI PASS round 1. 137 files deleted; build green; link checker: 0 broken of 1129 links on 23 pages (blog posts not covered without the database). 4 backlog lines to design-debt.md. **For the owner:** (1) seven unused packages are still installed because the permission layer refused the uninstall; the command is in the report, then drop GSAP and FontAwesome from the stack line in `CLAUDE.md`. (2) `DECISIONS.md` 2026-07-06 still records the Friction Audit lead magnet and a `/lucy` nav entry; mark them superseded? For the team: the platform landing-page template was rebuilt and no longer has the logo strip, city badge or client quotes. For 13: the 404 page, a landing page at phone width, `/customer-support`, and a possible dark flash on the 404 for dark-mode visitors. |
| 13 | Browser verification | 12 | pages, browser | |

## Notes for later tickets (from reviews)

- **02:** the footer must carry the team email; the closing section no longer does. The header button should take the shared button style and label.
- **03:** rename `PILLARS` / `Pillars` in `HomeSections.tsx` (the glossary retires the term); the closing section's `id="talk"` becomes `contact`; extract the large result figure plus label into `src/components/site/` so 05, 06 and 09 reuse it.
- **04:** extract the team portrait (photo or initials, name, role) and its 2 by 2 grid from `HomeSections.tsx` into `src/components/site/` and reuse it; 11 uses it too.
- **06:** extract the homepage service box (photo, heading, body, one link) into `src/components/site/` and reuse it for the Industries boxes. Do the same with the titled-list section and the result section now inline in `ServicePage.tsx`: "what we set up", common questions and the industry result need those shapes.
- **08:** topic pages (`/blog/topic/*`) must follow the indexing switch in both robots and sitemap; `PAGES_2027` matches exact static paths only.
- **12:** GLOSSARY "Lucy" entry still says customer-facing labels always say Lucy; qualify it as the old site.

## Launch checks for the owner (collected from reviews)

- **Vercel project setting "Automatically expose System Environment Variables" must be on** for `rs-landing`. The contact form sends only when `VERCEL_ENV` says production; with the setting off, the live form would not send (it says so on the page and logs an error). The owner's vault records it as checked and on (2026-12-23); recheck at launch.
- On the preview, let a browser autofill the contact form once and confirm the hidden spam field stays empty.
- The Growth Engine SDK has its own spam screen: a one-word, mixed-case name of 10 or more letters with a blank message is kept only as `form.spam_blocked` in the audit log, and no alert goes out. Platform behavior, not this site's code.

## Run log

- **2026-12-23, start.** Intake gate and build green.
- **2026-12-23, gate note.** With the dev server up, deleting a page leaves its generated types in `.next/dev/types`, and typecheck goes red on them alone. Remove those generated folders and re-run; it is not a code failure. Expect it again in 12.
- **2026-12-23, STOP (context).** The lead session passed its context budget after ticket 07. Nothing is broken: 01-07 are done, none parked, the tree is clean, gate and build were green at 07. **Resume point:** run `/ticket-loop` in a fresh session; it finds the worktree on `ticket-loop/2027-full-site`, runs the gate, and continues with 08, then 09 to 13. Start the dev server again first (it was stopped).
- **2026-12-23, resumed at 08.** Gate and build green on resume.
- **Working notes for the resuming lead.** Move the session into the worktree (EnterWorktree with its path) before dispatching, so agents start there. Reviewers cannot write to the log directory under the main checkout's `.git`; give them the session's own job temp folder instead. `axis-brief.md` in the log directory holds the shared two-axis reviewer brief (update its session paths). Run the build in the background while the reviews run. The lead's Vercel connection has no access to the team.
