# Workspace sync regression — 2026-12-19

Build 95. Eight checks executed against extracted, unchanged frontend functions `autoPush`, `autoStart`, `autoStop`, `checkedRevision`, `checkedWorkspace`, `autoPersist`. Neutral in-memory state, simulated REST compare-and-swap, storage, confirmation, timers and backup validator. No live writes or AI calls.

- PASS: successful conditional write increments revision.
- PASS: stale writer pauses and preserves local and remote state.
- PASS: declining conflict leaves remote revision unchanged.
- PASS: accepting conflict backs up previous remote state.
- PASS: accepted conflict saves with current revision.
- PASS: edit during write schedules another save.
- PASS: session change ignores late response.
- PASS: empty, wrong and nonnumeric write confirmations rejected.

An initial harness run failed because its clone helper was unavailable; replacing the helper with JSON cloning resolved the harness issue, not an application change. All eight checks then passed. These are isolated control-flow checks, not real multi-device or authenticated browser tests. Public deployment could not be verified by the web client. No frontend changes; build unchanged.
