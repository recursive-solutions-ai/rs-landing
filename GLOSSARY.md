# GLOSSARY.md — Domain Glossary

Canonical term → one-line definition. Aliases to avoid in *(italics)*.

- **Lucy**: the growth platform behind Recursive Solutions, where the contact form, blog and landing pages are kept. Used in code and docs only: nothing on the site names her except published blog posts and the privacy policy's "Google connected accounts and Lucy" section. *Old site only:* customer-facing labels said "Lucy", never *(the) System*.
- **Expert**: a named Lucy sub-agent: Nancy (Marketing), Sam (Support), Fran (Finance), Otto (Onboarding). Never *bots*. Not named on the 2027 site.
- **Retired page**: a page of the old site or the preview that is gone. `/lucy`, `/lucy-v2`, `/how-lucy-works` and `/free-seo-geo-review` redirect, as do nine old blog topic addresses (`src/proxy.ts`) and, temporarily, any other unused topic address (to `/blog`); the ones that were never public answer 404.
- **Landing page**: a page written and published in Lucy at a single-segment address (such as `/ai-automation-services-san-diego`), shown through the site's catch-all route.
- **Growth Engine** — Recursive Solutions' in-house technical platform (SDKs + Brain) that client sites, including this one, are built on.
- **Brain** — the Growth Engine backend service; this site reaches it via `/api/rs/[...route]` (forms, CRM, blog).

## 2027 site

The old site's "pillars" (Attract, Engage, Capture, Convert, Optimize) are gone; the offer is three services.

The three services always appear in this order.

- **Launch**: the service that gets a new business ready to open: what it sells, website, software and first-client steps.
- **Grow**: the service that helps more customers find a business: blog, social content, search and analytics.
- **Operate**: the service that sets up and connects how the work runs: onboarding, scheduling, billing and reporting. We set up and support; we do not run the company. Never *fractional operations*.
- **Service page**: the page for one service (`/services/...`): heading, line, who it is for, what we can help with, how it works, what you end up with, one result, common questions, closing section.
- **Industry page**: the page for one kind of business (`/industries/...`): heading, line, where that kind of business gets stuck (on Professional services, links to its three kinds of firm), a three-step example, what we can set up, common questions, blog posts, closing section. Some also show one result.
- **Demo mode**: how the contact form runs everywhere but the live site: it checks the entries and shows the result, but sends nothing. The opposite is **live mode** (`src/lib/contact-form-mode.ts`).
- **Site rules**: the wording the site must not carry (Lucy, arrows on links, "book a call" and others), held by a test with a short list of exceptions (`src/lib/site-rules.unit.test.ts`).
- **Consent bar**: the bar at the bottom of the page about analytics and email-link click recording. On a first visit it is the **cookie notice**: analytics is on, and an X closes it. **Cookie settings** in the footer opens it with two choices, "Approve all" and "Essential only" (`src/lib/analytics-consent.ts`).
- **Closing section**: the full-width, centered "What would you take off your plate?" block that ends a page, with one "Talk to our team" button (`src/components/site/ClosingSection.tsx`). Never *closing band*.
