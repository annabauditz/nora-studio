# Team activity regression — 2027-01-01

Build 104. Executed original `missionStage`, `reviewStage`, and `teamActivityRows` functions extracted from index.html in an isolated JS runtime with synthetic inputs. Seven assertions passed:

- Queued: both agents waiting, Nora waiting for results.
- Running with one result: first finished, second presumed working, Nora waiting.
- Running with two results: both finished, Nora presumed reviewing.
- Completed mission excluded from active activity.
- Failed mission excluded from active activity.
- Local clarification: Nora shows open question.
- Local planning error: Nora shows error.

Read-only database check: latest neutral test remains done, two results, review present, no error. No live AI calls, database writes or frontend changes. Status is inferred from persisted results, not live agent telemetry. Authenticated browser and live worker cost verification remain unavailable; no end-to-end claim.
