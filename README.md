# portfolio

An agentic-first portfolio and project showcase for Adrian.

**Status:** scaffold only — Phase 0 in progress.

## What this is

A fast, static, accessible site that makes Adrian's projects legible quickly: outcomes first, craft shown, no filler.

## Read first

- [`PROMPT.md`](PROMPT.md) — the build spec: product contract, content model, page inventory, phases, agent roster.
- [`AGENTS.md`](AGENTS.md) — how to work in this repository.

## Develop

Requires Node 22.23.4+.

```bash
npm ci
npm run dev
```

## Verify

```bash
npm run verify
```

## Hosting (Netlify)

Connect the repo to Netlify: build command `npm run build`, publish directory `dist/`
(see `netlify.toml`). Free tier is enough. Local dev and preview still work with
`npm run dev` / `npm run preview` on `http://localhost:4321`.

## Why Astro

Content-first and static by default, with minimal client JavaScript. This is a showcase, not an application — SSR and client frameworks add build time and failure modes for no user benefit here.