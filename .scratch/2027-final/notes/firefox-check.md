# 2027 site: Firefox check

December 28, 2026. Check only, no source file changed.

**Verdict:** the site works in Firefox. Every page loaded and every behavior passed. The one clearly
visible problem is layout: many page headings wrap differently and several end on a single word.

## What was tested

- Vercel preview of `2027-design` at `0c0582a` (the deployment status for that commit is success),
  reached through a read-only relay on 127.0.0.1 that fetched with `vercel curl`. The relay forwarded
  GET and HEAD only. No form was submitted.
- Playwright 1.66.1 with its own Firefox build, **162.0.1** (patched, not the release Firefox), headless,
  Linux. Compared with Playwright's Chromium 151.0.7922.34.
- 26 pages at 1440x900 and 390x844: home, about, contact, our-work, industries and its six pages, three
  service pages, five case studies, blog, one post (`how-to-follow-up-quote-decision-date`), one topic
  (`using-ai`), privacy, cookies, legal, and a missing address.

## Firefox faults, ranked

### 1. Headings with a teal italic part do not balance (visible)

These headings have `text-wrap: balance`. Chromium honors it; Firefox lays these out as if it were not
there. Seen in two separate runs.

| Page | Width | Firefox | Chromium |
|---|---|---|---|
| /industries/consultants | 1440, 390 | Get from a good / first call to signed / work. | Get from a / good first call / to signed work. |
| /services/launch | 1440, 390 | Start with / everything in / place. | Start with / everything / in place. |
| /blog | 1440 | Practical / guides for small / businesses. | Practical / guides for / small businesses. |
| /use-cases/my-little-paris | 1440, 390 | ... More ways to be / found. | ... More ways / to be found. |
| /services/operate | 390 | Set up the work so / it doesn't depend / on you. | Set up the work / so it doesn't / depend on you. |
| /use-cases/valxcore | 1440, 390 | Years of / experience. A / new business. | Years of / experience. / A new business. |
| /contact | 1440, 390 | Tell us what's on / your plate. | Tell us what's / on your plate. |
| /industries/startups | 390 | Be ready for your / first client. | Be ready for / your first client. |
| /about | 1440 | A small team / that builds it / with you. | A small team / that builds / it with you. |
| / (h2) | 390 | Two ways to work / with us. | Two ways to / work with us. |

Cause, as far as traced: on the consultants `h1`, a copy with plain text balances in Firefox, the same
copy with the `<em>` does not. So the `<em>` (an inline element in another font) is what stops it.
The `h1` and `h2` styles are in `src/components/rs/styles.ts`. No fix was tried.

### 2. Paragraph, list and card-title wrapping differs (cosmetic)

`.rs-site :is(p, li, span, h3) { text-wrap: pretty }` (`src/app/rs-2027.css`) is not supported by this
Firefox (`CSS.supports` is false). Some lines break differently, and pages differ in height by a few
pixels (privacy by 29). Nothing is clipped or overflows.

### 3. A focused card can stay partly behind the cookie notice (minor)

Home, 390 wide, cookie notice open: tabbing to the third blog card ("Connecting Service Workflows")
leaves its lower half and title behind the notice. Chromium scrolls it fully into view. Reproduced three
times. Part of the card and its focus ring stay visible.

## Behaviors (Firefox, all pass)

| Behavior | Width | Result |
|---|---|---|
| Services and Industries menus: hover, click, pointer travel into panel, leave, outside click | 1440 | pass |
| Menus by keyboard: Enter, Space, Tab in, Escape with focus back, tab out | 1440 | pass |
| Menu link navigates and closes the menu | 1440 | pass |
| Phone menu: open, close, both groups, scroll to last button, keyboard, link closes it | 390 | pass |
| Cookie notice X; stays dismissed after reload, other page, new tab | 1440, 390 | pass |
| Footer "Cookie settings": opens choices, focus moves to bar and back, keyboard | 1440, 390 | pass |
| Hero pause button: stops and restarts the movement, label changes (10 pages with a button) | 1440 | pass |
| Visible keyboard focus: home, blog, contact, industries/tax (home also at 390) | 1440, 390 | pass, see fault 3 |
| Empty contact form shows errors and moves focus, no non-GET request | 1440 | pass |
| Sticky header after scrolling | 1440, 390 | pass |
| Light on ribbons starts when scrolled into view (48 of 48) | 1440 | pass |

## Pages

- All 52 loads returned 200, or 404 for the missing address.
- No uncaught exceptions and no Firefox console errors. Warnings left after removing blocked analytics:
  unused-preload only, which Chromium shows too.
- No horizontal overflow at either width.
- No broken images other than the known one (403 upstream, 502 from the image optimizer). Images that
  showed pending or blank in fast scripted screenshots (both browsers) loaded on a slower pass.
- Fonts, gradients, ribbon curves, clip paths, header and spacing look the same as Chromium apart from
  the wrapping above (side-by-side screenshots, all 26 pages at both widths, scaled down).

## Not from the site

- Analytics (`googletagmanager`) was blocked, so its "failed request" is ours.
- The preview's Vercel toolbar (`vercel.live`) adds a focus stop with no ring. It was blocked and the
  focus checks rerun.

## Not checked

- Release Firefox, Firefox on Windows or macOS (font rendering), Firefox for Android, a real touch screen
  (390 was a narrow desktop window with a mouse).
- Real form submission, analytics firing, `/customer-support`, other blog posts and topics, other
  languages, blog search and page buttons, reduced motion, the tab and step buttons inside pages.
