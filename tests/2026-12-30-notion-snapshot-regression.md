# Notion snapshot regression — 2026-12-30

Build 101. Executed original notionKey, notionSourceKey, applyNotionSnapshot, upsertNotion and parseNotionPageId extracted from index.html in an isolated JavaScript runtime with synthetic memory and ID generator. No Notion or AI calls.

- PASS canonical dashed ID and Notion URL
- PASS foreign host rejected
- PASS initial insert
- PASS identical replay does not duplicate
- PASS stale snapshot does not overwrite
- PASS newer snapshot updates existing record
- PASS invalid timestamp rejected
- PASS legacy source adopted without duplicate; sharing disabled on changed content

Existing duplicate records are not deleted by these functions; no destructive cleanup attempted. Read-only Supabase check: latest matching neutral mission done, two results, review present, no error. Authenticated browser unavailable; public deployment URL could not be opened by web retrieval, and latest documentation commit has no push workflow runs returned. This does not establish a deployment failure. No frontend or database changes.