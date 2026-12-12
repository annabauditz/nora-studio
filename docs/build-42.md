# Build 42 — cloud write acknowledgements

Manual and automatic workspace writes now accept only one returned row with the exact expected integer revision. Invalid or missing acknowledgements are treated as errors, not successful saves. Automatic sync retains its existing pause-on-error behavior. No schema changes.

Verification: seven isolated helper cases passed (valid, empty, wrong revision, string revision, duplicate rows, null, missing revision). Read-only database check: latest test-labelled mission done, two results, review present, no error. No new AI calls. Full browser, syntax and deployment checks remain pending; cross-device conflict recovery and legacy migration ownership remain open.
