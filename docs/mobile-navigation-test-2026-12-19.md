# Mobile navigation regression — 2026-12-19

Build 95 reproduced: opening a collapsed group at mobile width called go(first child), which closed the entire mobile menu. Build 96 expands the group in place at <=700px; desktop behavior is unchanged.

Executed extracted production JavaScript with simulated DOM, matchMedia and navigation dependencies. Five assertions passed: expand without navigating, collapse without closing menu, select second child and close menu, preserve desktop first-child navigation, toggle menu and synchronize aria-expanded. Initial harness omitted navLabels; corrected before passing run. This is not a real browser layout or authenticated E2E test.

Latest stored mission: done, two results, review present, no error (read-only check). No live AI, database writes or personal test data. Public deployment URL could not be verified; authenticated browser access unavailable. Frontend commit f3b16d277c31db8d04184a35a1decf8dc5aa3a37.
