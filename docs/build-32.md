# Build 32 — 2026-12-12

Manual workspace sync and batch Notion sync now reject stale responses after logout or a generation change. Notion stops before issuing further requests. No existing records deleted.

Verified: inline JavaScript compiles; isolated tests of the committed functions simulate logout during workspace download and Notion fetch, with no stale mutations and busy flags released. Existing neutral mission: done, two results, review present, no error. RLS enabled on all six nora tables (not a full policy audit).

Open: authenticated browser tests, multi-device conflict tests, logout during upload, single-source Notion import and other async handlers. Requests already sent cannot be recalled. No new external services or paid calls.
