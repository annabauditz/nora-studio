# Cross-device revision checks — 2026-12-31

Build 2026-12-31-103, index.html blob 2026d5d5643c369936765a0b5b9e3237165925e6.

Executed original cleanPullDecision, checkedRevision and autoPush functions extracted from index.html in an isolated JS runtime. Synthetic state and mocked transport/storage callbacks; no real writes or AI calls.

- PASS (6): dirty local state, missing baseline, missing remote row, older remote revision, equal revision, newer revision.
- PASS (5): successful guarded PATCH advances revision; empty conflict response pauses without advancing revision; session generation change discards response; concurrent local edit schedules another push; network failure pauses and preserves local state. All five requests included expected revision predicate; busy flag cleared.
- Read-only database check: latest test mission done, two results, review present, no error. Workspace and mission tables have RLS enabled.

No frontend changes warranted by these tests. Real two-device authenticated browser synchronization and live deployment remain unverified. No personal data, secrets, database writes or live AI requests used.
