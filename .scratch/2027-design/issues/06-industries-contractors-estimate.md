# 06 - Industries hub, Contractors page, Estimate follow-up offer (journey 2)

**What to build:** the Industries to Contractors to estimate follow-up journey, and the shared industry-page layout tickets 07 and 08 reuse.

- `/industries`: five cards. Contractors & trades, Professional services, Tax & accounting link to their pages; Financial advisors and Startups link to the placeholder.
- `/industries/contractors`: opens with "Keep quotes moving while you're on site."; one realistic scope-change situation with three numbered tasks, each task row linking to its related service (placeholder in this pass). Closing band carries the AI-urgency line above its body: "Buyers expect a fast, clear answer on a quote. AI can keep your follow-up on schedule without adding office staff." Every call to action goes to `/estimate-follow-up`.
- `/estimate-follow-up`: worked fence-installation example before the form; "we never contact your customer" statement; form per the `estimate-follow-up` schema (reply email, what you quote, how long buyers take to decide, who handles replies); button "Get my two messages". Same error, success, failure and preview-note behavior as Contact, reusing ticket 05's form pieces.
- Copy from the V5.4 prototype. No motion. All three routes `noindex`, not in the sitemap.

**Blocked by:** 02, 05

**Status:** ready-for-agent

- [ ] Hub shows five cards with the links above
- [ ] Contractors page has one situation, three tasks, the AI-urgency line, and every CTA targets `/estimate-follow-up`
- [ ] Estimate form: inline errors with focus to first invalid field; success; `@fail.test` failure with entries kept; nothing sent
- [ ] Metadata test covers all three routes and asserts `noindex`
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
