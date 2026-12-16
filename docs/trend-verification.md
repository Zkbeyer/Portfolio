# Trendlines verification · 16 December 2026

The [public game](https://playtrendlines.com/) describes the sequence as drawing a trend, comparing with the data and answering a question. The published [first puzzle](https://playtrendlines.com/puzzles/1.json) dates to 20 November 2026. Its opening series measures US births named Jennifer over 1950–2017, attributed in that file to the US Social Security Administration via TidyTuesday. The old set used a mystery graph after the drawing. The replay stops at the drawing result, and the product introduction describes the current question format.

The replay uses the 34 published values in order and an original example sketch. The ×2.20 drawing multiplier was computed offline using the game's drawing scorer on those two series, with chart bounds 0–71,697.28. It is not a player's score or a telemetry feed. No production writes, live embed, puzzle fetch, AI call, analytics or private source code are needed. The archive button replays one round locally, and hides motion until requested. The secondary monitor uses the same drawing routine.

Verified against the local Trendlines checkout at 263f8d1:

- Frontend, style tokens, game strings and drawing tests confirm Svelte, TypeScript, the mint field and yellow landing treatment, local scoring based on slope and height, and golden scoring fixtures. Device and game flows have Playwright coverage in that project. Those upstream suites were inspected, not executed.
- Python pipeline, nightly job, quiz and validation code confirm public data screening, duplicate filtering, draft generation, citation checks, independent blind answer checks and schema validation before publication. These are safeguards and do not guarantee correctness.
- Deployment documentation and Compose define Raspberry Pi hosting, Cloudflare Tunnel, Caddy, a Go service, SQLite and static assets. API documentation and server implementation describe duplicate handling for an installation and day. No cost, latency, uptime, specific Pi model, live service health or traffic claims.
- The typeface is the Latin variable Bricolage Grotesque from the game's font distribution. Copyright 2022 The Bricolage Grotesque Project Authors. SIL Open Font License 1.1, bundled unchanged with its license. No other external visual files are required by the replay.

The private repository is reference material. No private link, source extract, deployment parameters, unreleased challenges or personal scores appear in the showcase.
