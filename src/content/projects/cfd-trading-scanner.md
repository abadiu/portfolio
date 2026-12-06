---
title: "CFD Trading Scanner"
summary: "A personal scanner for Trading 212 CFD instruments, built for monitoring and conditional alerts."
status: prototype
type: personal
featured: true
order: 3
overview: "A personal market-monitoring application for scanning Trading 212 CFD instruments for potential short-term momentum opportunities. The focus is a repeatable monitoring and alerting workflow — filtering, analysis, conditional signals and notifications — rather than manual observation. The scanner is intended for monitoring only and does not execute trades."
problem: "Manual market monitoring is reactive and hard to repeat. The project is a personal market-monitoring application intended to scan Trading 212 CFD instruments for potential short-term momentum opportunities and notify Adrian when specified conditions are met, rather than relying on manual observation."
context: "These are historical requirements and intended platform direction, not confirmation of completed functionality. The scanner is monitoring only; it does not execute trades. No trading balances, account details, credentials, or sensitive trading information are published."
users: "The intended user is Adrian, for personal market monitoring."
approach: "The engineering challenge is turning market-monitoring requirements into a repeatable, conditional scanning and notification workflow. The intended system filters the instrument universe, monitors price and momentum data, evaluates technical indicators and conditional signals, calculates entry, stop-loss, target, risk/reward, and position-sizing parameters, and notifies Adrian when the configured conditions are met. Automated trade execution is not part of the described scope and is not claimed."
intended: [
  "Trading 212 UK CFD instrument universe.",
  "Instrument filtering.",
  "Market monitoring.",
  "Momentum analysis.",
  "Price movement analysis.",
  "Technical indicators.",
  "Conditional trade signals.",
  "Entry conditions.",
  "Stop-loss and target calculations.",
  "Risk/reward calculations.",
  "Position sizing.",
  "Notifications when specified conditions are met.",
  "Installable web application / PWA.",
  "iPhone-friendly interface.",
  "Hourly monitoring between approximately 08:00 and 21:00 GMT.",
  "Phone notifications.",
  "No Telegram dependency."
]
decisions: [
  "Monitoring only: the scanner is not a trade-execution system. Automated execution must not be represented as implemented.",
  "Risk parameters: entry conditions, stop-loss and target calculations, risk/reward, and position sizing are part of the intended signal workflow; actual implementation and Adrian's current parameters require verification."
]
outcome: "Status: prototype / intended monitoring tool. The scanner is described as monitoring only and does not execute trades. No trading balances, account details, credentials, performance results, or automated-execution claims are published. Current implementation, repository access, notification/PWA status, and the degree of AI-assisted development require verification."
publicationNotes: "This entry is built from the project's intended requirements and platform direction. The feature and platform lists are intended requirements, not confirmation of completed functionality. The scanner is monitoring only; automated trade execution is not claimed or implemented. Personal trading information is deliberately excluded."
---