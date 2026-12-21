# 08 - Tax & accounting page (journey 4)

**What to build:** the Industries to Tax & accounting to Contact journey.

- `/industries/tax` on the shared industry layout from ticket 06: about knowing which files are ready, stating that sensitive files stay in the client's portal; three numbered tasks linking to related services (placeholder). Closing band AI-urgency line: "Clients expect intake to feel as easy as online banking. AI can keep each checklist current while your staff decide what is ready."
- "Discuss client intake" opens `/contact?industry=tax`, where "Client intake for a tax firm" is preselected.
- Copy from the V5.4 prototype. No motion. `noindex`, not in the sitemap.

**Blocked by:** 05, 06

**Status:** ready-for-agent

- [ ] Tax page has one situation, three tasks, the portal statement and the AI-urgency line
- [ ] "Discuss client intake" lands on Contact with tax intake selected and changeable
- [ ] Metadata test covers `/industries/tax` and asserts `noindex`
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
