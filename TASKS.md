# Current task register

## Active tasks

- [x] TASK-001 Sync publications from Google Scholar
  - Description: Refresh src/data/publications.json from Google Scholar and Crossref via scripts/sync-publications.mjs while preserving src/data/publication-overrides.json and content validation rules.
  - Requirements: REQ-004
  - Status: DONE
  - Priority: P1
  - Dependencies: NONE
  - Owner: Antigravity
  - Session: e62183b9-40ac-49ac-b262-a40135b5bebd
  - ClaimedAt: 2026-12-16T12:58:00-05:00
  - LastCheckpoint: 2026-12-16T13:00:00-05:00
  - Workspace: main
  - Scope: src/data/publications.json (and src/data/publication-overrides.json only if needed)
  - Acceptance: TASK-001-AC1 publications.json refreshed from live Google Scholar/Crossref with overrides preserved; TASK-001-AC2 content validation, lint, type check, and build pass.
  - Verify: C1 node scripts/sync-publications.mjs exits 0 and updates src/data/publications.json / C2 node scripts/validate-content.mjs exits 0 / C3 ./node_modules/.bin/eslint src scripts && ./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vite build exits 0
  - Verification: C1 PASS, C2 PASS, C3 PASS
  - Evidence: Live sync updated src/data/publications.json to 17 publications (3 new 2026 entries, updated LkGwnXOMwfcC, updated citation counts, preserved overrides); validate-content passed (17 publications, 5 talks, 5 assets); ESLint, tsc, and Vite build exited 0.
  - Blocker: NONE
  - SupersededBy: NONE
  - Notes: Completed on 2026-12-16; live sync executed with network access outside sandbox.

