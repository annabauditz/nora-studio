# Worker v2 offline integration checks — 2027-01-01

Candidate: `tests/fixtures/mission-worker-v2-candidate.ts` at commit `4fd9a40863af7082830b784b2890709b86179c82`. Executed the actual handler in an isolated JavaScript runtime after removing its TypeScript annotations. Deno registration, environment, fetch, response and timeout were mocked; no network calls were made by the handler. Synthetic two-agent plan only.

| Scenario | Expected | Observed |
|---|---|---|
| Fresh mission | 2 agent calls + review | done, 3 calls |
| Resume valid prefix | second agent + review | done, 2 calls |
| Invalid middle result | reset review, retain prefix, rerun suffix | done, 2 calls |
| Empty agent response | failed, no review | failed, 1 call |
| Empty review response | failed, not done | failed, 1 call |

All five assertions on final status, call count and final persisted status passed. Recorded prompts additionally show second agent receives first result and Nora receives both results. This is a mocked integration test, not a deployed end-to-end test or a TypeScript compiler check. Actual Supabase read-only check: latest neutral mission done, two results, review present, no error; deployed mission worker remains v1. Frontend build 103 unchanged. No deployment, database writes or AI requests. Billing verification and authenticated browser access remain prerequisites for live tests.
