# Sync regression — 2027-01-01

Build 2027-01-01-104, source index.html at a14a6428fb8d3f4a346ae1878b633e1cc6656340.

Executed the actual extracted cleanPullDecision function with synthetic inputs: missing baseline, dirty local state, missing remote row, older remote revision, equal revision, newer revision. All six returned the expected dirty, dirty, missing, missing, current, pull respectively.

Read-only live database schema check: workspace primary key is user_id; revision must be positive; state must be a JSON object under 4,000,000 bytes. No workspace contents read or modified.

The latest neutral mission (2026-12-11) remains done with array results and a review present. This does not establish semantic review quality. Mission worker remains version 1. No authenticated browser available in this run; no live AI requests. Cross-device browser execution and deployment remain unverified. No frontend changes; build unchanged.