- [x] TASK-002 Add simple automated tests
  - Description: Add lightweight, deterministic automated tests using Node's built-in test runner (node:test) covering content validation, publication sync parsing/merging, and multi-page entry/data invariants, wired into npm scripts, ESLint, and GitHub Actions CI.
  - Requirements: REQ-004, REQ-005
  - Status: DONE
  - Priority: P2
  - Dependencies: TASK-001
  - Owner: Antigravity
  - Session: e62183b9-40ac-49ac-b262-a40135b5bebd
  - ClaimedAt: 2026-12-16T13:00:00-05:00
  - LastCheckpoint: 2026-12-16T13:02:00-05:00
  - Workspace: main
  - Scope: tests/, scripts/validate-content.mjs, scripts/sync-publications.mjs, package.json, .github/workflows/deploy.yml, README.md, AGENTS.md, PRD.md
  - Acceptance: TASK-002-AC1 zero-dependency automated tests execute via node --test and pass deterministically; TASK-002-AC2 scripts/validate-content.mjs and scripts/sync-publications.mjs preserve CLI behavior while exposing testable helpers; TASK-002-AC3 lint, test, type check, build, and CI workflow all run and pass.
  - Verify: C1 node --test tests/*.test.mjs exits 0 with all tests passing / C2 ./node_modules/.bin/eslint src scripts tests exits 0 / C3 node scripts/validate-content.mjs && ./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vite build exits 0
  - Verification: C1 PASS, C2 PASS, C3 PASS
  - Evidence: node --test tests/*.test.mjs passed 21/21 tests across 10 suites (~97ms); eslint src scripts tests exited 0; validate-content (17 publications, 5 talks, 5 assets), tsc --noEmit, and vite build all exited 0.
  - Blocker: NONE
  - SupersededBy: NONE
  - Notes: Completed on 2026-12-16 with zero new dependencies (DEC-002).

## Record format

Use one top-level checkbox per task, a unique stable ID without whitespace, then a title. Replace each backtick-wrapped placeholder including its delimiters with plain text. Use two-space indented fields in the order shown, one line per field. Split at the first colon. Use comma-separated IDs, `NONE` for absent optional values and numbered check IDs to pair procedures with results. Keep commands executable after substitution.

- [ ] `<TASK_ID>` `<TITLE>`
  - Description: `<OBJECTIVE_AND_EXPECTED_BEHAVIOR>`
  - Requirements: `<REQUIREMENT_IDS>`
  - Status: `<TASK_STATUS>`
  - Priority: `<PRIORITY>`
  - Dependencies: `<PREREQUISITE_TASK_IDS>`
  - Owner: `<AGENT_ID_OR_NONE>`
  - Session: `<SESSION_ID_OR_NONE>`
  - ClaimedAt: `<TIMESTAMP_WITH_ZONE_OR_NONE>`
  - LastCheckpoint: `<TIMESTAMP_WITH_ZONE_OR_NONE>`
  - Workspace: `<BRANCH_OR_WORKSPACE_ID>`
  - Scope: `<ALLOWED_FILES_AND_BOUNDARIES>`
  - Acceptance: `<CRITERIA_WITH_IDS>`
  - Verify: `<CHECK_ID_AND_COMMAND_OR_PROCEDURE_WITH_EXPECTED_RESULT>`
  - Verification: `<CHECK_ID_AND_VERIFICATION_STATUS>`
  - Evidence: `<TESTED_STATE_AND_RESULT_REFERENCE>`
  - Blocker: `<CAUSE_AND_UNBLOCK_CONDITION_OR_NONE>`
  - SupersededBy: `<REPLACEMENT_OR_RETIREMENT_REFERENCE_OR_NONE>`
  - Notes: `<CLAIM_REFERENCE_TRANSFER_OR_REOPEN_REASON>`

## Optional defect format

Reuse the record above unchanged in field order and syntax. Use a unique `BUG-<ID>` and `<TITLE>` for a new defect or follow local ID conventions. Keep the same selection, ownership, dependency and verification rules. Substitute the following values where applicable. Keep each field on one line and omit unused details.

| Field | Defect content |
| --- | --- |
| Description | `<TYPE> — <OBSERVED_BEHAVIOR> — expected <EXPECTED_BEHAVIOR> — severity <IMPACT> — affects <COMPONENTS_OR_VERSIONS>` |
| Requirements | `<RELATED_REQUIREMENT_IDS_OR_NONE>` |
| Priority | `<WORK_ORDER_PRIORITY>` |
| Scope | `<ALLOWED_FILES_AND_MODIFICATION_BOUNDARIES>` |
| Acceptance | `<CRITERIA_IDS_AND_REQUIRED_OUTCOMES_FOR_EACH_SYMPTOM>` |
| Verify | `<CHECK_ID_REPRODUCTION_STEPS_INPUTS_ENVIRONMENT_AND_EXPECTED_RESULT> / <ADDITIONAL_NUMBERED_CHECKS>` |
| Verification | `<NUMBERED_CHECK_RESULTS_USING_VERIFICATION_STATUSES>` |
| Evidence | `<TESTED_STATE_OBSERVATIONS_AND_DIAGNOSTIC_REFERENCES>` |
| Notes | `<CLAIM_TRANSFER_OR_REOPEN_DETAILS> / related <TASK_IDS> / cause <CONFIRMED_CAUSE_OR_UNKNOWN> / resolution <SUMMARY> / limits <REMAINING_LIMITATIONS>` |

Use local classifications or Defect, Regression, Incomplete implementation, Environment issue, Test defect, Data issue or Unconfirmed issue. Severity measures impact. Priority orders work. Related tasks need not be prerequisites. Link detailed history in [PROGRESS.md](PROGRESS.md).

1. Reuse an open task covering the same correction. Never duplicate it.
2. Reopen a demonstrably incorrect completion when original criteria were never met, implementation was incomplete or completion evidence was invalid. Preserve ID and history, record why, restore `[ ]` and move `DONE` to `TODO`. Invalidate stale results, retain historical evidence and mark pending checks according to actual conditions. Resume through the state contract.
3. Create a new linked task for a regression after verified success, a distinct later defect or one correction spanning several valid completions. Preserve valid history, link originating requirements or tasks and define independent criteria. Resolve uncertain history before overturning a completion.

## State contract

Use `[ ]` for every incomplete task and `[x]` only and always for `DONE`. Start at `TODO`. Allow only the following status changes.

| From | To | Condition |
| --- | --- | --- |
| `TODO` | `IN_PROGRESS`, `BLOCKED` | Start with a confirmed owner and satisfied dependencies, or record an obstacle |
| `IN_PROGRESS` | `REVIEW`, `BLOCKED`, `TODO` | Submit evidence, encounter an obstacle or release partial work |
| `REVIEW` | `DONE`, `IN_PROGRESS`, `BLOCKED`, `TODO` | Meet completion gate, resume correction, record obstacle or return for reassignment |
| `BLOCKED` | `TODO`, `IN_PROGRESS`, `REVIEW` | Clear blocker and requeue, resume with owner or return for assessment |
| `DONE` | `TODO` | Reopen with reason, uncheck and reassess evidence |

- Require satisfied prerequisites before starting. Resolve dependency cycles before claiming. Record unmet conditions for blocked tasks.
- Prefer deterministic executable checks whenever feasible. For manual acceptance specify prerequisites, actions, expected observations and pass conditions. Use `PASS`, `FAIL`, `BLOCKED`, `NOT_RUN` or `NOT_APPLICABLE` per check. Keep failed evidence and return failed work for correction or record the obstacle. Require current passing evidence for every required criterion before closure.
- For transfer, stop the outgoing writer, record the acknowledged replacement claim and preserve the transition in [PROGRESS.md](PROGRESS.md). Clear active claim fields on release. Never assign simultaneous owners. For interrupted work, revalidate ownership before resuming. Requeue abandoned `IN_PROGRESS` tasks once released.
- For superseded unfinished work, set `SupersededBy`, release ownership and keep unchecked in `BLOCKED` with retirement reason. Exclude retired entries from selection and active blocker counts. Redirect dependencies explicitly. Preserve valid historical completions. Reopen invalid ones before retirement.
