# Build 39 — Cloud request boundary

- Protected REST/function requests capture account and synchronization generation before session refresh; stale requests are rejected before dispatch and after response/body retrieval.
- Empty responses are accepted; malformed responses produce a bounded HTTP-status error rather than a JSON parser exception.
- Eight isolated tests executed against the actual replacement function with mocked transport: account switch, synchronization stop, late response, late body, empty response, HTTP error, malformed response, normal JSON. All passed. Inline scripts compiled successfully.
- Read-only database check: six public NORA tables have RLS enabled; latest stored mission is done, two results, review present, no error. No new AI invocation.
- Build 38 preference behavior remains unchanged. No database mutation.
- Limitations: dispatched requests cannot be recalled; authenticated browser, multi-device conflict and Notion live tests remain open. Pages deployment not independently verified. Next: verify cross-device revision conflict handling and mobile layout.
