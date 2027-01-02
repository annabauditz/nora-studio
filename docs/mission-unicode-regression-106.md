# Mission payload regression — build 106

2027-01-02. Original build 105 validator accepted NUL in goal/prompt and isolated UTF-16 surrogate in prompt. PostgreSQL UTF8 text/jsonb cannot represent NUL or unpaired surrogate escapes. Build 106 rejects these before submission, preserving valid supplementary characters.

Extracted actual validator executed in isolated JavaScript with a UTF-8 byte-count TextEncoder stand-in (not browser). Six cases passed: ordinary text, valid emoji, NUL prompt rejected, isolated surrogate rejected, NUL goal rejected, oversized emoji payload rejected. Supabase read-only metadata confirms UTF8 and goal/plan constraints. Latest test-labelled mission metadata: done, two planned and two returned results, review present, finished 2026-12-11. No mission contents read. No live AI or writes to database.

Public deployment fetch unavailable; authenticated browser E2E and deployment verification remain open. No URL change. Frontend commit 8a5c6a776c2169eb3f3bc64b728e5acd7f5ead24.
