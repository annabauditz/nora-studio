# Notion deduplication regression checks — 2026-12-18

Build 2026-12-17-95; index.html blob 527b1d007716894cb1f685abd4ba8fe37cf60482.

Eight assertions passed using the actual extracted frontend functions in an isolated JavaScript runtime with synthetic memory records and a fictional page ID:

- Canonical Notion URL parsed.
- Foreign lookalike hostname rejected.
- Same-agent duplicate detected despite different URL forms.
- Different-agent assignment allowed.
- Shared and agent-specific identical content deduplicated in agent context.
- Conflicting content for the same source excluded from agent context.
- Unshared memory excluded.
- Duplicate marker detects repeated source within one agent scope.

Functions exercised: notionKey, parseNotionPageId, notionSourceKey, notionComparableText, knowledgeFor, hasNotionSource, memoryNotionId, memoryDuplicateKeys.

Read-only database check: latest neutral mission system test remains completed with two planned steps, two results, review present and no stored error. No live mission or AI invocation. No Notion requests or database writes. Authenticated browser, live Notion synchronization and deployment remain unverified; public search returned no matching deployment result. No frontend changes; build unchanged.
