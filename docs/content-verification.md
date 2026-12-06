# Content verification

Internal only. Do not publish this document. The public site ships only verified frontmatter;
missing facts are omitted, never filled with guesses.

Status: the entries carry a title, a one-line concept, a status, a type, and an order, plus an
overview and labeled narrative (problem/context/users/approach/outcome) built from confirmed
direction or historical requirements. Where a project has a requirements list, it is exposed
through the optional `intended` field and labelled "Intended capabilities"; it is not presented
as a build log. Dates, stacks, metrics, links, and verified build details remain absent until
confirmed.

## Global rules

- No invented dates, durations, users, adoption, revenue, performance metrics, testimonials,
  repository URLs, or demos.
- No "production-ready" claims without verification.
- No direct AI model/API integration claims. AI-assisted development is a workflow, not an integration.
- Distinguish implemented / planned / historical / unverified.
- Use `intended` for intended/historical requirements and render it separately from `features`; `features` is reserved for verified build features only.
- Personal Dashboard is private. Do not link it publicly or expose credentials, private network
  details, or personal data.
- Never publish `[NEEDS INPUT]`. This document is where missing facts live.

## Safe to publish now

- Project title, type, prototype status, one-line concept, and display order.
- The `overview` fields in the content files, which describe intent and scope rather than
  delivered outcomes.
- Labeled narrative (`problem`, `context`, `users`, `approach`, `outcome`) and `intended`
  capability lists, provided they are explicitly framed as confirmed direction, historical
  requirements, or intended scope. Each entry's `publicationNotes` must state the evidence
  basis and what is not claimed.
- `features` remains reserved for verified build features only. Do not use it for planned,
  historical, or intended items.

## Content model changes

- `src/content.config.ts` now has an optional `intended` array for intended/historical
  requirements.
- `src/pages/work/[slug].astro` renders an "Intended capabilities" section separately from
  "Build and features", with an explicit note that the list is not a claim of implementation.
- `publicationNotes` is rendered as an evidence note on project pages.
- The change is documented in `docs/adr/0004-intended-vs-built-content.md`.

## Project 1 — Personal Dashboard

| Fact | Status | Note |
|---|---|---|
| Private, extensible personal dashboard; control, privacy, extensibility, independence; reduce subscriptions, accounts, and fragmentation | User-provided direction | Not proof of implementation |
| Confirmed functional direction: general AI output, personal news/briefing, weather, scheduled World Briefings page, overall briefing summary card | Confirmed direction; build covers weather, briefing summaries, and manual report intake | General AI output and automated news ingestion remain intended; build verified in private repo |
| Verified architecture: Node 20, Express 5, better-sqlite3, dotenv, vanilla HTML/CSS/JS; registry widget system; additive SQLite migrations; Docker Compose named volume; no published host ports | Verified 2026-12-06 | Private repo commit 7346f21; CI success; no public link/private network details |
| Personal contribution: requirements, prioritisation, product direction, architecture/technical decisions, development planning, reviewing/directing Codex | User-provided | Verify specifics before publishing |
| Current status, actual stack, working modules, repo access, dates, screenshots | Verified 2026-12-06 for stack/features/tests/CI; backups/restore drill and Phase 2 remain | Not publicly launched; no production-durability claim |

Safe now: title, type personal, status prototype, overview, labeled problem/context/users/approach/outcome,
the intended-capabilities list, the verified architecture, the build feature list, and the personal
contribution summary.
Do not publish: credentials, Tailscale/private network details, the private hostname, personal data, or
historical architecture presented as current.

### Personal Dashboard verification update — 2026-12-06

Verified from the private repository `abadiu/personal-dashboard` at commit `7346f21` (2026-12-06); CI run `47652954271` succeeded.

