# 07 - Professional services page, Referral review offer (journey 3)

**What to build:** the Industries to Professional services to referral review journey.

- `/industries/professional-services` on the shared industry layout from ticket 06: a situation built around a referral arriving during a client meeting, three numbered tasks linking to related services (placeholder). Closing band AI-urgency line: "Referred prospects expect a personal reply the same day. AI can prepare it so you can send it between meetings." Every call to action goes to `/referral-review`.
- `/referral-review`: form per the `referral-review` schema (reply email, website address, service people ask about); button "Get my free referral review"; a link to `/contact` for visitors without a website. Same error, success, failure and preview-note behavior as Contact.
- Copy from the V5.4 prototype. No motion. Both routes `noindex`, not in the sitemap.

**Blocked by:** 06

**Status:** ready-for-agent

- [ ] Professional services page has one situation, three tasks, the AI-urgency line, and every CTA targets `/referral-review`
- [ ] Referral form rejects a bad URL and missing fields inline; success; `@fail.test` failure with entries kept; nothing sent
- [ ] "No website?" link reaches `/contact`
- [ ] Metadata test covers both routes and asserts `noindex`
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
