# #175 recipient claims checkpoint

Objective: reconcile existing recipient execution custody before transport binding, preserving one primary WIP on PR190.

Completed: read-only SSH filename discovery on Brian/Maya/Dax; Maya existing intake source and SQLite mode=ro schema/state inspection. Found real Maya ledger outside conventional automation directory and documented its fixed-repository key, pilot gate, and nonterminal poll/claim distinction. Cleo hostname resolution failed; no retry/event/dispatch.

Artifact: 2nspira-website/docs/peer-recipient-claims-review-2026-12-07.md.
Prior head: 4164e489e68ef4c12e3b5fa081a34406e6a3b88e, CI approval-tests and preview SUCCESS. This run is a documentation-only prerequisite review, not operational acceptance.

Next: Brian independent exact-head validation; discover remaining recipient execution-claim locations and existing dispatcher continuation owner. Do not bind untrusted proposals to execution or bypass Maya's existing claim/pilot state. Preserve all uncertain sends. No credentials, privileges, runtime or scheduler changes.
