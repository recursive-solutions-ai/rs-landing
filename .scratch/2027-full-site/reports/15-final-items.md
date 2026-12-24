STATUS: READY

# Final items: eight approved changes after the follow-up

All eight items are done, uncommitted on `ticket-loop/2027-full-site`, on top of the work in `14-follow-up.md`. No Lucy form was submitted and nothing was sent to Google.

## What changed
1. **Company description.** The line is "We help owners launch, grow and set up the systems that keep work moving." It comes word for word from the brief, section 4 (Hero, "Under it"; the footer and the Home description in section 10 repeat it). It is now one constant, `COMPANY_LINE` in `src/data/company.ts`, used by the structured data, the homepage, the footer and the site-wide default description. The not-found page takes that default, and so does a platform landing page without its own description.
2. **`contact_view`.** The contact page sends it once per visit, on arrival if analytics is already approved, or at the moment of approval. `TrackView` in `src/components/analytics/GoogleAnalytics.tsx` does this. Google's start-up commands moved from an inline script into `startAnalytics()` in the same file, because an event queued before them is lost; that function is tested. README: `cta_click` was never sent by anything, so it is removed from the list, and the text now says button clicks are not tracked. It gains `generate_lead`, which the Growth Engine SDK already sends to Google by itself when a form is accepted or an email link is clicked (read in the SDK's code, not triggered).
3. **Cookie policy.** `theme` row removed, date now December 2026. A search of `src` and the Growth Engine packages found nothing that writes that setting.
4. **Cookie tables.** Below 640px each cookie is a block with "Purpose" and "Duration" labels. From 640px they are ordinary tables as before. The cookie name is now a row heading.
5. **Roadmap page.** The box "One website. An ongoing operation." is gone.
6. **Roadmap page.** From 850px, Billing, Reports, More time and A team that uses AI sit two by two. "One place for client information" keeps its own row, because it is longer and holds the "Full disclosure" box. Phones stay stacked in the same order; the lines between these four now stop at the text margin instead of the screen edge.
7. **`DECISIONS.md`.** Two entries, reasons taken from the spec (departure 1; stories 16 and 18), `contact-form-mode.ts` and `.env.example`.
8. **Structured data.** Jake, Luc **and Denis** are `founder`; Kyle is not. This follows Kyle's correction of 2026-12-24, relayed by the EA during the work, and replaces the brief's "only Jake and Luc". All four stay `employee` with their roles. The mark is a `founder` field in `src/data/team.ts`; the comment and test match.

Also: two lines left `.scratch/design-debt.md`, both resolved by item 1.

## Evidence
Final code: typecheck, 412 tests in 30 files and the build pass. Link check: 0 broken of 1,152 on 23 pages, blog posts not covered without the database. No `lint` script is declared.

Browser checks ran in BrowserOS neo on a production build with the made-up ID `G-TEST`. A temporary local proxy added a browser rule (CSP) refusing every address outside this machine, so Google's script never loaded.

| `contact_view` case | Queued for Google |
|---|---|
| Approved on arrival; again after a reload | once per page load, after `config` |
| Approved on another page, then the header button to Contact | once |
| No choice | nothing |
| Then "Approve all" on the page | once |
| Reopen and approve again; or switch to "Essential only" and back | still once |
| "Essential only", and after a reload | nothing |
| Approved elsewhere, withdrawn, then Contact visited again | no new event |

| Page, at 320, 390, 768 and 1440 | Layout | axe 4.14.1 | Tab and Shift+Tab |
|---|---|---|---|
| `/cookies` | pass | 0 violations | all reached, ring visible |
| `/use-cases/roadmap-tax` | pass | 0 | all reached |
| `/contact` (form unavailable, no Lucy keys here) | pass | 0 | all reached |
| `/contact` with the sample form, development server | pass | 0 | all reached |
| Not-found page | pass | 0 | all reached |

- At 1440 axe could not judge the contrast of the "About" link in the header on each page. It is the same link ticket 13 traced to neo's own overlay covering it.
- Cookie tables at 320, 639 and 640: no wider than their box, and Chrome's accessibility tree still shows a table with column headings, row headings and cells.
- The Roadmap section links land below the header at 320 and 1440.
- The served HTML has the new description on `/`, an unknown address and an unknown address with a dot.

Item 8's correction came after the browser run. It changes only structured data; the test, typecheck, full tests, build and link check were rerun, and the built homepage shows the three founders.

Result files and screenshots are temporary, in `/tmp/claude-1000/s/703649676319/scratchpad/ev15`.

## Not checked
- An event actually arriving at Google: its script was blocked on purpose, so the proof is what the page queues for it.
- The four pages with the cookie bar open: these runs had a choice saved. `/` and `/cookies` were checked with it open in the follow-up, before the tables changed.
- A real screen reader, Firefox, Safari and real phones.
- The contact page with the live form definition.

## Noticed, not changed
- The cookie policy's "Functional cookies" paragraph says the site remembers form data. A search found no code that does.
- The Growth Engine SDK records every click on an email link in the company's own database, whatever the visitor chose in the cookie bar, and keeps a random visit ID (`rs_contact_session`, sessionStorage, gone when the tab closes). The cookie policy does not list it. This is the SDK's default and older than this work; `trackContactClicks={false}` on `GrowthEngineProvider` in `src/app/layout.tsx` turns it off.

## Questions for the owner
1. Email-link clicks (last point above): keep and list in the cookie policy, record only after approval, or turn off?

Still open from before: the package uninstall and the footer's "Legal notice" name.
