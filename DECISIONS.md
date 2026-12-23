# Decisions

Settled calls for this site. `TEAM_DECISIONS.md` is the July 4, 2026 open-call list these came out of;
it stays as history. Entries below are recorded outcomes (sources: the `[[RS-Website]]` vault page and the
commits named), not new decisions. New decisions go here.

## 2026-07-06: "System" nav label retired (TEAM_DECISIONS #9)
Nav reordered to match scroll order; the header no longer labels `/lucy` "System", matching `GLOSSARY.md`. Commit `3af4727`.

## 2026-07-06: Lead magnet is the Friction Audit
"Website Analysis Report" renamed to Friction Audit. Commit `3af4727`.

## 2026-07-10: Production home is Vercel `recursive-solutions/rs-landing`, deployed from GitHub (TEAM_DECISIONS #1, #2)
Local `main` pushed to `recursive-solutions-ai/rs-landing`; the org Vercel project auto-deploys `main` to production. The `rs-landing-kyle` Vercel project was a review sandbox only. Domain is `www.recursive-solutions.com` (TEAM_DECISIONS #3); the apex redirects to `www` (checked December 1, 2026).

## 2026-07-10: English only at launch (TEAM_DECISIONS #6)
The `fr` dictionary is not wired; real French is a project, not a flag.

## 2026-07-10: Google Analytics stays on in production (TEAM_DECISIONS #4, Kyle)
The cookie-policy consent wording still does not match GA loading immediately; open as a copy fix.

## 2026-07-10: ROI calculator concept routes deleted (TEAM_DECISIONS #11)
`/test-bot` and all seven ROI concept routes removed. Commit `263499f`.

## 2026-07-10: Privacy policy form-processor line corrected (TEAM_DECISIONS #10)
"Resend" replaced with "Business platform and CRM providers". Commit `e432c2d`.

## 2026-07-18: npm, not Bun
The repo is npm-managed (`package-lock.json`, no Bun lockfile), overriding the Bun default.

## 2026-09-30: Single git remote (Kyle)
`origin` = `recursive-solutions-ai/rs-landing` for fetch and push; the personal fork and dual-push setup are retired.

## 2026-12-21: 2027 redesign stays on `2027-design` until team review and full changeover (Kyle)
V5.4 package (Jake, `Incoming/2026-12-17 Jake/`) reorganizes the site as Grow, Operate, Launch. Work lands only on branch `2027-design`; nothing merges to `main` (every push to `main` is a live publish) until the team reviews the staging preview and the full build and changeover are approved. First deliverable is an 8-route preview; forms run in preview mode and send nothing. Denis's copy suggestions are included (management line as hero subhead, "Are you ready for the age of AI?" over the AI examples). Spec: `.scratch/2027-design/spec.md`.

## 2026-12-23: Jake's brief replaces V5.4 and Denis's copy choices; service order is Launch, Grow, Operate
Jake's December 23 brief (`Incoming/2026-12-23 Jake/recursive-2027-site-changes.md`) supersedes the V5.4 copy and structure and the Denis copy choices recorded on 2026-12-21: "Are you ready for the age of AI?", the AI line on each industry page and the "Management is time-consuming" subhead all go. The services now read Launch, Grow, Operate everywhere, not Grow, Operate, Launch. The V5.4 design system stays, and so does the rule that nothing merges to `main` before the team approves. Where the brief and `.scratch/2027-full-site/spec.md` disagree, the spec wins and lists the difference.

## Not recorded
TEAM_DECISIONS #5 (blog at launch), #7 (client logo approval), #8 (consult promise at volume), and #12 (/contact page shape) have no recorded outcome.
