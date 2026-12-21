# 02 - 2027 theme, new chrome, placeholder page

**What to build:** the new design system and site chrome, live across the whole branch, plus the one placeholder page every unbuilt new-IA link points to.

- DaisyUI theme `rs-2027` from the brief's six colors (navy `#081624`, blue `#284B73`, turquoise `#65DADD`, light turquoise `#75DADD`, warm white `#F9F8F4`, slate `#EDF1F4`). Existing `rs` and `rs-dark` themes stay for legacy page content.
- DM Sans for headings and body; Source Serif 4 italic added for emphasized heading words; both self-hosted via `next/font`.
- Header: horizontal logo on navy; nav Services, Industries, Our work, Resources, About; "Let's talk" button to `/contact`, visible on mobile; `aria-current="page"` on the current section; skip link to main content. Below 1050px a "Menu" button (`aria-expanded`, `aria-controls`): opening focuses the first link, Escape closes and returns focus to Menu, following a link closes it.
- Footer: Recursive Solutions, Services, Technology, Resources, Blog, Contact, Privacy (to `/privacy`), Back to top.
- The new header and footer replace the Lucy V2 top bar and footer site-wide on the branch; legacy pages (blog, case studies, `/how-lucy-works`, `/free-seo-geo-review`, `/lucy`) keep their content and still work.
- Placeholder route: same design system, one short "coming in the next pass" message, links home and to Contact, `noindex`, not in the sitemap. Every new-IA link not built in this pass (Services, Grow, Operate, Launch and their service pages, Our work, Resources, About, Technology, Blog in the new nav, Advisors, Startups) targets it.
- Rebuild the prototype's responsive behavior; do not port its CSS or hard-coded colors. No GSAP or motion; hover and focus only; reduced motion honored. Touch targets about 44px; visible focus on every control.

**Blocked by:** None - can start immediately

**Status:** ready-for-agent

- [ ] Every page on the branch renders the new header and footer; no Lucy V2 top bar or footer remains
- [ ] Legacy pages listed above load without errors under the new chrome
- [ ] Mobile menu: opens below 1050px, focuses first link, Escape closes and returns focus, link click closes
- [ ] Skip link moves focus to main content; `aria-current` set on the current section
- [ ] Placeholder page reachable from every unbuilt nav and footer link; `noindex`; absent from the sitemap
- [ ] Metadata test extended to the placeholder (title and description limits, asserts `noindex`)
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
