# Brief: redirect the old blog topic pages

> Work in `/home/kyle/Code/Recursive/Projects/rs-landing`. Read `CLAUDE.md` there first; its rules override this brief. Wrap dev
> servers and full test suites in `memcap`. Your work ends uncommitted on the branch named here (`main`):
> commits, pushes, deploys and anything sent outward are Kyle's word, relayed by the EA. Write
> research notes to `.scratch/topic-redirects/notes/`. When your own context passes 300k tokens,
> finish the current step, write what is left to your notes or report, and stop.

`main` is the live site. Do not commit or push. Leave both untracked `Incoming/` folders alone.

## Goal

Jake's request: `Incoming/2027-1-1 Jake/*.eml`. Old `/blog/topic/<slug>` pages answer 404 since the
switch to ten new topics on 2026-12-28, and Google still sends people to them. Confirmed by the EA
on 2027-01-01: all nine addresses in the email are 404 live, and the targets are 200.

## What to build

1. **The nine named addresses**: permanent (301) redirects, exactly as listed in the email, in
   `MOVED_PAGES` in `src/proxy.ts`. That map already handles apex to www and `/en/...` in one hop.
2. **Any other old topic address goes to `/blog`**, from
   `src/app/[locale]/blog/topic/[slug]/page.tsx`, where `notFound()` is now. Topics are computed from
   the database, so the proxy cannot know which are live. Two constraints:
   - `loadTopic` currently turns a database error or a missing database into `null`, the same as "no such
     topic". A live topic must never redirect because the database was briefly down. Tell the two
     apart, log the failure, and do not redirect on it.
   - Use a temporary redirect for this fallback (`redirect`, not `permanentRedirect`): a topic
     appears once two posts share a keyword, so an address that is unused today can become a real page.
   - `generateMetadata` loads the topic too; keep it consistent and avoid redirecting twice.
3. Keep `GLOSSARY.md`'s "Retired page" entry true (it lists what redirects). One short line.

Nothing else. Do not touch blog posts, topics, the sitemap or the design.

## Tests and done

- Write failing tests first. Extend `src/proxy.unit.test.ts` for the nine (include apex and `/en/`
  one-hop cases), and cover the fallback: unknown topic redirects to `/blog`, database error does
  not redirect, live topic still renders.
- `npm run typecheck` and `npm test` pass.
- Prove it on a running production build if `.env.local` allows (`npm run build`, then start on a port other
  than 9010, 9011 or 7070): real HTTP status and `Location` for the nine, a made-up topic, and all ten live
  topics (200). Check the made-up topic gets a real 3xx, not a 200 page with a meta refresh.
  Local builds have failed before on dropped connections to Turso; retry, and if it still fails say so
  plainly and use the dev server. Stop any server you start.

## Report

Outcome first: files changed, the status table, test counts, anything that differs from this brief, and
anything unverified. Keep it short.
