STATUS: SAFE TO COMMIT, no blocking findings

# Independent review of the uncommitted work against `748778c`

Covers the working tree (tracked changes and untracked files) and the helper security fix inside `748778c`. Rerun here: typecheck passes, 412 tests in 30 files pass, the production build passes.

## Blocking
None.

## Not blocking, confirmed

1. **Almost nothing tests the consent wiring.** `src/components/analytics/GoogleAnalytics.tsx:39-74`, `consent-store.ts:25-56`, `src/app/[locale]/layout.tsx:46`, `src/app/[locale]/contact/page.tsx:25`, `src/components/chrome/SiteFooter.tsx:67`.
   - Failure: a later edit could load Google before consent and every check would stay green.
   - Confirmed: in a scratch copy I broke ten things one at a time, and all 412 tests still passed: script loads without consent; `contact_view` sent without consent; sent repeatedly; `TrackView` removed; withdrawing does not stop analytics; withdrawing keeps the cookies; the stored choice always reads as "all"; bar removed; Cookie settings removed; link preview tagline changed. Only the pure rule in `analytics-consent.ts` failed its tests when broken.
   - The spec rules out component-render tests, so this follows the repo's rules. The behavior works today (browser results below).
   - Fix: move the "apply this choice" step (off switch, start, cookie deletes) and the "send once" rule into plain functions and test those, or add a consent case to `scripts/browser-check/behavior.neo.js`.

2. **A withdrawal can be lost when browser storage is full.** `consent-store.ts:34-41`.
   - Failure: "all" is stored, the visitor picks "Essential only", the write fails, and the old "all" stays. Analytics stops for that page view but loads again on the next one.
   - Confirmed in the browser by filling localStorage: after choosing, stored value still `all`; after a reload the off switch was false and the Google script tag was back. Rare.
   - Fix: in the `catch`, also try `localStorage.removeItem(CONSENT_KEY)`, which works when storage is full. The visitor is then asked again.

3. **The cookie policy does not match what the site does, in three places.** `src/app/[locale]/cookies/page.tsx:67, 85-89` and the missing row.
   - "Functional cookies ... remembering form data": false. See the facts below.
   - `ge-locale`: never set while the site has one language. The proxy sets it only on multi-language paths; `/about?lang=en` and `/en/about?lang=en` returned no cookie.
   - `rs_contact_session` is not listed.
   - The first two are older text and the third is older behavior, but the page is now dated December 2026. Owner's wording decision.

4. **Any open web page can crash the browser-check helper.** `scripts/browser-check/server.mjs:42`.
   - Failure: a request for `http://127.0.0.1:5399//` makes `new URL` throw outside any `try`, and the process exits, ending a check run. No data is exposed.
   - Confirmed with `curl`: `ERR_INVALID_URL`, process gone. The line is older than the security fix.
   - Fix: parse inside a `try` and answer 400.

5. **A reopened bar stays open after another tab decides.** `consent-store.ts:9, 42`. The choice itself applies at once in both tabs; only the open bar is left over. Confirmed. Cosmetic; no fix needed.

## Suspected
None.

## Security fix in `748778c`
Holds. A save is refused (403) with no origin, `null`, `https://localhost`, `http://localhost.evil.com`, and `http://localhost:80@evil.com`; and for names with encoded path steps, a leading dot, or a `.js` or `.mjs` ending. `a/b/c.json` is saved as `c.json` inside the evidence folder. Reads cannot leave the script folder. Any site on localhost may still save, by design.

## Browser results
BrowserOS neo, production build, made-up ID `G-REVIEW1`, everything outside this machine refused by a browser rule (CSP).

| Bar OPEN, at 320 and 1440 | Layout | axe 4.14.1 | Tab and Shift+Tab |
|---|---|---|---|
| `/cookies` | no problems | 0 violations | all reached, none covered |
| `/contact` (form unavailable, no keys here) | no problems | 0 | all reached |
| `/use-cases/roadmap-tax` | no problems | 0 | all reached |
| `/nope` (404) | no problems | 0 | all reached |

At 1440 axe could not judge one contrast item on each page; I did not trace it. Both buttons measure the same size, color and weight. At 320 the cookie tables still read as tables, with column and row headings, in Chrome's accessibility tree.

| Consent case | Result |
|---|---|
| First visit, old `_ga` cookies present | cookies deleted, no Google script tag or request |
| Approve on Contact; approved on arrival | `config`, then `contact_view` once |
| Withdraw, then approve again on the page | no second event |
| Leave Contact and come back inside the site | a second event, one per visit |
| Withdraw in another tab | this tab's off switch goes on, no reload needed |
| Withdraw on a later page, then Back to a page the browser kept in memory | off switch is on |
| localStorage blocked | bar works; the choice holds across in-site navigation |

## Spec match
Every requested item is present. In the served HTML: three founders, four employees with the right roles, and the brief's line as the description on `/`, `/nope` and `/nope.xyz`. The preview image reads "Your business. Our team." The `DECISIONS.md` reasons match the spec (departure 1, stories 16 and 18), `contact-form-mode.ts`, `forms-route.ts` and the form's on-page notice. Extras are small and related: README event list, glossary entry, two false alarms fixed in the check script.

## Facts: email-link clicks and the visit ID
SDK 0.1.185, mounted as a bare `<GrowthEngineProvider>` in `src/app/layout.tsx:55`, so click tracking is on by default.

- **When:** every click on a `mailto:` link, whatever the cookie choice. Also `tel:` links and elements marked as bookings or conversions; the site's own code has none, but blog posts could hold phone links. Nothing is recorded or stored before such a click.
- **Recorded:** kind (`email`), the link's address, the page path, the visit ID and the time, in the `contact_clicks` table of the site's Turso database. Repeats of the same link within 5 seconds are dropped. The row has no IP address, browser details, name or visitor's email.
- **Visit ID:** key `rs_contact_session`, in sessionStorage, a random UUID made at the first such click. It belongs to one tab and ends when the tab closes. The SDK uses it only for these clicks.
- **Tied to a person?** Not by itself: nothing links it to a form submission or contact. Someone with database access could guess a match by time, since form submissions are stored with their own time and IP address.
- **Also:** when analytics is approved, the same click sends `generate_lead` to Google.
- **Off switch:** yes, supported: `trackContactClicks={false}` on the provider. The SDK's type notes also describe using the setting behind a consent banner, so it can follow the choice. Turning it off also stops the Google event for email links.
- **Previews:** the contact form's "send only in production" rule does not cover this route, so a click on a preview that has database keys is recorded too (from the code, `forms-route.ts:27`).
- Confirmed in the browser after "Essential only": one POST to `/api/rs/contact-click` with those fields, and the key in sessionStorage. No database was connected, so the stored row is from the SDK's code.

**"The site remembers form data" is false.** The form keeps entries only in the open page's fields. Neither the site nor the client SDK writes them to a cookie, localStorage or sessionStorage.

## Not checked
- Google's real script: that it obeys the off switch, and that events arrive.
- Cookie deletion on the real domain.
- A real screen reader, Firefox, Safari, real phones.
- The contact page with the live form, and anything needing Lucy or the database.
- 390 and 768 wide with the bar open on these four pages.

The worktree's ignored `.next` folder now holds a build with the made-up ID `G-REVIEW1`; rebuild before using it.
