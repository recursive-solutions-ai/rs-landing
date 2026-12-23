# 04 - Contact page with the Lucy contact-us form

**What to build:** A visitor fills in the questions defined in Lucy, sees clear errors, and gets the brief's confirmation. In production it sends; everywhere else it demonstrates without sending. Follow the spec's Contact form section closely.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Page copy, the four team photos and the one-business-day line match brief section 5; the "Jake will review" line and the long service list are gone
- [ ] The form renders from the `contact-us` definition with no field name, label or choice hard-coded; a test with a changed definition proves it
- [ ] Button text and success message come from the definition
- [ ] Alert recipients and reply-email HTML are never passed to browser code; a test proves it
- [ ] Mode: production sends; preview and local do not and say so on the page; the override works; an unrecognized value fails loudly. The mode is decided on the server and covered by tests
- [ ] In non-sending mode a reply email ending in `@fail.test` still shows the failure state
- [ ] Failure keeps entries and offers team@recursive-solutions.com; a missing definition shows the unavailable message with that address, and the server logs why
- [ ] The spam field reports success and sends nothing, and is stripped from what is sent
- [ ] Tests inject the sender. No test or manual check submits to the real form
- [ ] The three V5.4 form schemas, service and industry preselection and their tests are deleted; `.env.example` describes the mode variable and names every required key
- [ ] Title and description match brief section 10
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
