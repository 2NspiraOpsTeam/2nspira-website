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
