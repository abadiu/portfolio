---
title: "Ottimo — Website Performance Optimisation Platform"
summary: "A platform for analysing websites and turning findings into prioritised, actionable recommendations."
status: prototype
type: product
featured: true
order: 1
role: "Product owner and technical lead (AI-assisted development)"
stack: ["React", "TypeScript", "Vite", "React Router", "Supabase", "Netlify Functions", "Netlify Blobs", "Playwright", "Vitest"]
links:
  - label: "Live site"
    url: "https://ottimo-site.netlify.app/"
  - label: "Source code (public)"
    url: "https://github.com/ottimosite/ottimo"
screenshots:
  - src: "/images/ottimo/hero-desktop.webp"
    alt: "Ottimo's live marketing site on desktop, showing the hero headline, call-to-action, and an illustrative audit card."
    caption: "Live site, desktop hero (1440px). The finding card is an illustrative deterministic fixture, not a customer audit."
    width: 1600
    height: 992
    layout: wide
  - src: "/images/ottimo/evidence-desktop.webp"
    alt: "Ottimo's product evidence card showing a finding, evidence status, confidence, next action, and unavailable audit lenses."
    caption: "The evidence pattern: finding, evidence, confidence, next action, and explicitly unavailable lenses. Deterministic fixture, not a live crawl."
    width: 1425
    height: 1050
    layout: wide
  - src: "/images/ottimo/report-sections.webp"
    alt: "Ottimo's report structure and product principles, showing the four-part report and the standard of not inventing numbers."
    caption: "The report structure and product principles: what you receive, and the standard of saying 'unknown' rather than inventing a number."
    width: 1425
    height: 1300
    layout: wide
  - src: "/images/ottimo/hero-mobile.webp"
    alt: "Ottimo's live marketing site on a mobile viewport, showing the hero headline, copy, and call-to-action."
    caption: "Live site, mobile hero (390px), captured 2026-12-06."
    width: 780
    height: 1688
    layout: mobile
overview: "An independent product aimed at analysing websites and turning findings into prioritised, actionable recommendations. The intended workflow runs from URL discovery and crawling through evidence collection, analysis, prioritisation and reporting, with a focus on traceable, evidence-backed findings. AI features were deliberately deprioritised while the core analysis engine is developed."
problem: "Ottimo is an independent product aimed at making website performance and quality problems easier to understand and act on. The central idea is to analyse a website, identify issues, and turn them into prioritised, actionable findings rather than a raw report."
context: "The project has two confirmed motivations: developing a commercially viable software product and developing Adrian's own technical skills. It is an independent product primarily directed by Adrian. The intended analysis lifecycle is described as URL → Discovery → Crawl → Evidence → Analysis → Findings → Prioritisation → Actions → Verification → Reporting."
users: "The intended user is someone who needs to understand a website's performance, accessibility, and discoverability and turn the findings into concrete actions. The project is commercial in direction, but no users, customers, or adoption figures are claimed."
approach: "The design approach is evidence-backed and traceable: findings should be tied to collected evidence, crawling should be bounded, and data collection should be separated from interpretation. Analysis providers are intended to be replaceable so the core engine does not depend on a single provider. The priority is a reliable core analysis engine before extensive AI functionality; AI features were deliberately deprioritised while the core engine is developed."
intended: [
  "URL discovery and validation.",
  "Website crawling.",
  "Sitemap and robots.txt processing.",
  "Website structure analysis.",
  "Technology detection.",
  "Browser-rendered analysis.",
  "Evidence collection.",
  "Performance analysis.",
  "Accessibility analysis.",
  "SEO and discoverability considerations.",
  "Prioritised findings.",
  "Actionable recommendations.",
  "Verification workflows.",
  "Reporting."
]
decisions: [
  "Evidence-backed findings: every finding should be traceable to the evidence that supports it.",
  "Bounded crawling: analysis should respect scope and resource limits rather than crawl without bounds.",
  "Replaceable analysis providers: the engine should support interchangeable analysis sources.",
  "Separate collection from interpretation: data collection and analysis should have clear boundaries.",
  "Core engine first: a reliable core analysis engine before extensive AI functionality.",
  "Verified technical context: the public repository uses React, TypeScript, and Vite with React Router; Supabase provides server-side authentication and tenant data; Netlify Functions and Blobs provide the audit endpoints and durable storage. The earlier Next.js/Tailwind App Router direction is historical and is not the current stack."
]
features: [
  "React 19 + TypeScript + Vite frontend with React Router routes.",
  "Supabase authentication with a server-side session boundary, email verification, and tenant/workspace ownership.",
  "Netlify Functions for authentication and audit endpoints, Netlify Blobs for durable storage, and a background audit worker.",
  "A bounded audit pipeline that collects evidence, labels findings as measured, inferred, or unavailable, prioritises them, and defines next actions.",
  "A deterministic Wikipedia language-portal fixture for reproducible demos and CI, rather than a live third-party crawl.",
  "Vitest + Testing Library unit/component tests, Playwright + axe-core end-to-end and accessibility checks, pgTAP database contract tests, ESLint, and performance/CSS architecture checks.",
  "Security headers and server-side tenant checks on the deployed surface."
]
outcome: "Status: prototype / independent product. The public repository and live site are verified; master CI was green through the 2026-09-26 merge of the durable authenticated audit workflow. The live example uses a deterministic Wikipedia language-portal fixture, not a live crawl. Open PR #317 (live audit scope and onboarding limits) is unmerged with a failing Quality Gate as of 2026-11-21. No production users, live-crawl claims, or measured performance improvements are claimed."
publicationNotes: "This entry combines confirmed direction, the verified public repository, and captures from the live Netlify site on 2026-12-06. The product UI shown is a deterministic fixture; it is not a live customer measurement. Open PR #317 is current work, not a shipped feature. The intended capabilities list remains a requirements set; only items in `features` are claimed as built. The historical Next.js/Tailwind direction is labelled as historical."
---