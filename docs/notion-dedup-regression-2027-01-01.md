# Notion deduplication regression — 2027-01-01

Build 104, index.html blob f303557656c86b74221fa066a944db440e5f774e. Extracted and executed original functions notionComparableText, knowledgeFor, notionKey, notionSourceKey, parseNotionPageId, memoryDuplicateKeys, memoryNotionId and hasNotionSource in an isolated JS runtime with synthetic memory records.

7/7 passed: identical source across scopes deduplicated; conflicting shared content withheld; unshared conflict ignored; same-scope duplicate flagged; different scope allowed; same-scope duplicate blocked; foreign hostname rejected.

Read-only database check: latest neutral mission done, two result entries, review present. No authenticated browser available; no live Notion or AI calls, no production data writes. These checks are not end-to-end or cross-device tests. No frontend changes required.
