STATUS: READY, with item 5 refused

# Follow-up: six items after the 13-ticket run

Five items are done. The package uninstall (item 5) was refused by the permission layer. Everything is uncommitted on `ticket-loop/2027-full-site`. Nothing was sent to Lucy.

## What changed
1. **Structured data.** `ORG_PEOPLE` is now built from `src/data/team.ts`, so it cannot drift. All four people appear by full name with Strategy, Operations, Technology and Engineering. **One change beyond the request:** they are listed as `employee`, not `founder`. The vault names three founders (Jake, Luc, Denis), so `founder` would have made a false claim about Kyle. New test: `src/lib/seo-config.unit.test.ts`.
2. **Header.** A small down-chevron, hidden from screen readers, on the Services and Industries buttons. Those buttons exist only from 1050px up; in the Menu panel the two names are plain text over an open list, so they have none. The site rules test needed no exception, because it reads text and not drawings. A comment in `SiteHeader.tsx` records the approval.
3. **Link preview.** The image and its alt text say "Your business. Our team."
4. **Consent bar.** Rules in `src/lib/analytics-consent.ts` (tested), browser parts in `src/components/analytics/`.
   - The choice is stored in localStorage as `cookie-consent`. It applies to other open tabs at once.
   - The keyboard reaches the bar right after the skip link. The page gets extra room at the end, so the footer scrolls clear of the bar.
   - Until a visitor approves, any `_ga` cookies already in the browser are deleted. This also clears the ones today's live site set without asking.
   - **No analytics ID:** neither the bar nor "Cookie settings" shows. To see them locally: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST npm run dev` (in `README.md`).
   - Cookie policy: one line on Cookie settings, one table row for `cookie-consent`.
5. **Packages: not done.** `npm uninstall` with the exact command from `12.md` was denied once and not tried another way. A search found no import of the seven. `package.json`, the lockfile and the stack line in `CLAUDE.md` are unchanged, and that line is still true.
6. **`DECISIONS.md`.** Both 2026-07-06 entries are marked superseded with their text kept, the 2026-07-10 analytics entry is updated, and the consent bar is recorded.

Also touched: `README.md`, `.env.example` and `GLOSSARY.md` describe the bar; the resolved `ORG_PEOPLE` line left `design-debt.md`; `scripts/browser-check/page-checks.js` had two false alarms fixed (it read the chevron as a second line of text, and the bar over the page as overlapping text).

## Evidence
- Typecheck, 407 tests and the build pass. Link check: 0 broken of 1,129 on 23 pages, blog posts not covered. The pages that were static still are.
- Browser checks ran in BrowserOS neo on a production build with the ID `G-TEST`, on port 5310.

| Check | Result |
|---|---|
| Header at 320, 390, 768, 1440 (and 1050, where the drop-downs start) | one row, 65px, no sideways scroll |
| Drop-downs at 1440; Menu panel at 320, 390, 768 | all steps pass by keyboard |
| axe 4.14.1 on `/`, `/cookies`, `/services/launch`, bar open and closed, four widths | 0 violations |
| Tab and Shift+Tab with the bar open, `/` and `/cookies`, 320 and 1440 | every control reached, none covered |
| Before a choice, after "Essential only", and after reloading | no request to Google, no `_ga` cookie |
| "Approve all" | analytics loads, `_ga` cookies set; after a reload the same visitor cookie is kept |
| "Approve all" to "Essential only" | cookies gone; no further hit in 6 s, with an event and a history change sent |
| Reload after either choice | bar never in the page, sampled about 600 times over 2.5 s |
| Cookie settings by keyboard | focus moves to the bar, then back to Cookie settings |
| End of page at 320 with the bar open | footer ends where the bar starts |
| 320 by 256 (a phone-size view at 400% zoom) | the bar scrolls inside; a focused button is visible |

The first version of the bar was sticky, and tabbing into it scrolled the page by over 1,000px. It is now fixed in place, and the page no longer moves.

Approving with `G-TEST` contacted Google: the tag loaded and page views were sent for that made-up ID. No real ID was used.

Result files and screenshots are temporary, in `/tmp/claude-1000/s/703649676319/scratchpad/evidence`. The `bar-open-*` files are from before the checker fix; `bar-open2-*` replaced them.

## Not checked
- A screen reader, Firefox, Safari and real phones.
- Deleting cookies on the real domain. Unit tests cover the parent-domain logic; the browser run was on localhost only.
- A browser that blocks localStorage. The code then keeps the choice for that page view only and logs a warning.
- Whether the Vercel preview has an analytics ID. If not, Jake will not see the bar there.
- `scripts/browser-check/README.md`, named in the brief, does not exist; the section in the root `README.md` was used.

## Questions for the owner
1. Item 5: allow the uninstall, or run the command in `12.md` yourself? The `CLAUDE.md` line follows it.
2. Structured data: keep all four as `employee`, or also mark Jake, Luc and Denis as `founder`?
3. The cookie policy still says "Last updated: March 2026", and still lists the unused `theme` setting. Change either? Only the two approved additions were made.
