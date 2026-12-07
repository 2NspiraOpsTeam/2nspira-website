# #175 recipient claim boundary review — December 7, 10:40 UTC run

Bounded read-only follow-up to the adapter review, under Brian decision [7445151275](https://github.com/2NspiraOpsTeam/2nspira-website/issues/175#issuecomment-7445151275). Existing PR190 is the sole implementation lane. No remote request, event, task claim or runtime change.

## Verified discovery

Existing pinned SSH identity and host-key verification succeeded for Brian, Maya and Dax. Cleo's saved hostname failed DNS resolution; no credential or access failure inferred, no alternate destination or retry dispatch attempted.

An initial workspace filename scan to depth four found Maya's intake under `main/operations/github-intake/intake.py`, outside the conventional workspace `automation/` directory. A second scan to depth five included `.sqlite`, `.sqlite3` and `.db` suffixes. This corrects the earlier incomplete conventional-directory check; neither scan proves absence outside its bounded roots/depth.

- Maya: `~/.openclaw/workspace/main/operations/github-intake/claims.sqlite` exists. Inspected with SQLite `mode=ro`, without invoking intake (its status entrypoint creates tables/commits). Tables: `claims`, `events`. One claim is `blocked`; no claim for website #175. No evidence payloads copied. This is not permission to claim or restart her work.
- Brian: bounded database filenames found only within an existing QA recovery fixture. Contents were not read; these are not established production execution claims.
- Dax: no matching database filename within depth five. This is not proof of absent claims or inactive work.
- Cleo: current claim location unverified due to hostname resolution failure.

## Maya contract: integration must preserve existing ownership

Read the discovered intake source without executing it. It binds a single repository, `2NspiraOpsTeam/2nspira-website`. Its durable claim key is issue number alone, safe only within that fixed repository; it is not a cross-repository key. `claim` re-fetches current owner/routing/open-state eligibility, then atomically inserts or ignores an existing issue. `record` requires an existing claim. Its pilot gate requires a recorded `pilot_verified` state before ordinary assignments are exposed by `poll`.

Important integration hazard: `poll` excludes terminal/review/blocked/delivery-unknown states, but can still return `claimed`, `in_progress` and receipt intermediate states. Therefore a pending poll item is **not** permission to start a second execution. A caller must honor the existing claim result and continuation evidence; bypassing the pilot gate via direct claim is also not an authorized rollout. This review did not establish the saved scheduler's caller behavior, so it does not assert that duplicate execution currently occurs.

## Required domain mapping before any binding

| Domain | Durable key | Meaning / prohibited inference |
| --- | --- | --- |
| Team notification dispatcher | agent + repository + issue | Gateway notification custody; not recipient acceptance |
| Maya execution intake | issue, within fixed website repository | Existing execution ownership; never overwrite to force pickup |
| PR190 peer proposal | immutable message ID | Untrusted proposal receipt/export; not authenticated task authority |

A future adapter must resolve the repository/recipient pair first, preserve the existing execution claim, and correlate message ID to that claim without resetting any ledger. A duplicate notification or repeated `poll` result must resume/reconcile the existing owner, not create a second start. No adapter is connected by this document. Other recipients still need their real execution-claim/continuation locations established; do not create parallel ledgers from a negative filename search.

## Checks, limits and next action

Read-only file discovery returned exit 0 on Brian/Maya/Dax; Maya read-only schema/state query succeeded. Cleo SSH returned 255 with hostname resolution failure. No scans opened credentials databases, session transcripts or task evidence payloads. Local/remote databases and existing dispatcher were not changed.

At review start, PR190 head `4164e489e68ef4c12e3b5fa081a34406e6a3b88e` had successful approval-tests and Workers preview checks. Only the historical COMMENTED review is present; Brian exact-head independent acceptance remains open. Original Brian response file remains empty and was not redispatched. No overlapping local request process observed. No rendered QA applies to this documentation-only change.

Next: Brian independently reviews the current PR190 packet; establish remaining recipient claim locations and the existing dispatcher continuation owner before binding. Isolated workload identity remains required for authoritative execution. Real two-way/all-peer messaging, offline/reboot transport, actual blocker resolution and host overhead acceptance remain unverified. No schedules, transport, credentials, privileges, spend, delegation, production merge/deploy or Telegram changes.
