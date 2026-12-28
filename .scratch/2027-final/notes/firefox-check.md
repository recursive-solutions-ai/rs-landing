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

---

# Fixes, December 28, 2026

Local production builds before and after, Playwright 1.66.1, Firefox 162.0.1 and Chromium 161.0.8219.4,
26 pages at 1440, 820 and 390 (78 views), reduced motion on. Uncommitted when written.

## Fault 1 (headings): fixed on 7 of the 10 pages, one CSS rule

**Cause, corrected.** Not the `<em>` markup: an `<em>` in the heading's own font balances. The serif font makes
its line 0.5 to 1.5px taller, and in testing Firefox balanced only when the balanced heading had the same
height as the unbalanced one. With the serif words on fewer or more lines the height changes, so it gave up.
(Inferred from measurements, not from Firefox source.)

**Fix.** `src/app/rs-2027.css`: `line-height: 0` on `em` in `h1`/`h2`, inside
`@supports (-moz-appearance: none)`, which Firefox passes and Chromium does not. It is gated because without
the gate the tested Chromium h1s get 2px shorter at 1440. In Firefox, headings with an `em` get 0.5 to 3px shorter.

| Page | Width | Firefox before | Firefox after (same as Chromium) |
|---|---|---|---|
| /industries/consultants | 1440, 390 | Get from a good / first call to signed / work. | Get from a / good first call / to signed work. |
| /services/launch | 1440, 390 | Start with / everything in / place. | Start with / everything / in place. |
| /blog | 1440 | Practical / guides for small / businesses. | Practical / guides for / small businesses. |
| /contact | 1440, 390 | Tell us what's on / your plate. | Tell us what's / on your plate. |
| /services/operate | 390 | Set up the work so / it doesn't depend / on you. | Set up the work / so it doesn't / depend on you. |
| /services/operate | 820 | Set up the work so it doesn't depend / on you. | Set up the work so it / doesn't depend on you. |
| /industries/startups | 390 | Be ready for your / first client. | Be ready for / your first client. |
| / (h2) | 390 | Two ways to work / with us. | Two ways to / work with us. |
| /use-cases/roadmap-tax | 820 | Everyone working from the / same information. | Everyone working from / the same information. |

**Not changed, different cause.** Firefox balances by narrowing every line equally, so one long line stops
it. Chromium weighs each line. These wrap the same in Firefox with the `em` in the heading's own font, or
nearly so (my-little-paris would end "be found."):

| Page | Width | Firefox | Chromium |
|---|---|---|---|
| /use-cases/my-little-paris | 1440, 390 | A local favorite. / More ways to be / found. | ... More ways / to be found. |
| /use-cases/valxcore | 1440, 390 | Years of / experience. A / new business. | Years of / experience. / A new business. |
| /about | 1440 | A small team / that builds it / with you. | A small team / that builds / it with you. |

Option, tried in the browser only: non-breaking spaces in those three headings, a per-page edit with no wording
change. Chromium lines stayed the same at all three widths.
- valxcore `A&nbsp;new&nbsp;business.` and about `builds it&nbsp;with&nbsp;you.`: Firefox then matches Chromium.
- my-little-paris `More ways to be&nbsp;found.`: Firefox ends "be found." Do not also join "to": that
  changes Chromium at 390.

Four `h2`s without an `em` also differ from Chromium for this reason. Only one ends on a single word:
/services/operate 1440, "Start with a software / audit." Not in the original list, not touched.

**Chromium.** 0 of 879 headings (h1 to h3) changed in lines or height. All 78 full-page screenshots are
pixel-identical to at least one of two "before" runs. Runs of the same build differ from each other in up
to 9 views, so each view was accepted against either one.

## Fault 3 (card behind the cookie notice): not fixed, no clean CSS fix

**Cause.** The notice already sets `scroll-padding-bottom` to its height, and Firefox respects it. But on Tab,
Firefox scrolls only when the element is completely out of view. A card with any part showing stays put.
Chromium scrolls it fully into view. Firefox does the same at the window's edge with the notice closed.

Tried on the third card at 30 scroll positions, 390 wide:

| Option | Result |
|---|---|
| Negative `scroll-margin-top` (-150, -240, -9999px) | No help. Changes where Firefox lands, not whether it scrolls. |
| `scroll-padding-bottom: 235px` | Title still hidden at some positions. |
| `scroll-padding-bottom: 380px` | Works at 844 tall, but reserves almost half the screen, so other focus stops would jump too. |
| Listener: on `focusin`, if `:focus-visible`, `scrollIntoView({ block: 'nearest' })` | Works at every position, within 1px of Chromium. Chromium's own tab stops did not move. |

The listener is about three lines in the effect in `ConsentBar.tsx` that already sets the scroll padding, and
would go away with the notice. It was left out because the brief preferred CSS over JavaScript. Tested only as
an injected script on `/` at 390.

Anchor (`/privacy#google-data`) and sticky header: correct in both browsers at 1440 and 390, with the notice
open and after closing it. Closing it clears the scroll padding.

## Checks

Typecheck passes, 431 tests in 31 files pass, build passes. No test added: the repo has no browser test seam.

---

# Kyle's decisions on the open items, December 28, 2026

1. **Add the non-breaking spaces to the three remaining headings.** Done, below. Replaces "Not changed" above.
2. **Skip the focus listener for the cookie notice.** Fault 3 stays as is: in Firefox a half-visible card is not
   scrolled clear of the notice. The tested listener is described above if it is ever wanted.

| File | Heading part |
|---|---|
| `src/app/[locale]/about/page.tsx:43` | `builds it&nbsp;with&nbsp;you.` |
| `src/app/[locale]/use-cases/valxcore/page.tsx:29` | `A&nbsp;new&nbsp;business.` (the second one was already there) |
| `src/app/[locale]/use-cases/my-little-paris/page.tsx:30` | `More ways to be&nbsp;found.` |

Wording unchanged. Each string is used only in its heading, not in titles, metadata, structured data or tests.

| Page | Width | Firefox before | Firefox after |
|---|---|---|---|
| /about | 1440, 320 | A small team / that builds it / with you. | A small team / that builds / it with you. |
| /about | 820, 390 | unchanged | one line; A small team that / builds it with you. |
| /use-cases/valxcore | 1440, 390, 320 | Years of / experience. A / new business. | Years of / experience. / A new business. |
| /use-cases/valxcore | 820 | unchanged | one line |
| /use-cases/my-little-paris | 1440, 390 | A local favorite. / More ways to be / found. | A local favorite. / More ways to / be found. |
| /use-cases/my-little-paris | 820, 320 | unchanged | one line; A local / favorite. / More ways / to be found. |

Firefox now matches Chromium on all of these except my-little-paris at 1440 and 390, where Chromium has
"More ways / to be found."

Chromium: same lines at all four widths, and all 12 full-page screenshots pixel-identical before and after.
No horizontal overflow in either browser at any width, and the headings fit at 320 in the screenshots.
Typecheck passes, 431 tests in 31 files pass, build passes.
