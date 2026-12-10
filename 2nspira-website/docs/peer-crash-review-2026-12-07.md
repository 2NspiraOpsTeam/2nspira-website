# #175 abrupt-process-loss review

Sole WIP: Adam implementation, existing PR190 / adam/175-approval-dry-run. Brian decision 7445151275 remains the bounded design approval; independent acceptance remains open. Reconciled live issue comments, exact remote/local head a68d6cf, passing prior-head approval-tests/preview checks and local process inventory. No overlapping request found; original Brian response remains zero bytes, no redispatch. Existing marked GitHub claim retained, read-only assignments lookup for number 175 returned no row. Existing notification dispatcher remains untouched.

## New local verification

Added scripts/test_peer_crash.py: three isolated subprocess checks using os._exit(73), deliberately bypassing close/finalizer cleanup.

- Committed export remains uncertain after abrupt process exit. Re-enqueue does not reset state; re-export is denied.
- Committed receipt remains duplicate-only after abrupt exit, with exactly one row and no authentication/execution authority.
- Uncommitted state transition rolls back after abrupt exit. The original queued packet can export once; no export was exposed before the transaction committed.

PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s 2nspira-website/scripts -p 'test_peer*.py' -v: 23 passed (0.110s). Preserved approval-gate suite: 13 passed (0.002s). git diff --check passed. Temporary SQLite databases only; no network, real ledger, host event or runtime change. Existing CI peer-test discovery includes the new file; new-head CI not yet verified.

## Limits and next action

These tests prove local process-loss behavior with the current SQLite/filesystem environment, not power-loss durability, live host reboot, offline transport recovery, recipient task pickup or independent review. No production or rendered UI QA applies to this test-only change. Brian independently validates the exact resulting PR head. Transport binding still requires reconciliation of existing team-intake owner/continuation and recipient execution-claim locations; shared GitHub/SSH provenance does not supply isolated workload identity. No credential migration, privileges, new spend, delegation, scheduler changes, merge or deploy.
