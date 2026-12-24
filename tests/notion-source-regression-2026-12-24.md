# Notion source regression — 2026-12-24

Build 97, original functions extracted from index.html and executed in an isolated JavaScript runtime with synthetic in-memory records and stub uid. No network calls, real Notion pages, AI calls or database writes.

Seven assertions passed: canonical page URL parsing; rejection of lookalike hostname; first snapshot creates a record; identical timestamp/content replay is a no-op with one record; older snapshot cannot overwrite newer content; same page detected despite different title/text for same agent; distinct agent assignment is not treated as duplicate.

Existing duplicate records were not deleted. This is not a browser or cross-device test. Authenticated browser and verified free live AI execution remain unavailable. Read-only mission check returned a completed historical test with two planned steps, two results and a nonempty review. No frontend changes.
