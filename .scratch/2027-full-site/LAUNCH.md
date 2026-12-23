# Launch answers: 2027-full-site

- **Tickets:** `.scratch/2027-full-site/issues/` (01-13)
- **Base branch:** `2027-design` (from the spec's Branch line). Never `main`.
- **Run until:** the frontier is empty.
- **Checks:** `npm run typecheck`, `npm test`; `npm run build` is the repo's authoritative gate. No `lint` script.
- **Fresh checkout:** `npm ci --allow-git=root`. Skip the `.env.local` copy: the permission layer refuses it, and the gate was green without it in the last run. Do not work around the refusal.
- **Vault:** Recursive Solutions, `[[RS-Website]]` and `[[rs-landing-2027]]`.

## Hard limits (the owner, 2026-12-23)

- Everything stays on this branch. Do not touch the live site: no merge or push to `main`, no push at all, no deploy, no Vercel setting.
- Lucy is read-only. Never submit any form to it, from a test, a browser or a script: the preview shares production's keys, so a submission alerts Jake and Luc and sends a reply email.

## Approved at launch

1. Ticket 04: the sending-mode environment variable and `.env.example` changes; outbound sending code that is active only in Vercel production.
2. Ticket 08: the homepage reads the blog database and revalidates on a timer.
3. Ticket 12: deleting the retired pages and everything only they used, and the redirects the spec lists. All of it stays in git history.
4. Tickets 09 and 10: where the brief leaves a Lucy mention or a leftover figure unsettled, make the smallest edit and quote it in the report.
5. "YOUR CALL" items in the brief: use the spec's values; otherwise the implementer decides and notes it.
6. Titles and descriptions the brief does not give: drafted by the implementer and listed in the report.
7. Ticket 13: open BrowserOS neo when reached. axe fixes that need a color change are listed as design questions and do not block.
8. No new dependencies. A ticket that needs one parks.

## Parks expected

None. The owner's photo and bio and Denis's photo are not blockers.
