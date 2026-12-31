# Mission permission verification — 2026-12-31

Build 103. Read-only inspection of current frontend and database metadata; no AI calls, no writes to database, no personal records exported.

- `submitTeamMission` attempts POST to `/rest/v1/nora_missions` for a new request after checking for an existing receipt.
- Effective table privileges: authenticated SELECT=true, INSERT=false; anon SELECT=false, INSERT=false. RLS enabled; authenticated SELECT and INSERT policies check ownership. A policy alone does not grant INSERT. New direct REST submissions by authenticated users are therefore blocked under current grants. This is a verified configuration mismatch, not a live POST test. No grants changed because enabling submission may trigger paid AI processing.
- No non-internal triggers on mission table at inspection time; this does not exclude external workers or scheduled processing.
- Historical neutral mission: done, two planned steps, two nonempty string results, nonempty review, no error. This is stored evidence, not a fresh end-to-end execution.
- Build 103 commit had no push workflow runs returned. Deployment not verified. No authenticated browser available in this run.

Next gate: verify cost-free execution and worker behavior before enabling submissions; then test using a neutral mission with an authenticated session. Keep current permissions unchanged until safe.
