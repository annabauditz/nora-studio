# Mission payload limits — 2027-01-02

Read-only PostgreSQL checks confirmed goal limit 4000 characters and plan limit 24000 bytes of jsonb text. Synthetic four-step plan with 2000 emoji per step measured 32132 bytes and violates the constraint. A 4001-character goal and 24033-byte plan also violate limits. No inserts or AI calls were made.

Build 105 adds a pre-submission guard using Unicode code point count and UTF-8 bytes of the spaced JSON representation of the two-field plan objects. Repository readback confirmed the guard runs before request ID generation and mission POST. No authenticated browser execution or deployment verification performed; JavaScript runtime boundary tests remain pending. Latest stored mission metadata: done, two planned and completed steps, review present. No personal data copied.
