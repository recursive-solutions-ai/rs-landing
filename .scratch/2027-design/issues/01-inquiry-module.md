# 01 - Inquiry module (preview mode)

**What to build:** the single module that owns every behavioral rule for the three 2027 inquiry forms (`contact`, `referral-review`, `estimate-follow-up`), so the form components only render its results. Per the spec's "Inquiry module (the test seam)" section:

- `validateInquiry(kind, rawInput)`: one Zod schema per kind, plus a honeypot on every kind. Returns clean data or human-readable errors keyed by field.
- `submitInquiry(kind, data, mode)`: `preview` sends nothing; a reply email ending in `@fail.test` returns `failure`, everything else `success`. A filled honeypot reports success and sends nothing. `live` throws (fails loud) until the later wiring ticket. Mode comes from an environment flag that defaults to `preview` when unset.
- `contactContextFromParams(searchParams)`: `?service=<slug>` (the prototype's 15 option values: Grow, Operate, Launch and their 12 services) or `?industry=tax|advisors`; anything else returns "Help me choose".
- `legacyHashTarget(url)`: `/contact` plus the original query string for `#contact`, nothing otherwise.

No code path reaches Lucy or the Growth Engine SDK. No UI in this ticket. Option values and field labels come from the V5.4 prototype in `Incoming/2026-12-17 Jake/`.

**Blocked by:** None - can start immediately

**Status:** ready-for-agent

- [ ] Each kind: valid input passes; each missing required field yields an error for that field; bad email and bad URL rejected; optional fields may be omitted
- [ ] Honeypot filled yields success with nothing sent
- [ ] `submitInquiry`: preview success; `@fail.test` failure; `live` throws; mode defaults to preview when the flag is unset
- [ ] `contactContextFromParams`: each of the 15 allowlisted values; `industry=tax` adds and selects "Client intake for a tax firm"; `industry=advisors` adds "Client service for an advisory firm"; unknown, empty, multiple and hostile values fall back to "Help me choose"
- [ ] `legacyHashTarget`: `#contact` with and without UTM parameters; other hashes and no hash return nothing
- [ ] The environment flag is documented in `.env.example`
- [ ] Tests live in one `*.unit.test.ts` beside the module; `npm run typecheck`, `npm test`, `npm run build` green
