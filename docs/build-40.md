# Build 40 — cross-tab session isolation

A storage event changing the authenticated account now stops automatic sync and clears the revision before replacing the session. A same-account token refresh preserves sync state. A new account does not automatically resume sync through this event. Existing local workspace data is not deleted.

Verified with a synthetic JavaScript harness using the exact helper: same-account refresh, account switch, logout, new login remains paused (four passing cases). Source helper identity also checked. Supabase read-only checks: six public tables have RLS enabled; latest stored mission is done, has two results, a review and no error. No new AI execution or database writes.

Remaining: authenticated browser and cross-device tests, local workspace isolation across account switches, revision conflict recovery, Notion live tests and deployed build verification. Full browser execution and full-script syntax check not performed in this run.
