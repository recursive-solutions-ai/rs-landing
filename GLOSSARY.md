# GLOSSARY.md — Domain Glossary

Canonical term → one-line definition. Aliases to avoid in *(italics)*.

- **Lucy** — the unified growth platform behind Recursive Solutions; the orchestrator. Customer-facing labels always say "Lucy", never *(the) System*.
- **Pillar** — *old site only* (`/lucy` and its visuals): one of the five capability sections: **Attract, Engage, Capture, Convert, Optimize**, numbered 01–05. Avoid the older stage names *(Be Found, Content Engine, Lead Capture, Pipeline, Custom Experts)* outside historical docs. The 2027 site has no pillars; its three offers are the services **Launch, Grow, Operate**.
- **Expert** — a named Lucy sub-agent: Nancy · Marketing, Sam · Support, Fran · Finance, Otto · Onboarding. Never *bots*.
- **Pillar visual** — the animated product-screen graphic beside each pillar row on `/lucy` (`src/components/landing/pillar-visuals/*`).
- **Payoff frame** — the result state a pillar visual rests on for ≥80% of its loop (e.g. six scored redesigns).
- **Process beat** — the ≤2s action moment that precedes the payoff frame (e.g. the URL paste).
- **Animation box** — the framed container of a pillar visual: window chrome bar + navy→teal gradient border that sets it off from the page.
- **Harbor Lane CPA** — the fictional demo client threaded through all five pillar visuals (`harborlanecpa.example`; renamed from *Holt CPA* in October 2026 because holtcpa.com is a real domain); its lead **Dana Reyes** is captured in pillar 03 and won in pillar 04.
- **Growth Engine** — Recursive Solutions' in-house technical platform (SDKs + Brain) that client sites, including this one, are built on.
- **Brain** — the Growth Engine backend service; this site reaches it via `/api/rs/[...route]` (forms, CRM, blog).

## 2027 site

The three services always appear in this order.

- **Launch**: the service that gets a new business ready to open: what it sells, website, software and first-client steps.
- **Grow**: the service that helps more customers find a business: blog, social content, search and analytics.
- **Operate**: the service that sets up and connects how the work runs: onboarding, scheduling, billing and reporting. We set up and support; we do not run the company. Never *fractional operations*.
- **Service page**: the page for one service (`/services/...`): heading, line, what is included, one result, closing section.
- **Industry page**: the page for one kind of business (`/industries/...`): heading, line, a three-step example, what we set up, common questions, closing section.
- **Demo mode**: how the contact form runs everywhere but the live site: it checks the entries and shows the result, but sends nothing. The opposite is **live mode** (`src/lib/contact-form-mode.ts`).
- **Closing section**: the full-width, centered "What would you take off your plate?" block that ends a page, with one "Talk to our team" button (`src/components/site/ClosingSection.tsx`). Never *closing band*.
