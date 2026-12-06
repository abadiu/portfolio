# ADR 0002 — Add @astrojs/sitemap

Status: Accepted
Date: 2026-12-05

## Context

The portfolio requires crawlable public pages, canonical URLs, Open Graph metadata, a
sitemap, and robots configuration. The site is fully static.

## Decision

Add `@astrojs/sitemap` and set the canonical `site` URL to the current Netlify address
until a custom domain is confirmed. Generate the sitemap at build time and reference it
from `public/robots.txt`.

## Consequences

- Adds one build integration/dependency.
- The canonical URL must be updated if the site moves to a custom domain.
- Deploy must include the generated sitemap and robots file.