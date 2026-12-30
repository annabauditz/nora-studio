# Mission adoption regression — 2026-12-30

Build 2026-12-27-101. Executed original single-line functions extracted from index.html in an isolated JavaScript runtime: missionCanAdopt, applyMissionResult, validateMissionRows. Synthetic two-agent fixture, no network or AI calls.

10/10 passed: successful result and review transfer; repeated adoption rejected; running mission rejected; blank review rejected; blank agent result rejected; mismatched goal rejected; mismatched agent rejected; conflicting local result preserved; duplicate receipt rejected; unexpected receipt ID rejected.

Additionally, read-only Supabase query confirmed latest stored mission status done, results array, nonempty review and no error. This is historical evidence, not a new end-to-end execution. No authenticated browser session available; deployment and live multi-device behavior not verified. No frontend or database changes.
