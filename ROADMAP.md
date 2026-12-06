# Roadmap

Current status: **live and maintained**. Last production deploy: 2026-12-06 (Netlify deploy `6b1578459b7ec2bed303ec1a`). Phase 3 is complete; Phase 4 is in progress. Ottimo live-site screenshot evidence, first-person project copy, Personal Dashboard verified build details, and Warpdrive verified build details were added on 2026-12-06 (four Ottimo images, public image assets, ADR 0005, first-person case-study copy, Personal Dashboard stack/features/36-test verification, Warpdrive stack/features/62-test verification).

## Phase status

| Phase | Status | Notes |
|---|---|---|
| 0 Foundations | Complete | Clean clone → `npm ci && npm run verify`; Astro 7 static scaffold; design tokens; `AGENTS.md`/`PROMPT.md`. |
| 1 Content & IA | Complete | Five real project entries; Zod-validated content model; work index; no SAMPLE entry. |
| 2 Design & build | Complete | Home, Work, case studies, About, Contact, 404; responsive layout; evidence/intended distinction; design system. |
| 3 Polish & ship | Complete | Sitemap/robots/JSON-LD/SEO; fonts/images; Netlify deploy; live URL verified; axe/responsive checks. |
| 4 Iterate | In progress | Verified build details, fresh screenshots, publishable links, content freshness. |

## Shipped

- Astro 7 + TypeScript static site; no client-side framework; minimal JS.
- Five project case studies: Ottimo, Personal Dashboard, Warpdrive, AAT-L3, Local AI Environment.
- Content model with an optional `intended` array; `features` reserved for verified build features; evidence notes via `publicationNotes`; ADR 0004.
- Case-study expansion with labelled confirmed/historical direction, intended capability lists, and explicit non-claims.
- Ottimo case-study screenshot gallery from the live Netlify site (4 images, captured 2026-12-06), with a `screenshots` schema field, case-study rendering, and ADR 0005.
- First-person project copy across the five case studies and the contact meta description; brand/title/footer names remain as attribution.
- Personal Dashboard verified build details: private repository, Node 20/Express 5/SQLite/vanilla stack, 36 tests, CI, Docker deployment; no public link or private network details.
- Warpdrive verified build details: private repository, Next.js/FastAPI/PostgreSQL/Docker Compose stack, 40-stock US screener, simulations/validation, PWA/Web Push, 62 backend tests; monitoring/research only; no public link or private network details.
- Sitemap, robots, per-project JSON-LD, sitemap index, OG images, responsive layout.
- PR → verify → merge → Netlify deploy → live check loop. PRs #1 and #2 merged; PRs #4 and #5 merged (Ottimo screenshots/first-person copy; Personal Dashboard verified build); PR #6 merged (Warpdrive verified build details and ledger/roadmap updates).

## Next (clear priorities)

1. **Verified build details.** Ottimo, Personal Dashboard, and Warpdrive are done: Ottimo has a public repo/live site; Personal Dashboard has a verified private build (stack, 36 tests, CI); Warpdrive has a verified private build (stack, 40-stock US screener, simulations/validation, PWA/Web Push, 62 backend tests, monitoring/research-only boundary) and is deployed as production deploy 6b1578459b7ec2bed303ec1a. For the remaining projects, confirm the current repo/source, actual stack, working features, dates, and publishable links/permissions. Add a `features` section only after verification; keep `intended` for planned/historical items.
2. **Fresh case-study screenshots.** Ottimo live-site screenshots are added. Capture fresh portfolio QA screenshots and case-study shots for the remaining projects; the existing `docs/screenshots/` captures still predate the 2026-12-06 case-study expansion.
3. **Publishable links/permissions.** Decide which repos/links can be public. Ottimo is public; Personal Dashboard and Warpdrive stay private; AAT/Local AI links need verification. Do not publish credentials, private network details, trading balances, or academic progress.
4. **Content freshness.** Review each entry when the project changes; update the evidence note, status, and last-verified date. Keep `features` and `intended` separate.
5. **Release re-check.** On major changes: `npm ci && npm run verify`, axe 0 violations, 375/1440/1920 visual check, Lighthouse budget, live URL check. Update screenshots/README/ROADMAP if status or scope changes.
6. **Optional.** New projects, portfolio copy refreshes, or a small "now" section on About if Adrian wants it.

## Not planned / out of scope

Per the build spec: blog engine, comments, auth, e-commerce, CMS, SSR, micro-frontends, a component npm package, and a client-side framework. Any of these needs a new ADR.

## Definition of done

For any content/code change:

- `npm ci && npm run verify` green from a clean clone.
- Axe 0 violations; no horizontal overflow at 375/1440; keyboard/focus check.
- No `[NEEDS INPUT]` in shipped content; no invented metrics/dates/links.
- PR merged; live site updated and checked at the live URL.
- ADR for architectural/dependency/irreversible decisions.
- README/ROADMAP updated if status, scope, or next steps change.

## Repo hygiene

- `main` is the only active branch.
- Merged feature branches are deleted; no stale PR heads.
- Release loop: branch → `npm run verify` → PR → merge → Netlify deploy → live 1440/375 check.
- No open PRs after this maintenance PR merges.