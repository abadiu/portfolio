---
title: "Warpdrive"
summary: "A private market-research and opportunity-scanning platform for stored candles, signals, simulations, and strategy validation."
status: prototype
type: personal
featured: true
order: 3
role: "Product owner and developer"
stack: ["Next.js 16", "React 19", "FastAPI 0.115", "PostgreSQL 17", "Docker Compose"]
overview: "I'm building a private market-research and opportunity-scanning platform that evaluates stored market candles, ranks candidates, and supports historical replay, multi-stock validation, and rolling-window checks. The build uses a 40-stock US equity universe and provider-derived underlying-price proxies; it does not scan Trading 212 CFDs or claim executable CFD quotes."
problem: "Manual market monitoring is reactive and hard to repeat. I wanted a repeatable scanning, signal, and simulation workflow for stored candles, with clear data provenance and no claim of executable trading."
context: "The build uses a 40-stock US equity universe, Twelve Data and Business Quant underlying-price data classified as `UNDERLYING_PROXY`, a Compose-managed market-data worker, and separate simulations/validation views. No validated Trading 212 CFD quote source or order-execution path is configured; all results are research-only and exclude costs and execution effects."
users: "The intended user is me, for personal market research and scanning. The project is private; I don't publish trading balances, account details, credentials, or sensitive trading information."
approach: "The engineering challenge is turning stored candles into repeatable scanning, signal generation, replay, and validation. I intend the system to ingest OHLCV bars, classify provider data as underlying proxies, evaluate indicators and conditional signals on completed bars, persist candidates and outcomes, run replay/multi-stock/rolling-window analyses, and send Web Push alerts. The build uses Next.js 16 / React 19 / TypeScript / Tailwind for the frontend; FastAPI 0.115 / Uvicorn / SQLAlchemy / Alembic / Pydantic Settings for the backend; PostgreSQL 17 and Docker Compose with separate API, market-data worker, and frontend services. Automated order execution is out of scope and is not claimed."
intended: [
  "Position sizing.",
  "Additional provider history/quota expansion and a backfill plan.",
  "A validated Trading 212 CFD quote source and execution-eligibility checks, if the private-use scope changes."
]
decisions: [
  "Monitoring/research only: the platform scans stored candles and simulates outcomes; it does not place, modify, or close orders. Automated execution and executable CFD quote claims are out of scope.",
  "Data provenance: all provider candles are classified as `UNDERLYING_PROXY`; no Trading 212 CFD bid/ask quotes are claimed. The current 40-stock US universe is a screen, not a trading recommendation.",
  "Cost and execution boundary: replay/validation results exclude fees, slippage, CFD spreads, financing, and execution effects; scores are not win probabilities or forecasts."
]
features: [
  "Next.js 16 / React 19 / TypeScript / Tailwind frontend; FastAPI 0.115 / Uvicorn / SQLAlchemy / Alembic / Pydantic Settings backend on Python 3.12+; PostgreSQL 17; Docker Compose with separate API, market-data worker, and frontend services.",
  "Instrument catalogue and OHLCV candle storage with timezone-aware quality validation, duplicate/missing checks, market-session classification, and explicit `UNDERLYING_PROXY` classification.",
  "Market-data worker with Twelve Data and Business Quant adapters, pagination/error handling, cumulative-volume conversion, paced backfill/intraday refresh, and daily refreshes.",
  "Indicator suite (EMA, MACD, RSI, Stochastic RSI, ROC, volume, ATR, ADX, Bollinger Bands, historical volatility, VWAP, rolling support/resistance, candlestick patterns) and momentum/trend/reversal evaluators.",
  "Completed-bar-only scanner and 40-stock US screener with volatility/relative-volume qualification, activity ranking, trend assessment, candidate persistence, deduplication, and candlestick/volume charts.",
  "PWA/Web Push with install metadata, service worker, VAPID subscriptions, bearer-token-protected management, notification history, and iPhone Home Screen setup.",
  "Historical replay and outcome persistence with signal-close entry, stop-first same-bar handling, pending positions, and win-rate/R/profit-factor/max-drawdown summaries.",
  "Multi-stock chronological in-sample/out-of-sample validation with per-symbol coverage, minimum-history checks, background runs, strategy/config snapshots, and SHA-256 data fingerprints.",
  "Bounded rolling-window robustness validation with 50-bar indicator context, 2–4 non-overlapping windows, frozen strategy settings, regime proxies, and explicit insufficient-history results.",
  "Health/live and health/ready endpoints with PostgreSQL readiness checks; 62 backend tests passing in the repository's default setup."
]
outcome: "Status: prototype / in development, deployed privately. The current build includes the scanner, simulations, multi-stock validation, rolling-window validation, PWA/Web Push, and market-data worker. It is not an automated trading system; no order execution or validated CFD quote source is configured. I ran the backend suite: 62 tests passed. The project status also records frontend lint/build passing, though I did not re-run the frontend build locally. There is no dedicated test CI workflow; the latest GitHub runs are Dependency Graph only. No public launch, production-durability, or performance claims are made."
publicationNotes: "This entry is based on the private repository at commit 0e5f81a (2026-12-06), its README, docs/PROJECT_STATUS.md, backend/pyproject.toml, frontend/package.json, docker-compose.yml, and the backend tests. The backend suite was run locally: 62 passed. The frontend build was not re-run locally; the project status records lint/build passing. The `features` list is limited to verified build details; `intended` remains remaining planned items. The repository is private, so no link, credentials, private hostnames, account details, or provider keys are published. Results are hypothetical and cost-free; execution and CFD quote validation remain out of scope."
---