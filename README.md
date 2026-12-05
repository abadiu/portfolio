# portfolio

Private. An agentic-first portfolio and project showcase for Adrian.

**Status:** scaffold only — Phase 0 in progress.

## What this is

A fast, static, accessible site that makes Adrian's projects legible quickly: outcomes first, craft shown, no filler.

## Read first

- [`PROMPT.md`](PROMPT.md) — the build spec: product contract, content model, page inventory, phases, agent roster.
- [`AGENTS.md`](AGENTS.md) — how to work in this repository.

## Develop

Requires Node 20+.

```bash
npm ci
npm run dev
```

## Verify

```bash
npm run verify
```

## Deploy

Cloudflare Pages — the free tier supports private repositories. Build: `npm run build`, output: `dist`.

GitHub Pages is not assumed: it needs a paid plan for private repos.

## Why Astro

Content-first and static by default, with minimal client JavaScript. This is a showcase, not an application — SSR and client frameworks add build time and failure modes for no user benefit here.