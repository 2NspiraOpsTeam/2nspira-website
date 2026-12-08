# #175 publication reconciliation process-loss checkpoint

Sole WIP: existing PR190, branch adam/175-approval-dry-run. Reconciled live issue, Brian decision 7445151275, existing empty response (no redispatch), local #175 assignments [] and no overlapping request process. Starting local and fetched head both 92b2978dda39c5dbf05c1b44518a4337e9e1f0af; approval-tests and preview checks SUCCESS. No new independent Brian acceptance or ownership takeover found.

Added one regression with three subprocess scenarios in 2nspira-website/scripts/test_peer_crash.py. os._exit(73) after manual publication commit, snapshot reconciliation commit, or uncommitted publication update. Reopen verifies durable published evidence for committed operations and rollback to uncertain for the uncommitted update. All three deny re-export; committed conflicting evidence is denied; same evidence can be reconciled idempotently after restart. Temporary databases only; no production code changed.

Checks: 25 peer tests passed (0.285s); 13 preserved approval tests passed (0.003s); git diff --check passed. These are process-loss tests, not physical reboot/power-loss, offline transport, authenticated peer receipt or independent acceptance. No UI changes; rendered QA not applicable.

Next: Brian independent exact-head validation; establish dispatcher continuation owner and remaining recipient execution-claim mappings before binding. Missing isolated workload identity blocks authoritative execution. Preserve existing dispatcher and Maya pilot gate. No schedules/runtime/credentials/privileges/spend/delegation/production changes. Preserve preexisting untracked pycache and tasks/175-recipient-claims/github-comment.md.
