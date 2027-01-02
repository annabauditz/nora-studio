# Remote revision polling regression — 2027-01-02

Build 104. Executed the actual `autoCheckRemote` function extracted from index.html (blob f303557656c86b74221fa066a944db440e5f774e) in an isolated JS runtime with mocked storage, document, session and cloudFetch; no network or AI calls from the harness.

| Scenario | Observed |
|---|---|
| Newer revision | One fetch, notice for revision 4 |
| Same revision | One fetch, no notice |
| Hidden document | No fetch |
| Dirty local snapshot | No fetch |
| Network failure | No notice; busy flag cleared |
| Local state changes during fetch | No stale notice |
| Session changes during fetch | No stale notice |

All seven scenarios matched expected behavior; busy flag false at completion in every case. This is not a two-device browser test. No automatic pull enabled, to preserve unsaved form input. Supabase healthy; latest neutral mission remains done with two results and a nonempty review (read-only metadata check). Authenticated browser and verified zero-cost live AI execution remain unavailable. No frontend or database changes.
