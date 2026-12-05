# ADR 0001 — Self-hosted type with Fontsource

Status: Accepted
Date: 2026-12-05

## Context

The portfolio needs a distinctive editorial type system: an expressive display face,
a readable sans, and a restrained mono for metadata. A runtime Google Fonts link would add
a third-party request, a privacy consideration, and a layout-shift risk. System fonts are
reliable but less characterful.

## Decision

Use Fontsource packages, bundled and self-hosted by Astro:

- Fraunces Variable for display headings.
- Manrope Variable for interface and body text.
- IBM Plex Mono for metadata, labels, and technical details.

Load the fonts once in the base layout, with system-font fallbacks. Do not load font
families that the design does not use.

## Consequences

- Adds three npm dependencies; font files are included in the static build.
- Removes the runtime font CDN request and its layout-shift risk.
- Font payload must stay reasonable; revisit if performance budgets are affected.
- Future type changes require a new ADR.