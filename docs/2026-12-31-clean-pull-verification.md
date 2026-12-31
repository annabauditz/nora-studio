# Clean-device pull verification — 2026-12-31

Build 2026-12-27-101; index.html blob e87feab1250dcade1656ca005a19b5fb927822dc.

Executed original cleanPullDecision and autoPullClean functions in an isolated JavaScript runtime. Synthetic state, mocked storage, cloud response, confirmation and rendering; no browser session or external AI calls.

Decision cases (5/5): dirty, missing row, older revision, current revision, newer revision.

Pull cases (7/7): confirmed newer revision writes once and renders once; dirty baseline, cancelled confirmation, local edit during confirmation, logout during request, network error and current revision all avoid workspace writes and revision changes. Busy flag released in all cases. Workspace response validator mocked in this integration harness.

Read-only live Supabase check: latest matching neutral mission finished 2026-12-11 15:44:06 UTC, done, plan/results arrays, nonempty review, no error. No new mission submitted. No database changes. Authenticated browser and verified zero-cost live AI unavailable; two-device and deployment verification remain open. No frontend changes needed.
