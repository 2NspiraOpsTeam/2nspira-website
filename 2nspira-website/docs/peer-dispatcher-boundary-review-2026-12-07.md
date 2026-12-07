# #175 dispatcher ownership boundary review — 2026-12-07 22:40 UTC

Completed bounded source/fixture review on existing PR190; no live dispatcher changes. Brian decision 7445151275 remains current. PR190 at review start: 464f4ce7462b8132322f965c6f80b3679ea843d9, OPEN, exact-head approval-tests and preview build SUCCESS. No new independent Brian acceptance. Original response remains zero bytes; no request redispatched or overlapping local request observed. Adam read-only assignments lookup for #175 returned []; existing marked issue ownership retained.

## Reproduced boundary

Reviewed existing `automation/team-intake/dispatcher.py` (SHA256 `73cd2b3af0a64edc12e6aed890f51634aff9f4979b4f32a529c152a7725c81d3`) and its README. Search runs separately for each agent label. It does not reconcile cross-label owner uniqueness or latest takeover comments. Its unique key is `(agent, repo, number)`, not `(repo, number)`.

Mocked `run` to return the same owner-authored website issue fixture for `fetch('adam')` and `fetch('brian')`. Both routes were returned. In a temporary SQLite fixture, `claim` succeeded for both, while repeating the Adam row failed, including after connection reopen. Both rows remained `sending`. No `notify`, GitHub write or SSH was invoked by this reproduction. This proves two notification lanes are possible, NOT that duplicate execution occurred or that live #175 currently has conflicting labels. Recipient instructions require checking current source/claims; notifications grant no execution authority.

## Continuation review

The dispatcher records `sending` before notify. Existing `sending`/`uncertain` keys are excluded from pending forever unless externally reconciled; later dispatch reports errors rather than automatically retrying those rows. A `gateway-accepted` record is also excluded, without recipient acceptance/continuation state. `baseline` suppresses existing assignments without notification. This is deliberate ambiguity suppression, not proof of delivery recovery. Relabel/reopen of the same agent/repo/issue does not start a new notification. Other agent keys remain independent.

The README requires manual target-history reconciliation before uncertain-row changes, but identifies no named operational reconciler or recipient claim correlation. This review establishes control flow, not that such ownership does not exist elsewhere. Do not clear claims, resend, or build a parallel watcher to resolve the gap.

## Checks and next action

Existing dispatcher suite: 4/4 passed in 0.013s, mocked outbound and temporary databases. Isolated two-lane/reopen assertions passed. Source only read; private ledger not copied. No UI changes; rendered QA not applicable. CI success above is prior implementation head only, not independent review or live acceptance.

Before transport binding: establish the existing dispatcher continuation owner and recipient execution-claim mappings; define how conflicting owner labels/latest takeover records are reconciled without changing other owners' lanes. Preserve Maya pilot gate and existing claims. Brian independently validates exact PR190 head. Missing individual workload identity continues to block authoritative execution. Actual all-peer/offline/reboot/blocker/cost acceptance remains open. No schedules, runtime, credentials, privileges, spend, delegation, production merge/deploy or Telegram changes.
