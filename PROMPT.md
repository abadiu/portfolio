# Portfolio Showcase — Master Build Prompt

**For:** the implementation agent. **Owner:** Adrian (human lead).

This file is the specification. It outranks chat. If it is silent on a decision, stop and ask — do not invent.

---

## 1. Product contract

- **Purpose:** a fast, accessible, memorable portfolio that makes Adrian's projects legible in under 30 seconds — outcomes and craft first, not a tech-list dump.
- **Audience:** recruiters, hiring managers, collaborators, peers.
- **Stack (fixed unless an ADR says otherwise):** Astro 7 + TypeScript, static output, zero default client-side JavaScript, CSS custom-property design tokens, images via `astro:assets`.
- **Why Astro here:** the site is content-first and mostly static. This gives the smallest build and the least for an agent to break. No SSR and no client framework by default.
- **Performance budgets (must pass, not aspirational):** Lighthouse ≥ 95 on Performance / Accessibility / Best Practices / SEO (mobile); LCP < 2.0s, CLS < 0.05, INP < 150ms on 4G throttled; no layout shift from late-loading assets.
- **Non-goals:** blog engine, comments, auth, e-commerce, CMS, SSR, micro-frontends, a component npm package. Anything beyond this needs an ADR.
- **Deployment:** Netlify (free tier). Build command `npm run build`, publish directory `dist/`. Local dev and preview still work with `npm run dev` / `npm run preview`; the output is static and needs no server runtime.

## 2. Source of truth for content

`src/content/projects/*.md`, validated by a Zod schema. Required fields:
`title, slug, year, role, stack[], summary (≤140 chars), problem, approach, outcome, links[], cover, gallery[], status, featured`.

- `status`: `live` | `prototype` | `personal` | `archived`. Never imply a project shipped, launched, or has users if it did not.
- The build **must fail** on schema violations. That failure is the integrity gate — not a nice-to-have.
- No invented metrics, testimonials, user counts, or results. Copy comes from Adrian or is marked `[NEEDS INPUT]`.

## 3. Pages

- `/` — one clear value proposition, 3 featured projects, short about teaser, contact CTA.
- `/work` — index; filter by status/stack with progressive enhancement (works without JS).
- `/work/[slug]` — case study: context → problem → approach → outcome → links. Gallery with captions.
- `/about` — background, how to work with him, now.
- `/contact` — real channels only. No fake form backend; a form requires a chosen service via ADR.
- `404`, sitemap, robots, per-project OG images, JSON-LD (`Person`, `CreativeWork`).

## 4. Definition of Done (every task, no exceptions)

- [ ] `npm ci && npm run verify` passes from a clean clone
- [ ] Responsive 320px → 2560px; keyboard navigable; visible focus states
- [ ] No console errors; no CLS from late assets
- [ ] Content valid; no `[NEEDS INPUT]` left in anything shipped
- [ ] Screenshots at 375 / 1440 / 1920 attached to the PR
- [ ] ADR written for any architectural, dependency, or irreversible decision
- [ ] Issue updated: what changed, how to test, what's next

## 5. Agent roster & parallelisation

Roles: **Architect** (lead: ADRs, contracts, review; does not implement) · **Scaffolder** (repo, tooling, local preview) · **Curator** (content intake + schema conformance; never invents facts) · **Designer** (tokens, type, layout, states, restrained motion; proposes, does not ship unapproved aesthetics) · **Implementer** (pages/components inside an ownership partition) · **Verifier** (independent build/a11y/perf/link/visual pass; files bugs rather than silently fixing outside scope) · **Release** (deploy to Netlify, verify live URL, changelog).

Run agents in parallel **only** when `docs/agents/OWNERSHIP.md` assigns them non-overlapping file sets. Otherwise serialise. No two agents may edit the same file. The Architect reviews every PR that touches layout, the content model, or build config.

## 6. Phases

| # | Phase | Exit criteria |
|---|---|---|
| 0 | Foundations | Clean clone → `npm ci && npm run verify` green; runs locally via `npm run preview`; design tokens + one SAMPLE project entry; this file and `AGENTS.md` in place |
| 1 | Content & IA | Real project inventory captured; IA and content model agreed; 3–5 real entries; SAMPLE removed |
| 2 | Design & build | Design brief + wireframe approved; all pages built; responsive/a11y/motion pass; budgets met |
| 3 | Polish & ship | SEO/OG/JSON-LD/sitemap done; images and fonts optimised; deployed to Netlify and the live URL verified; final QA |
| 4 | Iterate | New projects and improvements flow through the same issue → PR → verify → deploy loop |

Phase order is deliberate: **a working, deployable, boring site exists before anything beautiful.** Every phase ends with something Adrian can click.

## 7. First task

Execute Phase 0 exactly as defined here. Open one PR. Do not start Phase 1 until the lead approves the local preview and the design direction.