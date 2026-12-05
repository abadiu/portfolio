# AGENTS.md — working in this repo

Read `PROMPT.md` before any change. It is the build spec. This file is the working ritual.

## Start every task with

1. Read `PROMPT.md` — confirm the phase and the Definition of Done.
2. `git status && git log --oneline -5` — know the current state.
3. Create the branch for the issue: `feat/<issue-id>-<slug>`.

## Commands (npm only; lockfile is committed)

- `npm ci` — clean install. Always.
- `npm run dev` — local dev server.
- `npm run build` — production build. Must pass.
- `npm run preview` — serve the build.
- `npm run verify` — typecheck + production build (the build validates the content schema, so invalid content fails here).

## Boundaries

- Never `npm install <pkg>` or change stack/tsconfig/build config without logging an ADR in `docs/adr/`.
- Never commit `dist/`, `.astro/`, or `.env*`.
- Content lives in `src/content/projects/*.md`. The schema is the contract; invalid content must fail the build.
- Do not invent facts about Adrian or his projects. `[NEEDS INPUT]` is a valid, honest state — a fabricated metric is not.
- Touch only files in your ownership partition (`docs/agents/OWNERSHIP.md`). No drive-by refactors.

## Definition of Done

`npm run verify` green + screenshots at 375/1440/1920 + PR updated + no `[NEEDS INPUT]` in shipped content.

Report back with: what changed, how it was verified, and what you did not do.