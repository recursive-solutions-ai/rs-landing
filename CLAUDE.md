# Recursive Solutions website (rs-landing)

Recursive Solutions' own marketing site, built on the Growth Engine platform.
Vault: Recursive Solutions, `[[RS-Website]]`.
Repo: github `recursive-solutions-ai/rs-landing` (GitHub only, no Gitea mirror).
Commit/sync/push: per the global and `Recursive/CLAUDE.md` rules (wait for "commit, sync, and push", `/cs`, `/csp`).

## Status

**In Progress, live.** Production is `https://www.recursive-solutions.com` (Cloudflare in front of
Vercel project `recursive-solutions/rs-landing`). Vercel deploys every push to `main` to Production
(verified from the GitHub deployments list, December 1, 2026), so **every push to `main` is a live publish**.

## Stack

From `package.json`: Next.js 16 (App Router, `--webpack` builds), React 19, TypeScript, Tailwind 4 +
DaisyUI 5, GSAP, Zod, FontAwesome, Growth Engine SDKs (`@growth-engine/sdk-client` /
`sdk-server`), Vitest.

**npm, not Bun:** the lockfile is `package-lock.json`. Use `npm` / `npx`; never `bun install` here.
🔴 **Install with `npm ci --allow-git=root`** (only git deps this package.json names; `all` would also admit ones pulled in deeper). The Growth Engine SDKs are GitHub dependencies, and npm 12
defaults `allow-git` to `none`, so a plain `npm ci` refuses them, after it has already deleted
`node_modules` (found 2026-12-01).

**Fresh checkout** (a new clone or worktree): `npm ci --allow-git=root`, then copy `.env.local` from
the main checkout (Growth Engine/Turso keys).

## Scripts

- `npm run dev`: local dev (`.claude/launch.json` runs it on port 3100)
- `npm run build`: production build (authoritative gate)
- `npm run typecheck`: `tsc --noEmit`
- `npm test`: Vitest
- `npm run pull-forms`: Growth Engine form pull

No `lint` script is declared.

## Docs

- `GLOSSARY.md`: domain vocabulary.
- `DECISIONS.md`: settled decisions.
- `TEAM_DECISIONS.md`: the July 4, 2026 pre-launch open-call list (historical; outcomes in `DECISIONS.md`).
- `.github/copilot-instructions.md` describes a different project (a "SaaS Starter"); ignore it.
