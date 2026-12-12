# Build 34 — Mission session isolation

2026-12-12

Build 33 baseline reviewed: Notion import, registration and pause paths already use session-generation guards. Build 34 extends guards to mission submission, retry, result adoption and status rendering. Stale responses are ignored after logout/account change; an already dispatched request cannot be recalled. No automatic deletion or new external destination.

Verified: inline JavaScript compiled successfully; actual session guard tested for matching session, changed generation, missing session and different account. Database read-only check: six public NORA tables have RLS enabled. Latest mission matching test marker: done, two planned and two completed steps, nonempty review, no error. This is a stored-result check, not a fresh AI execution.

Open: authenticated browser and multi-device tests, end-to-end logout race simulation, live Notion synchronization and automatic handoff policy. No paid calls, no OYM changes.
