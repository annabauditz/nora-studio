# Build 37 — Notion synchronization

Both direct imports and server snapshots now update all existing assignments for a normalized page ID. Existing records and agent assignments remain intact; changed content revokes KI sharing. Older server snapshots are ignored when a newer direct import exists. Repeated identical server snapshots are skipped.

Verification: eight synthetic assertions executed against the actual replacement functions (creation, update across two assignments, sharing reset, assignment preservation, stale snapshot rejection, content preservation, server update, repeat idempotence). All inline scripts compiled successfully. Read-only database check: six public NORA tables have RLS enabled; latest test-matching mission done, two results, review present, no error. No new AI invocation.

Remaining: authenticated browser and cross-device tests, live Notion synchronization with existing authorized sources, deployment verification. No existing records deleted; no new external data transfer or paid calls. Existing same-agent duplicates remain stored intentionally.
