---
title: "Personal Dashboard"
summary: "A private, self-hosted dashboard for tasks, links, weather, calendar, projects, learning, and reports."
status: prototype
type: personal
featured: true
order: 2
role: "Product owner and developer (AI-assisted)"
stack: ["Node 20", "Express 5", "SQLite", "Docker Compose"]
overview: "I've built a private, self-hosted, extensible dashboard to bring together information and tools I already use across different services. The aim is more control over personal infrastructure, less dependence on fragmented third-party tools, and a central place for daily information and briefings. Additional modules are still in development."
problem: "I currently access information and tools across multiple services and applications. My motivation is to gain greater control over personal infrastructure, reduce dependence on external services and unnecessary subscriptions, and replace fragmented interfaces with a single, extensible dashboard."
context: "The dashboard is intended to act both as a replacement for selected third-party functions and as a central gateway to services I already use. The current build covers weather, briefing summaries, and manual report intake; general AI output, automated personal news ingestion, and a dedicated scheduled World Briefings page remain intended, not built. Additional information modules are in development. The repository is private."
users: "The intended user is me, for my own daily information and tooling. The project is private; I don't publish users, accounts, or personal data."
approach: "My product principles are ownership and control, privacy, extensibility, independence, a unified command centre, integration with existing tools, and minimising unnecessary subscriptions and accounts. I want the dashboard to be modular so new widgets and information sources can be added without rewriting the whole experience. I am heavily involved in product requirements, feature prioritisation, product direction, architecture and technical decisions, development planning, and reviewing/directing Codex implementation; AI coding agents contribute to implementation."
intended: [
  "General AI output.",
  "Automated personal news ingestion.",
  "A dedicated page for scheduled World Briefings.",
  "Additional information modules."
]
decisions: [
  "Verified architecture: Node 20, Express 5, better-sqlite3, dotenv, and a vanilla HTML/CSS/JS frontend; a registry-based widget system; additive SQLite migrations; Docker Compose with a named data volume and no published host ports. The deployment is private; no public link is published.",
  "Product direction: I want the dashboard to act both as a replacement for selected third-party functions and as a central gateway to services I already use."
]
features: [
  "Node 20, Express 5, better-sqlite3, dotenv, and node-ical, with a vanilla HTML/CSS/JS frontend and no client-side build step.",
  "Docker Compose deployment with a non-root Node 20 image, a named dashboard data volume, and no published host ports.",
  "Persisted task manager with Inbox, Today, Upcoming, Someday, and Done views; priorities, scheduled/due dates, categories, estimates, and daily/weekday/weekly/monthly recurrence.",
  "Categorized link hub with inline editing and local favicon fallback.",
  "Open-Meteo weather with no API key or account.",
  "Optional read-only iCal calendar with private feed handling and recurrence expansion; the feed stays server-side.",
  "Projects & Goals with goals, projects, configurable areas, ordered milestones, filters, task links, and Daily Overview integration.",
  "Learning Centre for programmes, modules, study sessions, practice scores, revision topics, and linked revision tasks.",
  "Intelligence Hub for manual report intake, categories, search, filters, bookmarks, read state, and a latest-report card; legacy briefing routes are supported.",
  "Quick Notes autosave, Daily Overview, widget customization, and appearance settings for light/dark mode, background uploads, and shared wash colors.",
  "Additive SQLite migrations with pre-migration snapshots, health/readiness checks, security headers, and a non-root container.",
  "36 automated tests covering widget registration, layout, notes, reports, iCal parsing, migrations, tasks, projects, and database preservation; CI runs tests, npm audit, and a production image build.",
  "Backup/restore scripts with verified SQLite snapshots, checksums, integrity checks, and row-count comparisons; scheduled backups and a restore drill remain the next phase."
]
outcome: "Status: prototype / in development. Verified in the private repository: the stack, deployment model, core modules, migrations, security/health checks, 36 tests, and CI are in place. The project is not publicly launched. Scheduled backups and a restore drill remain the next phase; I don't claim public users, production durability, or a completed backup drill."
publicationNotes: "This entry is based on the current private repository (verified 2026-12-06) and its README/CI. The `features` list is limited to verified build details; `intended` remains planned/historical. The repository is private, so no link or private infrastructure details are published. Backups are scripted but not scheduled/drilled; no public launch or production-durability claim is made."
---