- Stack: Node 20, Express 5.1.0, better-sqlite3 11.10.0, dotenv 16.6.1, node-ical 0.26.1; vanilla HTML/CSS/JS frontend, no client build step.
- Deployment: Docker Compose, non-root Node 20 image, named `dashboard-data` volume, no published host ports; private Tailscale Serve route (private network details not published).
- Build features: task manager with five views, priorities, dates, categories, estimates, and recurrence; categorized link hub with favicon fallback; Open-Meteo weather; optional read-only iCal calendar; Projects & Goals; Learning Centre; Intelligence Hub; Quick Notes; Daily Overview; widget customization; appearance settings; additive migrations with snapshots; health/readiness and security headers; backup/restore scripts.
- Verification: 36 tests (29 dashboard + 7 backup); CI runs `npm ci`, `npm test`, `npm audit --omit=dev --audit-level=high`, and a production Docker build. Latest CI conclusion: success.
- Next: scheduled backups and restore drill, then Phase 2.
- Do not publish: credentials, Tailscale/private network details, the private hostname, personal data, or historical architecture presented as current.

## Project 2 — Ottimo

| Fact | Status | Note |
|---|---|---|
| Motivation: commercially viable software product + Adrian's technical skills; independent, Adrian-directed | User-provided | Confirm before publication |
| Product concept: analyse websites, identify issues, provide meaningful actionable findings | User-provided | Intent, not completed capability |
| Ambitions: URL discovery/validation, crawling, sitemap/robots, structure analysis, technology detection, browser-rendered analysis, evidence collection, performance, accessibility, SEO, prioritised findings, recommendations, verification, reporting | Historical ambitions | Not confirmed as built |
| Lifecycle: URL → Discovery → Crawl → Evidence → Analysis → Findings → Prioritisation → Actions → Verification → Reporting | Historical | Not confirmed as built |
| Historical tech: React, TypeScript, Vite, React Router, Supabase, Netlify Functions, Playwright | Historical | Verify current stack |
| Rebuild direction: Next.js, React, TypeScript, Tailwind, App Router | Historical direction | Verify current stack |
| Principles: evidence-backed, traceable, bounded crawling, replaceable providers, separate collection/interpretation, reliable core before AI; AI deprioritised | User-provided | Useful framing, not a feature claim |
| Personal contribution: product vision, requirements, architecture, priorities, technical decisions, implementation review via AI agents | User-provided | Verify specifics before publishing |
| Repository URL/access (`ottimosite/ottimo` mentioned), current stack, build status, production status, users, metrics, screenshots | Unknown | Verify before publishing |
| Production crawling, comprehensive auditing, real users, measurable performance improvements | Do not claim | Requires verification |

Safe now: title, type product, status prototype, overview, the role summary, labeled problem/context/users/approach/outcome,
the intended-capabilities list, decisions including the historical stack note, and the evidence note.
Do not publish: production-level claims, real users, measured improvements, or the repository URL
until access and current implementation are verified.

## Project 3 — AAT-L3

| Fact | Status | Note |
|---|---|---|
| Bespoke study environment for AAT Level 3 accounting; structure materials and practise concepts | User-provided | Intent |
| Requirements: FAPS, MATS, content editor, Markdown preview, Spreadsheet Lab, formula bar, calculations/exercises, CSV export, study journal, search, import/export, progress tracking, links to official resources | Historical requirements | Distinguish implemented vs. planned |
| Historical stack: Next.js, React, TypeScript, Tailwind | Historical | Verify |
| Current implementation, working features, repository URL, screenshots, dates | Unknown | Required before deeper case-study copy |

Safe now: title, type personal, status prototype, overview, labeled problem/context/users/approach/outcome,
the intended-requirements list, the historical stack labelled "Historical", and the evidence note.
Do not publish: academic progress, exam results, personal study data, or the intended requirements
presented as implemented.

## Project 4 — Warpdrive

