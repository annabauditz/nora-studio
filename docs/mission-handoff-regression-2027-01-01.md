# Mission handoff regression — 2027-01-01

Build 2027-01-01-104. Executed the actual single-line functions extracted from index.html in an isolated JavaScript runtime, with a synthetic two-agent roster and mission. No browser, network or AI calls in the harness.

| Check | Result |
|---|---|
| Matching completed mission transfers both results and review | PASS |
| Repeated adoption is rejected | PASS |
| Reordered agent plan is rejected | PASS |
| Different goal is rejected | PASS |
| Partial results are rejected | PASS |
| Failed mission produces error outcome | PASS |
| Missing linked mission produces error outcome | PASS |

Read-only database check: latest test-labelled mission remains done, review present, no error. Mission worker remains active version 1. This is not a new end-to-end execution or evidence that the candidate worker fix is deployed. No authenticated browser tool available; AI billing not verified. No frontend or database changes.
