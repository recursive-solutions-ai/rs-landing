# 05 - Contact page and form

**What to build:** the new `/contact`, replacing the current page on the branch, with the contact inquiry form running in preview mode. This ticket also establishes the reusable form UI pieces (field with inline error, status message, preview note) that tickets 06 and 07 reuse.

- Service dropdown grouped Grow, Operate, Launch, defaulting to "Help me choose"; preselected from `?service` or `?industry` via `contactContextFromParams`, changeable, and surviving reload and back/forward.
- Fields per the `contact` schema: service, business or trade, reply email, name (optional), request.
- Expected email reply described above the inputs; "leave out private details" guidance; "Preview only. Use sample details. Nothing is sent." note.
- Browser validation off; inline error under each invalid field linked with `aria-describedby`; focus moves to the first invalid field; entries kept on error and on failure.
- Button "Send my inquiry". Success: "We received your request. We'll reply by email." Failure (reply email ending `@fail.test`): "We couldn't send your request. Your entries are still here. Try again, or email team@recursive-solutions.com." No scheduling link anywhere.
- All rules come from the inquiry module; the component holds no validation logic of its own.
- `noindex`, not in the sitemap.

**Blocked by:** 01, 02

**Status:** ready-for-agent

- [ ] `/contact?service=<each pillar>` and `/contact?industry=tax` preselect the right option; unknown values show "Help me choose"
- [ ] Preselection survives reload and back/forward
- [ ] Submitting empty shows inline errors and focuses the first invalid field
- [ ] Valid submit shows the success copy; `@fail.test` shows the failure copy with entries intact
- [ ] Nothing is sent anywhere (no network call to Lucy or the Growth Engine route)
- [ ] Metadata test covers `/contact` and asserts `noindex`
- [ ] `npm run typecheck`, `npm test`, `npm run build` green
