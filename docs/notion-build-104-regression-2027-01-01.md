# Build 104 Notion regression — 2027-01-01

Executed actual snapshot and source-key functions extracted from index.html, blob f303557656c86b74221fa066a944db440e5f774e, in isolated JavaScript with synthetic in-memory records and mock uid. No network calls from tested functions.

- PASS: first import
- PASS: repeat import
- PASS: older snapshot blocked
- PASS: newer snapshot accepted
- PASS: identical snapshot no-op
- PASS: invalid id rejected
- PASS: existing duplicates remain (known limitation)

The duplicate case confirms a known limitation, not successful deduplication. No existing records removed. Manual edit DOM handler inspected but not executed. Read-only production check: latest neutral mission done, two results, review present, no error; mission worker v1. No authenticated browser, live AI, database writes or deployment. Frontend unchanged.
