STATUS: READY

# Review fixes: five approved items after the independent review

All five items are done, uncommitted on `ticket-loop/2027-full-site`. No Lucy form was submitted and nothing was sent to Google.

## What changed
1. **Email-link clicks follow the cookie choice.** New `src/components/analytics/ConsentedGrowthEngineProvider.tsx` wraps the SDK's provider and is used in `src/app/layout.tsx`. It passes `trackContactClicks` as true only for "Approve all".
   - In SDK 0.1.185 the setting is a dependency of the effect that adds the click listener, and the effect's cleanup removes it, so changing it at runtime works. The browser runs confirm it.
   - "Not approved" (no choice, "Essential only", withdrawal) also deletes `rs_contact_session`, in every open tab.
   - Without an analytics ID, recording is always off. Stated in `README.md`, `.env.example` and `DECISIONS.md`.
2. **Cookie policy.** See the final text below. The `ge-locale` row and the whole "Functional cookies" part are gone; it was an unnumbered subheading, so no numbering or reference changed. Only `src/proxy.ts` sets `ge-locale`, and only on a site with more than one language; no page or SDK code does.
3. **Lost withdrawal** (`consent-store.ts`). When the choice cannot be saved, the older one is removed, so the visitor is asked again. Also fixed, same cause: an approval one tab could not save hid a later withdrawal made in another tab. Both tests failed first.
4. **Tests.** The decisions are now plain functions in `GoogleAnalytics.tsx` (`analyticsScript`, `applyChoice`, `sendOnceApproved`) and `consent-store.ts` (`readChoice`, `subscribe`), with tests. New `consent` check in `scripts/browser-check/behavior.neo.js`: 18 steps, two tabs, about 25 seconds.
5. **Helper** (`server.mjs`). A malformed address gets a 400. The origin and file-name rules are unchanged and now have tests, which start the real helper on a free port (`BROWSER_CHECK_PORT`, used only there). The crash test failed first.

Docs: one new `DECISIONS.md` entry, small corrections in `README.md`, `GLOSSARY.md` and `.env.example`.

## Final cookie policy text
Essential cookies: one row left, `cookie-consent`, unchanged.

Analytics cookies, new paragraph after the existing one:
> If you choose "Approve all", we also record clicks on email links: the link, the page, the time and a random ID.

New row:
> `rs_contact_session` | Random ID that groups clicks on email links in one tab | Until you close the tab (sessionStorage)

Removed: the `ge-locale` row, and "Functional cookies: These cookies enable enhanced functionality and personalization, such as remembering form data you have previously entered."

## Evidence
Typecheck, 426 tests in 32 files and the build pass. Link check: 0 broken of 1,152 on 23 pages, blog posts not covered. The pages that were static still are. No `lint` script is declared.

Browser runs used BrowserOS neo on production builds with the made-up ID `G-TEST`, behind a local proxy whose browser rule (CSP) refuses every outside address.

| Email link clicked with a real key press | Click request | `rs_contact_session` |
|---|---|---|
| No choice | none | none |
| "Essential only" | none | none |
| "Approve all" on the page | one | created |
| Withdrawn on the page | none | removed |
| Approved again | one | created |
| Withdrawn in another tab | none | removed here too |
| Approved in another tab | one | created |
| Approved on arrival | one | created |
| Withdrawn elsewhere, then Back to a page the browser kept in memory | none | removed |
| Withdrawn with storage full, then the next page | none, and the bar asks again | none |
| No analytics ID (final build), even with "all" saved | none | none |

The page was never reloaded or rebuilt during the choices in two tabs. The requests were counted and answered inside the page, so no database was involved.

`/cookies` at 320, 390, 768 and 1440, bar closed and open: layout passes, axe 4.14.1 finds 0 violations, Tab and Shift+Tab reach every control. At 1440 axe could not judge the header's "About" link, as in the earlier reports.

The sample contact form passes its error, failure and success steps with no choice, "Essential only" and "Approve all". In the first "Essential only" run one step failed: the SDK's own version check (`/api/rs/sdk-status`) arrived late, while the development server was still compiling, and was counted as a stray request. The repeat passed.

## The review's ten breakages, repeated in a scratch copy
| Breakage | Tests | Browser check |
|---|---|---|
| 1. Script loads without consent | caught in the rule, **not** in the component | caught, both |
| 2. `contact_view` sent without consent | caught in the rule, **not** in the component | caught, both |
| 3. `contact_view` sent repeatedly | caught | caught |
| 4. `TrackView` removed | **not caught** | caught |
| 5. Withdrawing does not stop analytics | caught in the rule, **not** when the component stops calling it | caught, both |
| 6. Withdrawing keeps the cookies | caught | caught |
| 7. Stored choice always reads as "all" | caught | caught |
| 8. Bar removed | **not caught** | caught |
| 9. Cookie settings removed | **not caught** | caught |
| 10. Preview tagline changed | caught | not covered |
| Added: clicks always recorded | **not caught** | caught |
| Added: click ID kept after withdrawal | caught | caught |

So all ten are caught by something, but `npm test` alone still misses 4, 8, 9, always-on click recording, and components that ignore the rules. Those need the browser check, which nothing runs automatically; `README.md` says when to run it. The homepage's preview image has the tagline typed separately in `src/app/api/og/route.tsx`, and no test covers that copy.

## Not checked
- A click row arriving in the real database, and the live form.
- Google's real script; Firefox, Safari, real phones, a screen reader.
- Whether Vercel has `ADDITIONAL_LANGUAGES` set. If it does, `ge-locale` can be set and its row was right.

## Noticed, not changed
- **Privacy policy, retention (section 5).** It says analytics data is kept for the analytics provider's standard period. Click records are in our own database, and I found no limit in this repo. Nothing else conflicts.
- After "Approve all" the SDK also records clicks on phone links. The site's own pages have none, but a blog post or landing page could. The cookie policy mentions only email links, as asked.
- If this check is ever run on a site that wrongly loads Google before approval, that one request for the made-up ID gets out unless a blocking proxy is used, as here.

## Housekeeping
The last build has no analytics ID, and `.next` holds no made-up one; I deleted `.next/dev`, my development server's output, for that reason. My servers are stopped and my browser tabs closed. The scratch copy and result files are in `/tmp/claude-1000/s/703649676319/scratchpad/f17`. One combined setup command for the scratch copy was refused by the permission layer; I did the steps separately, without its delete commands.

## Questions for the owner
1. How long should click records be kept, and should the privacy policy say so?
2. Should the cookie policy say "email and phone links", to cover future blog posts and landing pages?
