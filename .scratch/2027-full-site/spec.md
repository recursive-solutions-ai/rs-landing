**Branch:** 2027-design

> **Hard rule (unchanged, Kyle, 2026-12-21):** everything lands on `2027-design` only. Nothing merges to `main` (every push to `main` is a live publish) until the team approves the full site.

**Copy source:** `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md`, called "the brief" below. Its wording is used as written. Where this spec and the brief disagree, this spec wins, and the difference is listed under "Departures from the brief". The brief replaces V5.4 and the copy choices in `.scratch/2027-design/spec.md`; that spec's design system, accessibility and responsive rules still apply.

## Problem Statement

The team reviewed the 8-route 2027 preview. Jake likes the look and wants the whole site built for review, with new wording, a simpler structure, one call to action, one working contact form, and no mention of Lucy. Most menu links currently reach a "coming in the next pass" page, the forms send nothing, and the case studies, blog and legal pages still wear the old design.

## Solution

Every page in the brief's site map (section 3) exists on the branch in the 2027 design, with the brief's wording. The contact form is defined in Lucy (`contact-us`) and is ready to send. Retired pages are gone and their live addresses redirect. The result is one preview link Jake can review end to end, plus a single switch that makes the site indexable at launch.

## User Stories

1. As an owner, I want the hero to say what is costly and who takes it on, so that I understand the offer in one glance.
2. As an owner, I want Launch, Grow and Operate in the same order everywhere, so that the site feels like one offer.
3. As an owner, I want each service to have its own page with what is included and one real result, so that I can judge fit.
4. As an owner, I want one button, "Talk to our team", on every page, so that the next step is never in question.
5. As a tax, financial, consulting, contracting or startup owner, I want a page with an example from my own work, so that I know they understand it.
6. As a professional-services owner, I want to pick my kind of firm from the Professional services page or the menu, so that I reach my page quickly.
7. As a visitor, I want common questions answered on my industry's page, so that I do not have to ask first.
8. As a visitor, I want to see all client work in one place, so that I can check the claims.
9. As a visitor, I want to see who is on the team, so that I know who I would work with.
10. As a visitor, I want the three newest posts on the homepage, so that I can tell the company is active.
11. As a visitor, I want a short form that says who replies and when, so that I know what happens next.
12. As a visitor whose form fails to send, I want my entries kept and an email address offered, so that I lose nothing.
13. As a visitor following an old link, I want to land on the closest current page, so that nothing is dead.
14. As a keyboard, screen-reader or phone user, I want the new drop-down menus to work for me, so that I can reach every page.
15. As Jake, I want to change a form question in Lucy without a code change, so that the form stays mine to run.
16. As Jake, I want reviewing the preview to create no leads, alerts or automatic replies, so that Lucy stays clean.
17. As Kyle, I want one switch to turn indexing on at launch, so that no page stays hidden by accident.
18. As Kyle, I want production to send real submissions without a step I could forget, so that no lead is dropped at launch.

## Implementation Decisions

### Rules for every page (brief section 2)
- Main buttons read "Talk to our team" and go to `/contact`. One shared label and target. The form's own submit button is the exception.
- No arrow glyphs or icons on buttons or links; a color shift on hover. No teal line and small label above headings.
- Each section: one heading, only the words it needs, at most one link. Grids of cards may have one link per card.
- Order is Launch, Grow, Operate. Industries are Professional services, Contractors and trades, Entrepreneurs and startups.
- No em dashes, prices, "book a call" wording or calendar links. Roadmap Tax is a tax strategy firm, never accountants. No street address or city office.
- No "Lucy" in anything a visitor, search engine or AI assistant reads on the site, except in published blog posts and the privacy policy (see Departures).

### Shared building blocks
- One module owns the 2027 layout shell, button, text link, heading and card styles now copied in four files. New pages use it.
- One closing section (brief section 4) ends every page the brief says it ends, and every case study and blog post. It is full width and centered. On the homepage it carries `id="contact"`.
- One industry-page layout takes: heading, line, three-step example, optional "find your kind of firm" boxes, what we set up, optional result, common questions, optional link back to Professional services.
- One service-page layout takes: heading, line, what is included, one result.
- One source for case-study headline figures and one for the team (name, role, bio, photo), so homepage, service, industry, Our work and About pages cannot drift.

### Header and footer
- Header per brief section 3. Services and Industries are drop-downs. Each drop-down is a real button that opens on click, Enter or Space, closes on Escape (focus returns to the button), on outside click and on navigation. Below the menu breakpoint the same groups appear inside the Menu panel. The Services button has no page of its own; Industries includes a link to `/industries`.
- Logo is bigger: about 190px wide on desktop and 140px on phones, as long as the header stays one row at every width.
- Clicking the logo on the homepage returns to the top.
- Footer per brief section 4: four columns, legal row, LinkedIn. Blog replaces Resources.

