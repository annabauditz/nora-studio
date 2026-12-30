# Live RLS negative access — 2026-12-30

Build 2026-12-27-101; index.html blob e87feab1250dcade1656ca005a19b5fb927822dc.

Read-only live SQL, two independent transactions with SET LOCAL ROLE authenticated and ROLLBACK:

| Identity | Missions visible | Workspaces visible | Notion sources visible |
|---|---:|---:|---:|
| No JWT subject (auth.uid() null verified) | 0 | 0 | 0 |
| Synthetic UUID (auth.uid() matches verified) | 0 | 0 | 0 |

Six negative visibility checks passed. The second transaction used a transaction-local request.jwt.claim.sub setting, not a real login or signed JWT. No account creation, persistent writes, personal data or AI calls. Positive owner access and actual browser authentication remain unverified. Historical neutral mission rechecked: done, 2 steps, 2 results, review present, no error. No new mission execution. Public deployment URL could not be retrieved by the available web tool; this does not establish an outage. No frontend changes.
