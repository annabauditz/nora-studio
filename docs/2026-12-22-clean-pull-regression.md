# Clean-device synchronization regression — 2026-12-22

Build 97, index.html blob fb019d82ee05de814e647113445c118ebeed2c5f. Executed original cleanPullDecision and autoPullClean in isolated JavaScript with synthetic workspace, mocked storage, cloud response, UI and session; response validation stubbed. No live writes or AI calls.

| Scenario | Observed |
|---|---|
| Newer revision, clean local state, confirmation | Revision 2 adopted, storage and render updated |
| Local edit during request | Local edit preserved, no writes |
| Session generation changes during request | No writes or render |
| Missing remote row | Local state preserved |
| Equal revision | No writes, already-current status |
| Confirmation declined | No writes |

All six released the syncBusy lock. Live database metadata confirms SELECT, INSERT and UPDATE workspace policies exist; this is not a two-device authenticated test. Historical neutral mission metadata still shows two planned and completed steps and a review. No frontend changes. Clean pull is user-confirmed, not automatic background download. Authenticated browser and live deployment remain unverified.
