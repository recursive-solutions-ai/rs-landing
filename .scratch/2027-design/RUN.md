# Run ledger: 2027-design

- **Goal:** build the 2027 redesign preview (spec `.scratch/2027-design/spec.md`), tickets 01-09.
- **Run branch:** `ticket-loop/2027-design`
- **Base branch:** `2027-design` (from the spec's Branch line). Never `main`.
- **Stop condition:** frontier empty.
- **Checks:** `npm run typecheck`, `npm test` (via `stop-gate.py --gate`). No `lint`, no `check` script. `npm run build` is the repo's authoritative gate; implementers run it too.
- **Setup:** `npm ci --allow-git=root`. Copying `.env.local` was refused by the permission layer; the intake gate was green without it.
- **Vault:** Recursive Solutions, `[[RS-Website]]`.

## Approved at intake (the owner, 2026-12-21)

1. Ticket 01: new env flag and a new `.env.example` (default `preview`, `live` throws).
2. Ticket 02: replace the Lucy V2 top bar and footer site-wide, on this branch only.
3. Tickets 03/06/07/08: copy taken from the V5.4 prototype in `Incoming/2026-12-17 Jake/`; where ambiguous, use the prototype's rendered text and note the choice in the report.
4. Ticket 03: hero contrast measured (axe or computed); 4.5:1 or better passes; below that, add an overlay or scrim and note it.
5. Ticket 09: fix axe violations that need no design change; ones needing a color change are listed as design questions in the report and do not block the ticket.
6. Ticket 09: launch BrowserOS neo when reached; `memcap` is not installed on this machine, so the dev server runs uncapped.

## Tickets

| # | Title | Blocked by | Lenses | Outcome |
|---|---|---|---|---|
| 01 | Inquiry module (preview mode) | none | security | done `1f98051`. 1 repair (Direction fix-now: honeypot moved into `validateInquiry`; typed error keys). Security PASS x2. 4 backlog lines to design-debt.md. Nits let through: duplicated preprocess lambda (may be fixed), `group` restates value prefix, `HELP_ME_CHOOSE=''` sentinel, wide input types. Note for 03: `legacyHashTarget` needs an absolute URL (`window.location.href`). Note for later: GLOSSARY "Pillar" means the old five; 2027 calls Grow/Operate/Launch pillars. Captured to RS-Website. |
| 02 | 2027 theme, new chrome, placeholder page | none | pages | done `5538006`. No repair. All five lenses PASS round 1 (ui/ux could not drive an interactive browser: ux read code + curl, ui used Playwright screenshots). 5 backlog lines to design-debt.md. **Decision for the owner (pre-cutover):** footer per V5.4 drops Legal notice, Cookie policy, team email; `/legal` and `/cookies` unlinked from chrome. Nits let through: `aria-current` also on `/use-cases/*` and `/blog/*`; sticky header changes legacy layouts; `/fr` chrome is English; mobile menu not reset on resize; "About" wraps at 390px; empty `#top` div; extra theme status colors. Temporary until 03/06: `/industries` 404, doubled top gap on legacy home. Captured to RS-Website. |
| 03 | Homepage (all sections except AI examples) | 01, 02 | pages | done `95cb398`. No repair. UX `VERDICT: CHANGES` (hero Grow/Operate/Launch jump links go to `/coming-soon`, wanted `#grow` anchors) **overridden by the lead**: the V5.4 prototype's hero links are `href="#/grow"` route links (Direction checked), and spec line 90 sends Grow/Operate/Launch to the placeholder; intake rule 3 makes the prototype the source. Worth a word with Jake at review. UI, Standards, Spec, Direction PASS. Hero contrast worst case 7.39:1 (implementer's measure). Images: 4 Pexels photos per spec, sources in `src/components/home/images/SOURCES.md`, replace before production. **Decision for the owner:** old `/contact` (`ContactPageView.tsx:62-68`) still says "Drop it here" linking `/#final-capture`, which is now a text line, not a URL field; ticket 05 replaces `/contact`, so its review must confirm the stale link is gone. Scope notes: team roles for Jake/Luc/Denis from the prototype's About page (confirm with Jake); `#final-capture` wording drafted by the implementer; `legacyHashTarget` extended for `/#contact?query`. 4 backlog lines. Captured to RS-Website. |
| 04 | AI examples section | 03 | pages | done `6349fdf`. 1 repair (Direction fix-now: switcher takes one `examples` list instead of parallel `labels`/`panels`; live region polite only after hydration). Round 2: two-axis PASS, UX PASS; UI PASS round 1. **Decision for the owner:** the spec's body copy ends "Choose an example to see how it works.", but with JS off there are no buttons (all three examples stack); accept, or show that sentence only after hydration. Nits let through: switcher has no unit test; section height shrinks at hydration (below the fold, accepted by spec); link arrow `→` replaces prototype `↓`. 2 backlog lines. Panel links to `/estimate-follow-up`, `/referral-review`, `/industries/tax` 404 until 06/07/08. Ticket 09 to confirm with a real browser that hydration announces nothing. Captured to RS-Website. |
| 05 | Contact page and form | 01, 02 | security, pages | done `97a356b`. 1 repair (Direction fix-now: shared `InquiryForm` shell in `src/components/inquiry/` owns form, honeypot, preview note, button, status, with field names typed to the kind's data; default option picked by value; group list exported from `inquiry.ts`). Round 2: two-axis, UX, security PASS; UI PASS round 1. Stale "Drop it here" link confirmed gone. **Decision for the owner:** a refused `live` mode or bad flag shows the ordinary failure copy ("Try again"), which can never succeed; choose a non-retry message or not rendering the form. Nits let through: reply line "You'll get an email confirmation" is prototype copy though preview sends nothing; no pending label on submit; `bg-white` instead of theme token; hard-coded radii. 3 backlog lines (incl. orphaned old contact components). Tickets 06/07 should reuse `InquiryForm`. Captured to RS-Website. |
| 06 | Industries hub, Contractors page, Estimate follow-up offer | 02, 05 | security, pages | done. No repair. All six lenses PASS round 1. `IndustryPage` seam (intro, three-task situation, closing band) for 07/08; estimate form reuses `InquiryForm`. Hub links to `/industries/professional-services` and `/industries/tax` 404 until 07/08 in this run (do not push a preview between them). Prototype-led choices: "Entrepreneurs & startups" card title, prototype card order, form heading "Get my two messages". No axe run yet (owed by 09). Meta descriptions drafted by the implementer. Taste notes: hub intro right-side space, closing band button far from copy on desktop. 2 backlog lines. Captured to RS-Website. |
| 07 | Professional services page, Referral review offer | 06 | security, pages | |
| 08 | Tax and accounting page | 05, 06 | pages | |
| 09 | Browser verification of the full preview | 03-08 | pages | |

## Run log
