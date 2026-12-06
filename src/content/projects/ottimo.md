---
title: "Ottimo — Website Performance Optimisation Platform"
summary: "A platform for analysing websites and turning findings into prioritised, actionable recommendations."
status: prototype
type: product
featured: true
order: 1
role: "Product owner and technical lead (AI-assisted development)"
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
  "Historical technical context (verify current stack): the project has been discussed as React, TypeScript, and Vite, with a newer rebuild direction of Next.js, React, TypeScript, Tailwind CSS, and the App Router. The current stack and repository access still need verification."
]
outcome: "Status: prototype / in development. Ottimo is not claimed to be a production analysis engine. No production-level crawling, comprehensive auditing, real users, or measured performance improvements are claimed. Current implementation, build status, and repository access require verification."
publicationNotes: "This entry is built from Adrian's confirmed motivation and the project's historical design direction. The intended capabilities and lifecycle are intended requirements, not a claim that crawling, analysis, or reporting is implemented. The historical technical context is labelled as such; the current stack, build status, and repository access still need verification."
---