# 08 - Blog in the new design, latest posts on the homepage

**What to build:** The blog list, topic and post pages match the rest of the site, every post ends with the shared closing section, and the homepage shows the three newest posts.

Spec: `.scratch/2027-full-site/spec.md`. Copy: `Incoming/2026-12-23 Jake/recursive-2027-site-changes.md` ("the brief").

**Blocked by:** 01, 03

**Status:** ready-for-agent

- [ ] List, topic and post pages use the 2027 design; article text stays comfortable to read, and tables, images, code and quotes in post bodies are styled
- [ ] The old end-of-post prompt is replaced by the closing section; "Book a Consult" is gone from the dictionaries
- [ ] Post addresses, bodies, structured data, topic links, related posts and on-demand rendering of new posts are unchanged
- [ ] The homepage section "Latest from the blog" sits between Team and the closing section and shows the three newest published posts
- [ ] The homepage refreshes on its own: it is revalidated on a timer, not frozen at build. With no database or no posts, the section is not rendered and the build passes
- [ ] Selection of the three newest published posts is unit tested with fixtures
- [ ] The report says which views could not be seen without `.env.local`
- [ ] `npm run typecheck`, `npm test` and `npm run build` green
