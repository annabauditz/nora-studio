# Mission worker release gate — 2027-01-01

Read-only checks: frontend build 103; deployed mission worker version 1; mission table contains one completed mission, with two results and a non-null review. No queued or running missions observed. The mission scheduler is active every minute. Deployment would replace the live handler immediately; do not deploy or enqueue until billing is verified.

New code-review finding in `tests/fixtures/mission-worker-v2-candidate.ts`: the final review is accepted whenever the model returns nonempty text. A synthetic negative review such as `Quality check failed: missing deliverable` would pass the nonempty check and reach the unconditional `status: done` save. This is a static control-flow finding, not an executed regression test. The previous empty-review test does not cover semantic rejection.

Release criteria: define a strict structured review verdict, reject malformed or negative verdicts without marking the mission done, preserve the review for diagnosis, and exercise positive, negative and malformed verdicts offline. Keep the existing worker authentication and conditional save guards. No deployment, database writes, AI requests or new data transfers were performed. Authenticated browser access was not available.
