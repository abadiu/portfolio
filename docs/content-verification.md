# Content verification

Internal only. Do not publish this document. The public site ships only verified frontmatter;
missing facts are omitted, never filled with guesses.

Status: the scaffold content is deliberately sparse. Each project currently carries a title,
a one-line concept, a status, a type, and an order. Implementation details, dates, stacks,
metrics, links, and outcomes are intentionally absent until verified.

## Global rules

- No invented dates, durations, users, adoption, revenue, performance metrics, testimonials,
  repository URLs, or demos.
- No "production-ready" claims without verification.
- No direct AI model/API integration claims. AI-assisted development is a workflow, not an integration.
- Distinguish implemented / planned / historical / unverified.
- Personal Dashboard is private. Do not link it publicly or expose credentials, private network
  details, or personal data.
- Never publish `[NEEDS INPUT]`. This document is where missing facts live.

## Safe to publish now

- Project title, type, prototype status, one-line concept, and display order.
- The `overview` fields in the content files, which describe intent and scope rather than
  delivered outcomes.
- No problem/approach/outcome/lesson narrative until those facts are verified.

## Project 1 — Personal Dashboard

| Fact | Status | Note |
|---|---|---|
| Private, extensible personal dashboard; control, privacy, extensibility, independence; reduce subscriptions, accounts, and fragmentation | User-provided direction | Not proof of implementation |
| Confirmed functional direction: general AI output, personal news/briefing, weather, scheduled World Briefings page, overall briefing summary card | Confirmed direction | Verify what is actually built |
| Historical architecture: lightweight frontend, SQLite, modular widget registry, link hub, Docker, Tailscale, briefing archive, Windows 11 ThinkPad T14, Codex | Historical | Check against current code; do not present as current without confirmation |
| Personal contribution: requirements, prioritisation, product direction, architecture/technical decisions, development planning, reviewing/directing Codex | User-provided | Verify specifics before publishing |
| Current status, actual stack, working modules, repo access, dates, screenshots | Unknown | Required before deeper case-study copy |

Safe now: title, type personal, status prototype, overview.
Do not publish: credentials, Tailscale/private network details, personal data, or historical
architecture presented as current.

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

Safe now: title, type product, status prototype, overview.
Do not publish: production-level claims, real users, measured improvements, or the repository URL
until access and current implementation are verified.

## Project 3 — AAT-L3

| Fact | Status | Note |
|---|---|---|
| Bespoke study environment for AAT Level 3 accounting; structure materials and practise concepts | User-provided | Intent |
| Requirements: FAPS, MATS, content editor, Markdown preview, Spreadsheet Lab, formula bar, calculations/exercises, CSV export, study journal, search, import/export, progress tracking, links to official resources | Historical requirements | Distinguish implemented vs. planned |
| Historical stack: Next.js, React, TypeScript, Tailwind | Historical | Verify |
| Current implementation, working features, repository URL, screenshots, dates | Unknown | Required before deeper case-study copy |

Safe now: title, type personal, status prototype, overview.
Do not publish: academic progress, exam results, or personal study data.

## Project 4 — CFD Trading Scanner

| Fact | Status | Note |
|---|---|---|
| Personal market-monitoring app for Trading 212 CFD instruments, short-term momentum, monitoring/alerting rather than manual observation | User-provided | Intent |
| Requirements: instrument universe, filtering, monitoring, momentum/price analysis, technical indicators, conditional signals, entry/stop/target, risk/reward, position sizing, notifications | Historical/intended requirements | Not confirmed as built |
| Platform direction: installable web app/PWA, iPhone-friendly, hourly monitoring ~08:00–21:00 GMT, phone notifications, no Telegram | Intended requirements | Not confirmed as built |
| Automatic trade execution | Do not claim | Must not be represented as implemented |
| Balances, account details, credentials, sensitive trading information | Do not publish | Never |
| Current implementation, repository URL, notifications/PWA status, screenshots, AI involvement | Unknown | Required before deeper case-study copy |

Safe now: title, type personal, status prototype, overview (which explicitly says monitoring only,
no execution).
Do not publish: trading balances, account details, credentials, or any implication of automated execution.

## Project 5 — Local AI Environment

| Fact | Status | Note |
|---|---|---|
| Exploration of running/managing language models locally; control over AI infrastructure; hardware/deployment requirements | User-provided | Exploration |
| Known hardware/tools: Lenovo ThinkPad T14, Windows 11, 16GB RAM, Ollama, Qwen models, local hosting, VPS options, repurposing older iPhones | User-provided | Verify details before publishing |
| Successful model deployment, service, integration, benchmarks, quantisation, API serving, performance results | Do not claim | No confirmed evidence |
| What has actually been tried, what works, current hardware, repository | Unknown | Required before publication |

Safe now: title, type personal, status prototype, overview framed as exploration.
Do not publish: successful hosting, inference benchmarks, quantisation, API serving, or performance results.

## Next intake checklist

- Confirm current status of each project.
- Confirm repository URLs and access (especially Ottimo, AAT, CFD, Local AI).
- Confirm actual stacks vs. historical stacks.
- Confirm which features are implemented vs. planned.
- Confirm any dates/durations Adrian wants published.
- Confirm metrics, testimonials, or links he wants included.
- Confirm publication constraints and whether private repos can be referenced.
- Confirm website, LinkedIn, and email if he wants them published.