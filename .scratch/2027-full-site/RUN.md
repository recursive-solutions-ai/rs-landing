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

## Tickets

| # | Title | Blocked by | Lenses | Outcome |
|---|---|---|---|---|
| 01 | Shared building blocks and site rules | none | pages | |
| 02 | Header and footer | 01 | pages, browser | |
| 03 | Homepage rebuild | 01 | pages, browser | |
| 04 | Contact page with the Lucy contact-us form | 01, 03 | security, pages | |
| 05 | Service pages | 01 | pages | |
| 06 | Industries core | 01, 03 | pages | |
| 07 | New industry pages | 06 | pages | |
| 08 | Blog | 01, 03 | security, pages | |
| 09 | Our work and case studies | 01 | pages, browser | |
| 10 | Roadmap case study | 09 | pages | |
| 11 | About and legal | 01 | pages | |
| 12 | Retire old pages, redirects, guard | 02-11 | security, pages | |
| 13 | Browser verification | 12 | pages, browser | |

## Run log

- **2026-12-23, start.** Intake gate and build green.
