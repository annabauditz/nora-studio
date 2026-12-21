# Isolated agent-chain regression checks — 2026-12-21

Source: index.html, blob 1780663feef0bd423fff30b56582b851a9afc495, build 2026-12-19-96.

Executed the actual extracted JavaScript functions in an isolated JS runtime. Agent responses were deterministic synthetic stubs, not live AI; no browser, network calls from the tested functions, or production writes.

- Two-step chain: agent 1 → agent 2 → Nora; previous result present in second prompt, second result present in review prompt, two progress callbacks, review stored: PASS.
- Unknown agent in normalizeSmartPlan rejected: PASS.
- Duplicate mission IDs in validateMissionRows rejected: PASS.
- Blank prompt in buildTeamMissionPlan rejected: PASS.
- Blank agent result rejected: PASS.
- Outstanding clarification prevents execution: PASS.
- Blank Nora review rejected: PASS.
- Cancelled session before first step leaves results and review unset: PASS.

Read-only database check: latest stored mission dated 2026-12-11, done, two result entries, nonempty review, no stored error. This is historical evidence, not a new end-to-end execution. All six public tables report RLS enabled; policy behavior was not tested.

Remaining blockers: authenticated browser unavailable; public deployment URL could not be verified by the available web client; live AI cost-free operation not verified. No frontend changes, no build bump, no live AI requests. Cross-device, mobile and real backend execution remain unverified.
