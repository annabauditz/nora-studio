# Notion deduplication regression — 2026-12-27

Build 2026-12-26-100. Seven assertions passed against original functions extracted from index.html (blob 61f042430a8d50adfc18daa4eba4bfb6dcf31203), executed in an isolated JavaScript runtime with synthetic memory entries and no network calls:

- Identical source across global and agent scopes is supplied once.
- Conflicting source content is excluded from agent context.
- Non-shared entries are ignored.
- Same-scope duplicates are flagged.
- Cross-scope entries are not flagged as same-scope duplicates.
- Foreign lookalike Notion host is rejected.
- Existing source is recognized despite changed title/content.

Read-only Supabase check: latest mission remains done with two results and a nonempty review; no new mission was executed. Notion sources table has zero rows. No authenticated browser or live Notion synchronization test performed. No AI calls, database writes, frontend changes or deployment. These checks do not establish end-to-end behavior.
