# Build 36 — 2026-12-12

Linked mission results are now polled on visible pages outside Mission Control every 15 seconds and on visibility restoration. Only the existing linked mission is read; no AI execution or new external destination. Existing adoption checks remain in force. Concurrent linked polls are suppressed; errors retry on the next visible poll without changing local work.

## Verified
- All inline scripts parsed with JavaScript Function constructor.
- Six isolated asynchronous tests using the actual adoption and polling functions: successful adoption exactly once under concurrent calls; logout; replaced task; network failure; hidden document; preservation of manual result. All passed.
- Read-only database query: latest mission matching test in goal has status done, two plan steps, two results and nonempty review. No fresh AI execution.
- Frontend commit: 27ca884da218bcb0976883b9dac0f7adc688465a.

## Remaining
Authenticated browser and cross-device tests, deployed build verification, Notion deduplication end-to-end. Polling is not a closed-app background process; the existing server handles execution. No database changes, deletion or OYM changes.
