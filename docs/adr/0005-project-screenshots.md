# 0005 — Add live-site screenshots to project case studies

Status: Accepted
Date: 2026-12-06
Deciders: Adrian Badiu

## Context

The project entries were largely intent and historical-requirement narratives. Ottimo has a public repository and a live Netlify site, and the live site includes a deterministic audit fixture that shows how a finding is linked to its evidence, confidence, and next action without presenting a snapshot as a live customer measurement. Screenshots make that evidence visible. The content model already had `cover` and `gallery`, but the case-study template did not render them, and `gallery` was only an array of strings with no alt text or dimensions.

## Decision

- Add an optional `screenshots` array to the project content schema. Each item has a `/images/`-relative `src`, required `alt`, optional `caption`, explicit `width` and `height`, and a `layout` of `wide` or `mobile`.
- Store pre-optimised WebP captures in `public/images/<project>/`. The first image loads eagerly; the rest lazy-load. Width and height attributes prevent layout shift.
- Render a "Live site" section on the case-study page when `screenshots` exists. Captions state the capture source and date and distinguish deterministic fixtures from live measurements.
- Keep `gallery` for compatibility, but use `screenshots` for new evidence so accessibility text and dimensions are explicit.
- Add screenshots only from public, approved Netlify URLs. Do not capture private dashboards, trading accounts, or personal data. Label captures with the date and source.
- Update the internal content-verification guide with the evidence basis and the remaining non-claims.

## Consequences

- Ottimo gains four screenshots from the live site: desktop hero, product evidence card, report/principles sections, and mobile hero, captured 2026-12-06.
- The case-study template gains an image gallery; the schema remains additive and optional, so existing entries stay valid.
- The same pattern can be used for future projects only after a public URL or owner-confirmed screenshots are available.
- Images are static assets; there is no image CMS and no build-time network call.