| Fact | Status | Note |
|---|---|---|
| Personal market-monitoring app for Trading 212 CFD instruments, short-term momentum, monitoring/alerting rather than manual observation | User-provided | Intent |
| Requirements: instrument universe, filtering, monitoring, momentum/price analysis, technical indicators, conditional signals, entry/stop/target, risk/reward, position sizing, notifications | Historical/intended requirements | Not confirmed as built |
| Platform direction: installable web app/PWA, iPhone-friendly, hourly monitoring ~08:00–21:00 GMT, phone notifications, no Telegram | Intended requirements | Not confirmed as built |
| Automatic trade execution | Do not claim | Must not be represented as implemented |
| Balances, account details, credentials, sensitive trading information | Do not publish | Never |
| Current implementation, repository URL, notifications/PWA status, screenshots, AI involvement | Unknown | Required before deeper case-study copy |

Safe now: title, type personal, status prototype, overview, labeled problem/context/users/approach/outcome,
the intended-requirements/platform list, and the evidence note.
Do not publish: trading balances, account details, credentials, or any implication of automated execution.

## Project 5 — Local AI Environment

| Fact | Status | Note |
|---|---|---|
| Exploration of running/managing language models locally; control over AI infrastructure; hardware/deployment requirements | User-provided | Exploration |
| Known hardware/tools: Lenovo ThinkPad T14, Windows 11, 16GB RAM, Ollama, Qwen models, local hosting, VPS options, repurposing older iPhones | User-provided | Verify details before publishing |
| Successful model deployment, service, integration, benchmarks, quantisation, API serving, performance results | Do not claim | No confirmed evidence |
| What has actually been tried, what works, current hardware, repository | Unknown | Required before publication |

Safe now: title, type personal, status prototype, overview, labeled problem/context/users/approach/outcome,
the known exploration labelled as such, and the evidence note.
Do not publish: successful hosting, inference benchmarks, quantisation, API serving, or performance results.

## Ottimo verification update — 2026-12-06

Verified from the public repository and live Netlify site:

- Repository: `ottimosite/ottimo` (public, MIT). Default branch `master`.
- Latest master commit: 2026-09-26 merge of PR #315 ("feat(audits): implement durable authenticated audit workflow"). Master CI was green for Push on master, Quality Gate, and the scheduled run on 2026-09-26.
- Open PR #317 ("fix: align live audit scope and onboarding limits") is unmerged, updated 2026-11-21, and its Quality Gate plus Netlify deploy checks failed. It is current work, not shipped.
- Live site: `https://ottimo-site.netlify.app/` returns HTTP 200. The page presents a deterministic Wikipedia language-portal fixture (observed 2026-09-20), not a live crawl. It explicitly labels the finding as illustrative and marks unavailable lenses as unavailable.
- Verified stack from README/package.json/source: React 19, TypeScript, Vite, React Router 7, Supabase server-side auth/tenant data, Netlify Functions/Blobs, Playwright + axe-core, Vitest + Testing Library, pgTAP, ESLint, performance and CSS-architecture checks.
- Screenshots captured 2026-12-06 from the live site and stored in `public/images/ottimo/`: desktop hero (1600x1111), product evidence card (1425x1050), report/principles sections (1425x1300), mobile hero (780x1688). All are deterministic-fixture or marketing captures; none is a live customer measurement.

Safe to publish now:

- The verified public repo, live site, stack, test/CI setup, and the deterministic-fixture limitation.
- The screenshots, with captions that say "deterministic fixture" and "not a live crawl."

Still do not claim:

- Live crawling beyond the fixture, comprehensive multi-page auditing, production users, or measured performance improvements.
- That open PR #317 is merged or deployed.
- That the Supabase/Netlify setup is production-provisioned or that credentials/config are safe to describe in detail.

## Next intake checklist

- Confirm current status of each project.
- Confirm repository URLs and access (especially Ottimo, AAT, CFD, Local AI).
- Confirm actual stacks vs. historical stacks.
- Confirm which features are implemented vs. planned.
- Confirm any dates/durations Adrian wants published.
- Confirm metrics, testimonials, or links he wants included.
- Confirm publication constraints and whether private repos can be referenced.
- Confirm website, LinkedIn, and email if he wants them published.