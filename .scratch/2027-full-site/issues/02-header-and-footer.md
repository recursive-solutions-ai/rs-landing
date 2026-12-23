# 02 - Header drop-downs and column footer

**What to build:** Every page gets the brief's menu (section 3) and footer (section 4). Visitors can reach every service and industry page from the header by mouse, touch or keyboard.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Header items, order and nesting match brief section 3; the button reads "Talk to our team"
- [ ] Drop-downs are buttons with `aria-expanded`; open on click, Enter and Space; close on Escape with focus back on the button, on outside click and on navigation
- [ ] Below the menu breakpoint the same groups appear in the Menu panel, with Tax and accounting, Financial services and Consultants indented under Professional services
- [ ] With JavaScript off, every menu destination is still reachable from the page (the footer or an open menu)
- [ ] Logo is about 190px wide on desktop and 140px on phones; the header stays one row from 320px up. If it cannot, use the largest size that does and say so in the report
- [ ] Clicking the logo on the homepage scrolls to the top
- [ ] Footer columns, left-side line, LinkedIn address and bottom row match the brief; no street address or city
- [ ] The current section is marked for services, industries (including nested pages), our work with case studies, blog and about; tests updated
- [ ] No link in the header or footer points to `/coming-soon`. Links to pages built by later tickets may 404 until then
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
