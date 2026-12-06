# portfolio

An agentic-first portfolio and project showcase for Adrian. Live: https://adrian-portfolio-2026.netlify.app

**Status:** Live on Netlify — Phase 3 complete; Phase 4 (iterate) in progress. Last updated 2026-12-06.

## What this is

A fast, static, accessible Astro site that makes Adrian's projects legible quickly: confirmed outcomes and intended work first, craft shown, no filler. It includes a filterable work index, five project case studies, about/contact pages, sitemap, and JSON-LD.

The site distinguishes confirmed direction and historical requirements from verified build features. Each case study has an evidence note; intended requirements are rendered separately from build features. Build sections are filled only after verification.

## Read first

- [ROADMAP.md](ROADMAP.md) — current phase status, shipped work, and next priorities.
- [PROMPT.md](PROMPT.md) — original build spec. It is a historical document; the Zod schema and ADRs are the current contract.
- [AGENTS.md](AGENTS.md) — working rules for this repository.
- [docs/deploy.md](docs/deploy.md) — Netlify setup and redeploy notes.
- [docs/adr/](docs/adr/) — architectural decisions (0001–0004).

## Projects

All five are prototypes/learning projects; none is claimed as production/live with users. Each project name links to its live case study.

| Project | Type | Status |
|---|---|---|
| [Ottimo — Website Performance Optimisation Platform](https://adrian-portfolio-2026.netlify.app/work/ottimo/) | Product | Prototype |
| [Personal Dashboard](https://adrian-portfolio-2026.netlify.app/work/personal-dashboard/) | Personal | Prototype |
| [Warpdrive](https://adrian-portfolio-2026.netlify.app/work/warpdrive/) | Personal | Prototype |
| [AAT-L3 — Accounting Study Platform](https://adrian-portfolio-2026.netlify.app/work/aat-l3-study-app/) | Personal | Prototype |
| [Local AI Environment](https://adrian-portfolio-2026.netlify.app/work/local-ai-environment/) | Personal | Prototype |

## Develop

Requires Node >=22.23.4 (Netlify builds with Node 24 via `netlify.toml`).

```bash
npm ci
npm run dev      # http://localhost:4321
```

Production preview:

```bash
npm run verify
npm run preview
```

## Verify

`npm run verify` runs the Astro/TypeScript check and the production build. It is the release gate; the Zod content schema is validated during the build, so invalid content fails.

```bash
npm run verify
```

## Content model

Project content lives in `src/content/projects/*.md`, validated by the Zod schema in `src/content.config.ts`. The schema is the contract. `features` is reserved for verified build features; `intended` is for intended/historical requirements and is rendered separately with an explicit non-implementation note. `publicationNotes` records the evidence basis and what is not claimed.

See [ADR 0003](docs/adr/0003-project-content-model.md) and [ADR 0004](docs/adr/0004-intended-vs-built-content.md). The repository is public; keep build details out until verified.

## Hosting

The site is live at https://adrian-portfolio-2026.netlify.app. Netlify is connected; `netlify.toml` uses `npm run build` and `dist`. See [docs/deploy.md](docs/deploy.md) for setup and redeploy notes. To redeploy from a verified local build with the Netlify CLI:

```bash
npm run verify
netlify deploy --dir=dist --prod --no-build
```

## Quality

- `npm run verify`: typecheck + production build (current tree: 0 errors/warnings; build succeeds).
- Axe: 0 violations on the five expanded case studies at 1440 (last run).
- Live checks: 1440/375; no horizontal overflow; evidence notes and intended sections present where applicable.
- Screenshots: `docs/screenshots/` for visual QA. The captures predate the 2026-12-06 case-study expansion; the visual layout is unchanged. Capture fresh case-study shots when verified build details are added.
- Ottimo evidence: four screenshots from the live Netlify site in `public/images/ottimo/` (desktop hero, product evidence card, report/principles sections, mobile hero), captured 2026-12-06 and labelled as deterministic-fixture or marketing captures. See [ADR 0005](docs/adr/0005-project-screenshots.md).
- Performance budgets: see `PROMPT.md` (Lighthouse >=95 on the four mobile categories; LCP/CLS/INP limits). Lighthouse is part of the release gate.

## Why Astro

Content-first and static by default, with minimal client JavaScript. This is a showcase, not an application — SSR and client frameworks add build time and failure modes for no user benefit here. The work index is filterable with progressive enhancement.

## Public content

The repository is public. Keep credentials, private network details, personal data, and sensitive trading information out of `src/content` and the README. Personal Dashboard is private; its case study describes direction, not access. CFD content is monitoring-only; no account/credential details. AAT content excludes academic progress and exam results.