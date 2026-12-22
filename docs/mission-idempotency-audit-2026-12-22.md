# Mission idempotency audit — 2026-12-22

Read-only verification against build 96 and deployed database metadata. No live AI calls or mission writes.

- Database has a unique index on (user_id, request_id).
- Frontend derives a request ID from the goal and plan, persists it before submission, checks for an existing receipt and retries the lookup after a failed insert.
- Existing neutral system test is complete, with two results and a review. The legacy row has a null request ID, so it cannot establish that the newer deduplication path works end to end.
- Identical goal and plan produce the same request ID; intentional reruns may therefore reuse an existing mission. This is a design trade-off, not a reproduced runtime defect.
- No authenticated browser test was available. Public URL retrieval failed in this environment; this does not establish a deployment outage.

No frontend changes. Next verification: authenticated, cost-free duplicate submission and intentional rerun test when available.
