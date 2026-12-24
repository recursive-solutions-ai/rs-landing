# Recursive Solutions

Built with [Growth Engine](https://github.com/recursive-solutions-ai).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Set these in `.env.local` (never commit this file):

```
BRAIN_API_URL=http://localhost:3000
BRAIN_API_KEY=brain_live_...
TURSO_DATABASE_URL=libsql://...
TURSO_AUTH_TOKEN=eyJ...
```

| Variable | Purpose |
|----------|---------|
| `BRAIN_API_URL` | URL of the Brain instance (`http://localhost:3000` for dev, production URL for prod) |
| `BRAIN_API_KEY` | API key for authenticating with the Brain |
| `TURSO_DATABASE_URL` | Your Turso SQLite database URL |
| `TURSO_AUTH_TOKEN` | Auth token for your Turso database |
| `CONTACT_FORM_MODE` | _(optional)_ Leave unset: the contact form sends in Vercel production only. See `.env.example` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | _(optional)_ Google Analytics 4 Measurement ID (e.g. `G-XXXXXXXXXX`). No tracking or email-click recording if omitted |

The first four are server-only: do **not** prefix with `NEXT_PUBLIC_`.

## Project Structure

| Path | Purpose |
|------|---------|
| `src/app/api/rs/[...route]/route.ts` | SDK route handler — connects to Brain and Turso |
| `src/app/layout.tsx` | Root layout with the Growth Engine provider, which follows the cookie choice |
| `src/app/page.tsx` | Landing page with latest blog posts |
| `src/app/blog/` | Blog listing and detail pages |
| `src/components/` | Reusable UI components |
| `next.config.ts` | Next.js config with `serverExternalPackages` |

## Forms

Forms are defined in the Brain portal and can be used on your client site with type-safe schemas.

### Pull form definitions

Run this whenever forms are created or updated in the Brain portal:

```bash
npm run pull-forms
```

This generates `src/generated/forms.ts` with Zod schemas, TypeScript types, and slug constants for each form. Commit this file so other developers get the types immediately.

### Using forms in your components

```tsx
import { useForm, submitForm } from '@growth-engine/sdk-client'
import { contactFormSchema, FormSlugs } from '@/generated/forms'
import type { ContactFormData } from '@/generated/forms'

function ContactForm() {
  // useForm returns runtime schema + form definition
  const { form, schema, loading } = useForm(FormSlugs.contactForm)

  async function handleSubmit(data: ContactFormData) {
    // submitForm validates against the schema before sending
    const result = await submitForm(FormSlugs.contactForm, data)
    if (!result.ok) console.error(result.error)
  }

  // Render your form using form.fields for labels, types, etc.
}
```

### Custom output path

```bash
npx growth-engine-pull-forms --output src/types/forms.ts
```

## SDK Reference

| Hook / Function | What it does |
|---|---|
| `useContent('blog')` | Fetches blog posts from your Turso DB |
| `useBusinessConfig()` | Fetches business config from your Turso DB |
| `useForms()` | Fetches all active forms |
| `useForm(slug)` | Fetches a form definition with Zod schema |
| `submitForm(slug, data)` | Validates and submits form data |
| `triggerBlogGen({ topic })` | Triggers AI blog generation via the Brain |
| `triggerSocialSync()` | Triggers social media sync via the Brain |
| `useJobStatus(jobId)` | Polls job progress |
| `useSDKStatus()` | Checks SDK version compatibility |

## Checking links

```bash
npm run build && node scripts/check-links.mjs
```

Checks that every internal link in the built site resolves, and lists failures by page and link. It takes a few
seconds and only reads pages, so it never submits a form. Pass an address
(`node scripts/check-links.mjs http://localhost:3000`) to check a server that is already running.

## Checking pages in the browser

`scripts/browser-check/` checks every page in a real browser: layout at each width and axe (`pages.neo.js`), a Tab
and Shift+Tab walk of every stop (`keyboard.neo.js`), and the menus, day choices, contact form, redirects, anchors and
the page without scripts (`behavior.neo.js`). Its `consent` check works the cookie choices in two tabs and needs a site
built with a made-up analytics ID; run it after any change to `src/components/analytics/`. They run inside BrowserOS neo's `run` tool; each file starts with the
input it takes. With `npm run dev` up, start the helper that serves them and saves what they find:

```bash
node scripts/browser-check/server.mjs <path to axe.min.js> <evidence folder>
```

In `run`, open a page of the site, fetch the script from `http://localhost:5399/`, and call it as an async function of
`browser` and `input`. The form checks submit only on localhost, and only while the page says that nothing is sent.

## Google Analytics

Analytics is built in but only activates when you set a GA4 Measurement ID.

### Enable tracking

Add your Measurement ID to `.env.local`:

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

If this variable is not set, no analytics scripts are loaded — zero overhead.

### Cookie consent

With an ID set, analytics runs from the first page and visitors see a notice with an X. "Cookie settings" in the footer
opens two choices, "Approve all" and "Essential only"; the second turns analytics off and deletes its cookies. A browser
that sends Global Privacy Control, or blocks storage, gets no notice and no analytics. Without an ID, neither shows. To see them locally, use a made-up ID so no real property
receives data:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST npm run dev
```

The rules are in `src/lib/analytics-consent.ts`.

The same choice covers the Growth Engine SDK's own recording of clicks on email links (table `contact_clicks` in our
database). It is on only while analytics is, so without an ID it is always off.

### Built-in events

Two events are sent without further code, on top of the standard GA4 ones, and only for visitors whose
analytics is on:

| Event | Trigger | Description |
|-------|---------|-------------|
| `contact_view` | A visitor whose analytics is on opens the contact page, or turns it on while there | Sent once per visit to the page, by `TrackView` |
| `generate_lead` | A form is sent and accepted, or an email link is clicked | Sent by the Growth Engine SDK, with the form or link type |

Clicks on the "Talk to our team" button are not tracked.

### Custom event tracking

Use the `trackEvent` helper to track additional events in your components:

```tsx
import { trackEvent } from '@/components/analytics/GoogleAnalytics'

// Track a form submission
async function handleSubmit(data: FormData) {
  const result = await submitForm('contact', data)
  if (result.ok) {
    trackEvent('form_submit', { form_slug: 'contact' })
  }
}

// Track any custom event
trackEvent('newsletter_signup', { source: 'footer' })
```

`trackEvent` is safe to call even when GA is not configured — it does nothing if the GA script hasn't loaded, which includes every visitor whose analytics is off.

### Viewing events in Google Analytics

1. Go to [Google Analytics](https://analytics.google.com)
2. Navigate to **Reports > Engagement > Events**
3. `contact_view`, `generate_lead` and any event you add will appear alongside standard GA4 events

## Deploying

Production is `https://www.recursive-solutions.com`, served by the Vercel project
`recursive-solutions/rs-landing` (Cloudflare in front). Vercel deploys every push to `main` on
`recursive-solutions-ai/rs-landing` to Production, so pushing `main` is a live publish. Environment
variables are set in that Vercel project's settings.

## Updating the SDK

```bash
npm install github:recursive-solutions-ai/growth-engine-sdk-client#sdk-vLATEST
npm install github:recursive-solutions-ai/growth-engine-sdk-server#sdk-vLATEST
```

Check `useSDKStatus()` or the Brain admin portal for the latest version.

## Creating a New Client Site

To scaffold another site like this one:

```bash
npx --package=github:recursive-solutions-ai/growth-engine-create-client-app -- create-client-app
```
