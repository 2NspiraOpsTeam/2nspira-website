# #175 bounded proposal custody — 2026-12-05

Decision: Brian approved existing GitHub canonical coordination plus per-host durable adapters:
https://github.com/2NspiraOpsTeam/2nspira-website/issues/175#issuecomment-7445151275

This first increment is **inert local proposal receipt**, not a live messaging system.
It has no CLI, network calls, scheduler, credentials, execution or automatic replies.
It introduces only a namespaced SQLite table compatible with the existing intake
database; production intake and its claims have NOT been modified. Standard-library
SQLite avoids a new service, queue daemon, library or spend. PR190's approval work
is preserved; this does not activate it.

## Contract

Exact fields: message_id, correlation_id, sender, recipient, issue, scope,
created_at, expires_at, attempt, status, evidence. IDs are bounded. Agent roster
is fixed to Adam/Brian/Maya/Cleo/Dax. Issue/evidence links must be organizational
GitHub links. Timestamps must be UTC Z; lifetime is positive and at most seven days.
Only attempt=0 / status=proposal can enter custody. No retries or loops occur in
this increment. Future adapters must keep transport retries outside the immutable
envelope and cap them; changing an existing message ID's payload is denied.

Custody.receive validates the addressed recipient, age, schema and bounds before
an atomic insert. Same ID/content returns duplicate, changed content is rejected,
and an expired replay is denied even if previously received. The receipt preserves
correlation and always says received_untrusted, authenticated=false,
execution_allowed=false. No method advances to accepted or completed.

**Roster checks are not sender authentication.** Any shared-account participant
could claim a roster name; this code deliberately never turns that into authority.
Receipt is not work acceptance or completion. Arbitrary text remains untrusted.
Only deliberately sanitized nonsecret packets may be submitted by a future
adapter: this is not a secret classifier or an authority/command parser.

## Local verification

Run: python3 -m unittest discover -s scripts -p 'test_peer_custody.py' -v

Eight tests cover inert receipt/correlation; restart duplicate suppression; payload
collision denial; schema/sender/recipient/expiry/attempt/status denial; expired replay;
coexistence with intake assignments; 16 concurrent receipts (one winner); invalid
local recipient/clock. All use temporary databases, NOT the live assignments ledger.
Measured test runtime is local fixture overhead only, not deployed host cost.

## Next boundary / independent validation

Brian independently reviews the exact implementation SHA/tests in PR190. No new
request was dispatched to Brian and no receipt of this review packet is assumed.
Next implementation increment must reconcile existing per-host intake ownership
and permitted cadence before wiring deterministic GitHub outbox/inbox adapters.
Use already authorized host provenance only; missing isolated workload identity
continues to block authoritative execution. No new credentials/privileges.

Unverified: live Brian↔each agent, peer exchange, offline/reboot transport recovery,
outbox delivery/retry ambiguity, result/receipt transport and correlation, real
blocker resolution, all-host resource/cost measurements and independent acceptance.
Local database reopen tests are NOT offline cross-host/reboot acceptance.
Dependent credential/vault/dashboard activation stays deferred.

## Durable outbound increment

`Outbox` uses another namespaced table in an explicitly supplied SQLite file.
It validates a local sender assertion (not authentication) and stores immutable
packets idempotently. `prepare_export` commits `uncertain` before returning the
marked packet. Concurrent callers have one winner. After a crash/ambiguous send,
reopening the database cannot export it again: reconcile GitHub first. There is
intentionally no automatic reset, retry worker or network adapter. Expired queued
packets cannot export. This trades automatic liveness for duplicate prevention
until a remote reconciliation contract and permitted host cadence are verified.

`record_publication` stores caller-supplied comment evidence only on the addressed
issue, idempotently. It does NOT verify that the remote comment exists, delivered,
was received, authenticated, accepted or completed. Conflicting publication URLs
are denied; uncertain records must never be blindly resent. No live database,
GitHub packet, host configuration or scheduler is touched by these fixture tests.

Run `python3 -m unittest discover -s scripts -p 'test_peer*.py' -v` for 13 tests
covering inbound custody plus outbound restart, ambiguous-send suppression,
immutable IDs, expiry, issue-bound evidence and concurrent one-winner export.
Canonical link hardening rejects dot/dot-dot and empty path segments before custody, including organization-escape evidence paths and dot-only issue repository names. Percent-encoded paths remain denied by the allowlist. Two additional regression tests (15 peer tests total) verify these denials have no receipt side effects and ordinary repository punctuation/fragments remain usable.

## Synthetic publication snapshot reconciliation — December 6

`Outbox.reconcile_snapshot(message_id, comments)` consumes at most 1,000
caller-supplied `{url, body}` entries, each body at most 65,536 characters.
The body must be exactly the exported marker, a newline, and the canonical
sorted compact ASCII JSON envelope. No markdown fencing or extra prose.
Only one distinct issue-bound comment URL may match. Repeated entries for
the same URL are idempotent; multiple URLs, altered packets, wrong issues,
malformed snapshots and conflicting previously recorded evidence fail closed.

Matching updates only publication evidence in one SQLite transaction.
The returned status is `snapshot_match_unverified`, never delivery/receipt,
authentication, work acceptance or completion. Snapshots are untrusted and
may be incomplete, stale or fabricated; no completeness claim is accepted.
No match leaves state unchanged and NEVER permits resend. Expired historical
packets may have publication evidence reconciled, without allowing export or
execution. There is no network fetch, remote adapter, CLI or scheduler.

Local check: `python3 -m unittest discover -s 2nspira-website/scripts -p 'test_peer*.py' -v`
from repository root: 20 distinct tests passed, including five new snapshot
tests for restart/idempotency, absence/no retry, atomic collision/ambiguity denial,
input bounds/queued-state denial and recorded-evidence conflict preservation.
The original 13 approval dry-run tests also passed. All databases are temporary
fixtures. These results are NOT live GitHub or offline cross-host acceptance.

Next: reconcile per-host existing local adapter/claims ownership and permitted
cadence before connecting any snapshot fetch/publication. Missing isolated
workload identity still blocks authoritative execution. Brian independently
validates exact PR190 head; real all-peer exchange, transport recovery, blocker
resolution and resource/cost acceptance remain unfinished.
