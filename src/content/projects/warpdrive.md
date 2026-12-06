---
title: "Warpdrive"
summary: "A personal scanner for Trading 212 CFD instruments, built for monitoring and conditional alerts."
status: prototype
type: personal
featured: true
order: 3
overview: "I'm building a personal market-monitoring application to scan Trading 212 CFD instruments for potential short-term momentum opportunities. The focus is a repeatable monitoring and alerting workflow — filtering, analysis, conditional signals and notifications — rather than manual observation. The scanner is monitoring only and does not execute trades."
problem: "Manual market monitoring is reactive and hard to repeat. I wanted a personal market-monitoring application to scan Trading 212 CFD instruments for potential short-term momentum opportunities and notify me when specified conditions are met, rather than relying on manual observation."
context: "These are historical requirements and intended platform direction, not confirmation of completed functionality. The scanner is monitoring only; it does not execute trades. No trading balances, account details, credentials, or sensitive trading information are published."
users: "The intended user is me, for personal market monitoring."
approach: "The engineering challenge is turning market-monitoring requirements into a repeatable, conditional scanning and notification workflow. I intend the system to filter the instrument universe, monitor price and momentum data, evaluate technical indicators and conditional signals, calculate entry, stop-loss, target, risk/reward, and position-sizing parameters, and notify me when the configured conditions are met. Automated trade execution is not part of the described scope and is not claimed."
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
  "Monitoring only: I am not building a trade-execution system. Automated execution must not be represented as implemented.",
  "Risk parameters: entry conditions, stop-loss and target calculations, risk/reward, and position sizing are part of the intended signal workflow; actual implementation and my current parameters still need verification."
]
outcome: "Status: prototype / intended monitoring tool. I describe the scanner as monitoring only and it does not execute trades. I don't publish trading balances, account details, credentials, performance results, or automated-execution claims. Current implementation, repository access, notification/PWA status, and the degree of AI-assisted development still need verification."
publicationNotes: "This entry is built from the project's intended requirements and platform direction. The feature and platform lists are intended requirements, not confirmation of completed functionality. The scanner is monitoring only; I don't claim or implement automated trade execution. I deliberately exclude personal trading information."
---