### Contact form
- The page loads the `contact-us` definition from Lucy on the server, the way the Roadmap Tax contact page does, and renders whatever fields it holds. No field names, labels or choices are hard-coded.
- Only fields, button text and success message reach the browser. The definition also holds alert recipients and the reply email's HTML; those never leave the server.
- The 2027 form behavior stays: visible labels, inline error under each invalid field, focus on the first one, entries kept on failure, hidden spam field.
- Submission uses the Growth Engine SDK's `submitForm`. Lucy sends the reply and the alerts; the site builds neither.
- **Sending mode:** real sending is on in Vercel production and off everywhere else. Off means the form validates and shows the result but sends nothing, with a visible note saying so. An environment override can turn sending on for one deliberate test on the preview. The mode is decided on the server.
- If the definition cannot be loaded, the page says the form is unavailable and gives team@recursive-solutions.com, and the server logs the reason. It never shows a form that cannot send.
- The three V5.4 form schemas, the `?service=` and `?industry=` preselection, and the two offer forms are deleted.

### Blog
- List, topic and post pages take the 2027 design. Post addresses, bodies, structured data and on-demand rendering are unchanged.
- The homepage shows the three newest published posts and refreshes on its own without a deploy (the freeze fixed in `cab0c23` must not return). With no posts available the section is not rendered.

### Case studies
- Addresses unchanged. LiveCase, My Little Paris and Mantle change only as brief section 8 says. Roadmap Tax is rewritten per section 8.
- "~14 hrs" and "14 hours" leave every place, including metadata.

### Retired pages and redirects
- Deleted: `/referral-review`, `/estimate-follow-up`, `/free-seo-geo-review`, `/how-lucy-works`, `/lucy`, `/lucy-v2`, `/coming-soon`, with components, tests and media only they used.
- Permanent redirects: `/lucy`, `/lucy-v2` and `/how-lucy-works` to `/services/grow`; `/free-seo-geo-review` to `/contact`, keeping query parameters. `/referral-review`, `/estimate-follow-up` and `/coming-soon` were never public and return 404.
- `/#contact` now lands on the homepage's closing section; the script that sent it to `/contact` is removed.
- The internal `/customer-support` embed tester stays (unlinked, noindex, Denis's).
- The catch-all route for landing pages published from the platform stays, but its form moves from `free-growth-audit` to `contact-us`, because Jake retires the old form at launch. No such page is published today.

### Search and metadata
- Titles and descriptions per brief section 10; the rest in the same style within the repo's length limits.
- One switch controls whether the 2027 pages are indexable and in the sitemap. It is off now. The sitemap list already holds the final pages, so launch is one change.
- `llms.txt` is rewritten to match the new site.

### Departures from the brief
1. **The privacy policy keeps its "Google connected accounts and Lucy" section.** It discloses how the Lucy product handles Google account data, including Google's Limited Use statement. Removing the name could make the disclosure wrong. Design changes, wording does not.
2. **The preview form sends nothing** by default (story 16). Jake's test in section 12 is a launch-day step and runs against production.
3. **Kyle's photo and bio, and Denis's new photo, are pending.** Kyle shows initials, name and role with no bio. No bio is invented. Denis's current photo stays.

## Testing Decisions

- Tests exercise public functions with realistic input and assert outcomes. No component-render tests; the repo has no setup for them.
- **Main seam: the contact form module.** Given a form definition and raw input it returns clean data or errors by field; given a mode it sends or does not. The sender is injected, so tests never reach the network. Cover each field type, required and optional, a choice outside the list, bad email, the spam field, both modes, a failed and a thrown send, and that alert recipients and email HTML are absent from what the browser receives.
- **Sending mode:** production, preview, local, override, unrecognized value.
- **Site rules guard:** one test scans the site's own page source, dictionaries and `llms.txt` for the retired wording (Lucy, arrows in links, "book a call", "Book a Consult", `/coming-soon`, "14 hrs", em dashes in visible copy), with a short, commented allowlist.
- Extend existing tests: metadata limits, sitemap, header section matching, redirects in the proxy or config.
- Browser verification is the last ticket. The scripts are committed this time.
- Gate: `npm run typecheck`, `npm test`, `npm run build`.

## Out of Scope

- Any merge to `main`, production deploy, or change to Lucy, its forms or email flows.
- Launch day (brief section 12) and the Vercel environment settings.
- Editing published blog posts.
- Replacing the stock photos; the brief keeps them.
- French.

## Further Notes

- `.env.local` is not available inside a ticket run, so database-backed views (blog, latest posts, the live form definition) are proven with fixtures and unit tests there, then checked on the Vercel preview after Kyle pushes.
- Lucy's `contact-us` form was read on 2026-12-23: active, 7 fields matching the brief, success message and button text matching, reply email on, alerts to Jake and Luc, no submissions yet.
- `DECISIONS.md` gets an entry: the brief supersedes V5.4 and the Denis copy choices, and the service order is now Launch, Grow, Operate.
