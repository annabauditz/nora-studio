# Archive reconciliation regression — 2026-12-24

Build 2026-12-22-97. Executed the original five single-line functions extracted from index.html in an isolated JavaScript runtime: missionCanAdopt, applyMissionResult, reconcileMissionResult, reconcileArchivedMissions, archivedMissionIds. Synthetic mission and agent fixtures; no network or AI calls.

All five assertions passed:
- Duplicate archived mission IDs are fetched only once.
- IDs already present in fetched rows are excluded.
- Matching completed results and review are adopted into archived entries.
- Repeated reconciliation is idempotent.
- A mismatched goal is rejected and an error is recorded.

Read-only database check: historical neutral system test is done, plan/results are arrays, review present, no error. This is not a new live mission. Authenticated browser, actual multi-device execution and live AI cost-free status remain unverified. No frontend or database changes.
