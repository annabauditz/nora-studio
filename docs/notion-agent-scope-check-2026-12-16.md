# Notion agent scope — 2026-12-16

Build 94. Reviewed Build 93 and previous read-only mission verification. Supabase aggregate read succeeded (one completed mission). No new live AI or browser execution. Manual Notion import previously rejected identical title/content even when assigned to a different agent, inconsistent with agent-scoped duplicate detection. Fixed predicate to scope both exact and canonical page-ID matches to the selected agent. Existing records and permissions untouched.

Isolated tests against actual frontend functions with synthetic inputs: same agent exact duplicate rejected; different agent identical source allowed; same agent canonical ID variant rejected; different page allowed. All four passed; complete script syntax check passed. No external Notion request or data writes. Authenticated browser and deployment not verified.
