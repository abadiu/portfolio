# 0004 — Separate intended requirements from built features

- Status: Accepted
- Date: 2026-12-05
- Deciders: Adrian Badiu

## Context

The project entries include confirmed product direction and historical requirements, but not
verified build features. The original `features` field is presented under "Build and notable
features", which would imply implementation. Expanding the entries with requirements without
changing that field would risk presenting intended or historical work as built.

## Decision

Add an optional `intended` array to the project content schema and render it as a separate
"Intended capabilities" section. The section explicitly states that the list contains intended or
historical requirements and is not a claim that the features are implemented.

Keep `features` for verified build features only. Add a `publicationNotes` field to each entry
where the evidence basis or limits need to be stated; it is rendered as an evidence note on the
project page. Do not use the `intended` list for unverified build claims, and do not remove the
existing `features` field for existing entries.

## Consequences

- Content that is not verified as built can be published with a clear label.
- Readers can distinguish intended/historical requirements from built features.
- Future entries with verified build features can populate `features` and keep `intended` for
  additional planned items.
- The schema is additive and optional; existing content remains valid.
- The internal content verification guide and this ADR record the boundary.