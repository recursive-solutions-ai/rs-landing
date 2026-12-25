# 2027 final design: integration report

December 24, 2026. Branch `2027-final` from `2027-design` at `69deb6e`. Nothing committed, pushed or deployed.

**Result:** the built site matches all 20 approved pages at 1440, 768 and 390 wide, apart from the differences Jake lists, the live blog content and the skip link. **One step is left:** two unused folders and two files are still in the project, because the safety hook refused the delete.

## Changed

- `site-code/` copied over unchanged. The unpacked folder in `Incoming/`, the zip inside the email and the copy used all hold the same 161 files.
- Deleted: `blog/BlogList.tsx`, `industries/IndustryPage.tsx`, `services/ServicePage.tsx` (all under `src/components/`).
- **Not deleted yet:** `src/components/case-study/`, `src/components/home/`, `src/components/site/LinkBoxes.tsx`, `src/components/site/TeamGrid.tsx`. No page imports them. The hook blocks recursive deletes and says to give the owner the command. The two files must go with `home/`, which imports them. **Local bash (Omarchy), `cd ~/Code/Recursive/Projects/rs-landing`:**

  ```bash
  rm -r src/components/case-study src/components/home && rm src/components/site/LinkBoxes.tsx src/components/site/TeamGrid.tsx
  ```

### Fix
- `tsconfig.json` and `vitest.config.ts` now skip `Incoming/`. The December 24 delivery is unpacked there, and its copy of `src/` caused 12 type errors and 19 test failures. If that folder were committed, the type check in a build would fail too.

### Docs
- `DECISIONS.md`: a new entry for the final design (movement, Valxcore, Terms of Service, plain `<img>`), and a note on the December 23 entry it replaces.
- `GLOSSARY.md`: the section lists for service and industry pages.
- `CLAUDE.md`: no change needed.

## Checks

| Check | Project now | Copy with every listed file deleted |
|---|---|---|
| Typecheck | pass | pass |
| Tests | 434 pass | **431 pass** |
| Build | pass, 180 pages, real blog posts | pass, no database |

- 431 is Jake's number. The other three tests are in `case-study/story.unit.test.ts`.
- `scripts/check-links.mjs`, run on the project build: 0 broken of 10,500 links on 187 pages.

## Compared with the approved pages

Chromium, 20 pages at 3 widths, by script: every visible text and its position, size and color; links; pictures; page title and description; pixels. All 60 pairs were also looked at side by side, scaled down.

- **14 pages** have the same text positions and page height at all three widths. Pixel differences there are at most 0.25% of a page: blog-card pictures and text edges.
- **Four pages with a breadcrumb** (tax, financial services, consultants, professional services) match too. The spaces around the "/" are grouped differently in the code, with no visible change.
- **Contact** is the same once the "Preview only" line is hidden: 0 pixels at 1440 and 390, 956 pixels at 768 (not traced, same height). Lucy's real form has the same choices, placeholders and button as the approved page.
- **Movement:** every animation has the same name, timing and target on all 20 pages at all three widths.

Differences found:
1. Listed by Jake: page buttons under the blog cards, "Preview only", and blog picture compression.
2. `/blog`: the last three of the nine cards are other posts, because the page shows the real newest ones. One title has a straight apostrophe where the approved page has a curly one.
3. The skip link is styled differently. It shows only on keyboard focus.

**The first run looked worse, and that was the test setup.** Headless Chrome on Linux rounded letter widths, which moved some line breaks. With font hinting off, both pages measure the same. A real screen may still break an occasional line differently.

## What Jake could not check

Passed at 1440 and 390 unless noted:
- Real posts: homepage, `/blog` (150 cards, 17 pages), all ten topic pages and one post. The longest title (100 characters) fits. Search, empty search and page buttons work.
- Cookie notice, "Cookie settings", "Essential only" (analytics off, choice stored).
- Contact form: empty and bad-email errors, failure message, thank-you. The code returns before sending outside production, and the test browser blocked every non-GET request. None was attempted.
- Reduced motion (six pages). Pause and play (four pages, 1440). Phone menu (390). Drop-down menus by mouse and keyboard (1440). Tabs and example steps (1440). Menu without JavaScript (1440).
- axe: 0 violations on 20 of 21 pages at both widths. On the not-found page at 390 it reported a missing page title; the title was there on three later loads at 1440, so this is probably timing. Not rerun at 390.

## Looks wrong, not changed

1. **One broken blog picture:** "Stop Buying AI Tools. You Need a Team That Runs It For You". Its file in storage answers 403, so the card shows a broken-image icon on `/blog` and two topic pages. Fix the picture in Lucy. Every post has a picture set, so a post with none could not be tried.
2. **`scripts/browser-check/` is out of date.** Its menu and day-example checks look for parts of the old pages (`#site-nav`, `#site-menu-button`, `#home-day-panel`), and its form check expects the old thank-you. Update it before the next use. It was not run.
3. `.scratch/design-debt.md` still lists items about the deleted files.
4. `.env.example` says analytics starts after a visitor approves. Since the X-only notice it runs until they opt out. This is older than this work.

## Not checked

- Firefox and WebKit: not installed for Playwright here.
- Real phones, Safari and a screen reader.
- 320, 1024 and 1864 wide (Jake checked these).
- A real form submission, and analytics arriving at Google (blocked on purpose).
- Anything on Vercel.

Scripts, results and screenshots are temporary, in `/tmp/claude-1000/s/671085162463/scratchpad/int/w/`.
