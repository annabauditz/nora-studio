# Build 100 — update notice regression (2026-12-26)

Original renderAccount replaced accountBar.innerHTML, removing the update button on every account refresh or navigation. Isolated execution of the original function with a synthetic DOM reproduced the loss. Patched function preserves the same node (including click handler) and restores it before rendering the cloud notice.

Checks: two consecutive renders with an existing update notice preserve one identical node; two renders without an update notice create none; cloud notice rendering is invoked twice in both cases. Full inline JavaScript parses. Committed source re-fetched and verified. Synthetic DOM only; no authenticated browser, live deployment or AI invocation. Supabase project healthy; mission schema inspected without reading user records. No database changes.
