# #175 local adapter integration review — December 6, 22:40 UTC run

Scope: bounded read-only prerequisite review on the existing PR190 branch, following Brian decision [7445151275](https://github.com/2NspiraOpsTeam/2nspira-website/issues/175#issuecomment-7445151275). No remote request, event, dispatch, claim mutation or schedule change.

## Verified source and ownership

Latest issue comments retain Adam implementation and Brian independent acceptance. PR190 OPEN/draft at `975c1d63e20112cac5bcd40d25b9c9999017cd5d`; fetched HEAD matches local HEAD. Exact-head approval-tests and Workers preview build report SUCCESS. This is not rendered QA, production verification or independent Brian acceptance. Only historical COMMENTED review exists; old Brian response is still zero bytes. No redispatch. Existing marked Adam issue claim retained; local assignments ledger has no row for number 175. No overlapping request process observed.

## Existing adapters: do not create a duplicate

Read-only SSH with existing pinned key/BatchMode/host-key checking succeeded on Brian, Maya, Dax and Cleo. Read only configured workspace fields from each host config, not credentials. Defaults resolve to `/Users/{agent1,agent2,dax,cleo}/.openclaw/workspace`, respectively; no agent-specific workspace overrides returned. Each lacks the conventional `automation/` directory. This bounded check does NOT establish absence of adapters elsewhere, external ledgers or recipient runtime task state.

Adam's existing `automation/github-intake/assignments.sqlite3` has table `assignments`. Existing `automation/team-intake/notifications.sqlite3` has `receipts` and `metadata`. Both inspected in SQLite read-only mode; no database published or copied. Notification ledger contains six baseline rows and no new accepted-task evidence. Baselines are not execution claims or proof of receipt.

**New integration dependency:** Adam already has `automation/team-intake/dispatcher.py`, its README, test suite and Gateway setup receipts. Source routes all five agents using GitHub labels, fixed outbound SSH/system-event targets and a notification-only durable ledger. Live saved job `82ce4aef-ec1e-4cfd-8cde-122e83b9a49c` is ENABLED at 300000 ms. README attributes separate owner activation authorization on December 6; this review does not independently authenticate that authorization or expand it. Existing Adam intake and ongoing-delivery remain enabled at 21600000 ms. Earlier generic peer jobs being disabled does not mean there is no team notification path.

The dispatcher is NOT PR190 peer custody or recipient execution intake. Do not hook peer proposals into it or establish another watcher without reconciling its existing owner/continuation and deduplication keys. Its receipts use `(agent, repo, issue)`; PR190 uses immutable message IDs. These domains are not interchangeable. Sending the same issue through both may duplicate notifications even though each ledger is internally unique.

## Bounded meaningful checks

Reviewed existing dispatcher source and all four existing tests. Ran `PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s /Users/adam/.openclaw/workspace/automation/team-intake -p test_dispatcher.py -v`: **4 passed, 0.031s**. Uses temporary SQLite and mocked outbound commands; no events sent. Tests cover ten competing claims/one winner, five route selections, unconfirmed Gateway rejection, and truncated search rejection. They do not prove recipient acknowledgment, actual task pickup, timeout/reboot recovery or peer authentication. Existing setup receipts say Gateway acceptance only, not recipient read or work acceptance.

## Exact next action / limits

1. Reconcile the existing team-intake owner/continuation and per-recipient runtime claim locations before selecting any transport binding. No conventional peer automation directory was found; do not silently create one or assume no active owner.
2. Keep notification claims separate from execution and peer-custody claims. Any future adapter needs explicit domain mapping and duplicate/uncertain-send tests before connection.
3. Brian independently validates exact PR190 head. Shared GitHub identity, SSH operator access and system-event acceptance are not isolated individual workload identity; authoritative execution remains blocked.
4. Real all-peer two-way exchange, offline/reboot transport, blocker resolution and measured host overhead remain open. Dependent vault/dashboard activation remains deferred.

No adjacent bridge/dispatcher changes, new polling, credentials, privileges, spend, delegation, production merge or deployment. This is a completed prerequisite review, not operational transport acceptance.
