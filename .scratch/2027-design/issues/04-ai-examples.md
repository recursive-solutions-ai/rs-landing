# 04 - AI examples section ("Are you ready for the age of AI?")

**What to build:** the homepage AI examples section in the slot ticket 03 left.

- H2 "Are you ready for the age of AI?" with the prototype body: "AI can draft replies and summarize open work. We connect the tools, check the results and flag decisions for your team. Choose an example to see how it works."
- Three examples from the prototype: Contractors & trades (default), Professional firms, Tax firms. Each has four timed steps including the human review step, and a link (estimate offer, referral offer, tax page). Labeled as illustrative examples.
- Switcher: three native buttons with `aria-pressed`, a visible checkmark on the selected one (not color alone), a polite live region for the panel, focus stays on the pressed button. The first example renders on the server.
- With JavaScript off, all three examples are readable (headings or native disclosures).
- No motion.

Links to `/referral-review` and `/industries/tax` may 404 until tickets 07 and 08 land; that is expected.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Switcher works with mouse, Space and Enter; focus stays on the pressed button
- [ ] Selected button shows a checkmark and `aria-pressed="true"`; panel changes are announced politely
- [ ] Server HTML contains the default example; with JavaScript disabled all three examples are readable
- [ ] Each example shows the human review step and its link
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
