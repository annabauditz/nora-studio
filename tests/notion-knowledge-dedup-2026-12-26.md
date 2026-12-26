# Notion knowledge deduplication — 2026-12-26

Build 2026-12-24-98; index blob 615f2d67bd2b1edf8834157accb7dce7541baab9. Extracted original notionKey, parseNotionPageId, notionSourceKey, notionComparableText, knowledgeFor, memoryNotionId, memoryDuplicateKeys and hasNotionSource functions and executed them in an isolated JavaScript runtime with synthetic records. All eight assertions passed:

- Canonical Notion URL resolves to page ID; foreign lookalike host rejected.
- Same-agent duplicate blocked; separate agent assignment allowed.
- Shared and agent-specific identical content collapsed for knowledge context.
- Conflicting versions excluded from knowledge context.
- Unshared record excluded.
- Duplicate marker scoped to agent assignment.

Read-only database check: six public tables have RLS enabled; latest neutral/system mission dated 2026-12-11 remains done with array plan/results, nonempty review and no error. This is historical evidence, not a fresh execution. No authenticated browser available; no verified free live AI call. No actual Notion pages accessed, no external data transfer, database writes or frontend changes. Existing duplicates are not deleted by these functions; deduplication here concerns import checks and agent context.
