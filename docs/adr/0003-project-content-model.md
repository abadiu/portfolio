# ADR 0003 — Extend the project content model for case studies

Status: Accepted
Date: 2026-12-05

## Context

The case-study template needs role, team, project type, an overview, optional problem/approach/
outcome sections, metrics, lessons learned, and publication notes. The existing schema requires
year, stack, problem, approach, and outcome for every project, which would force unverified
content into the build.

## Decision

Extend the schema additively:

- Make `year`, `stack`, and the narrative sections optional so a project can be published
  with verified facts only.
- Add `type`, `order`, `overview`, `metrics`, `lessons`, `differently`, and
  `publicationNotes`.
- Keep the existing status enum for now; in-development projects use `prototype`.
- Keep build-time Zod validation. No external CMS.
- Render only sections that exist; never render placeholders on the public site.

## Consequences

- Content entries must be updated to the new optional fields.
- The work index and case-study pages must handle missing fields gracefully.
- `docs/content-verification.md` tracks facts that still require Adrian's confirmation.
- Further schema changes require a new ADR.