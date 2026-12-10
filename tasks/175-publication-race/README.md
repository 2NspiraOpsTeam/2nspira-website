# #175 publication custody race checkpoint

Sole WIP: existing PR190, branch adam/175-approval-dry-run. Objective: verify competing manual publication evidence and snapshot reconciliation cannot overwrite one another or restore resend permission.

Reconciled live #175 comments and Brian decision 7445151275 (unchanged); independent acceptance remains open. HEAD and fetched remote matched 11a2ef5764b11366404743148b6cc9de0dfb9a42; both approval-tests and preview CI SUCCESS at that head. Existing Adam assignment ledger read mode=ro returned no #175 row; marked issue ownership preserved. Original governance/2026-12-05/brian-response.json remains zero bytes; process inspection found no overlapping request; no redispatch.

Added one regression in 2nspira-website/scripts/test_peer_reconcile.py: eight independent SQLite connections simultaneously compete through both evidence APIs, with two distinct publication URLs. Exactly four same-URL callers succeed, conflicting callers fail, winner survives reopen, and re-export is denied. All snapshot responses remain unauthenticated/nonexecuting/no retry. Temporary fixture databases only.

Local verification: 24 peer tests passed (0.125s); 13 actual tools/approval-gate tests passed; git diff --check passed. Initial scripts/test_approval*.py discovery found zero tests; corrected to tools/approval-gate/test_gate.py before recording approval verification. No production code/UI change; rendered QA not applicable. New-head CI not yet verified.

Next: Brian independently validates exact new head; reconcile recipient execution-claim locations and dispatcher continuation ownership before binding any adapter. Shared account is not individual workload identity; authoritative execution remains blocked. This regression is not cross-host, power-loss, transport or operational acceptance. Existing dispatcher/schedules, runtime, credentials, privileges, spend and production unchanged. No delegation.
