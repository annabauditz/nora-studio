# Notion deduplication audit — 2027-01-01

Read-only production SQL: unique index on (user_id,page_id) exists; grouping by user_id and lowercase page_id with hyphens removed returned zero duplicate groups. No personal rows or content retrieved.

Frontend build 103: registerNotionSources normalizes IDs and uses Set plus conflict upsert. applyNotionSnapshot filters all matching memories and updates each in place; it never collapses existing duplicate local records. This is a static code finding, not evidence that a real user has duplicates. editMemory replaces a record with a new object without notionId or sync timestamps; source recognition then depends on the first text line. A manually edited source line can therefore lose identity and permit a subsequent import to create another record.

Recommended non-destructive first fix: preserve Notion identity and sync metadata when editing an existing memory; distinguish source identity from editable text. Test synthetic edits, repeat imports, stale snapshots and separate agent scopes before deployment. Do not silently delete existing duplicates or merge differing sharing permissions.

Mission check: latest neutral mission remains done, two results, review present, no error. Production mission worker v1. Previous candidate review integration uses mocked interfaces. No authenticated browser or verified free model invocation; no live AI, external Notion calls, deployment or database writes performed in this audit.
