# Architecture decisions

## `DEC-001` — Adopt agent handbook at repository root alongside existing README

- Date — 2026-12-16
- Initial status — `ACCEPTED`
- Context — `leshanz.github.io` had human-facing setup and content-update documentation in [README.md](README.md) but no structured agent instructions, requirements baseline, task register, progress log, handoff snapshot, or decision log.
- Decision — Add the six root handbook records ([AGENTS.md](AGENTS.md), [PRD.md](PRD.md), [TASKS.md](TASKS.md), [PROGRESS.md](PROGRESS.md), [HANDOFF.md](HANDOFF.md), [DECISIONS.md](DECISIONS.md)) referencing `~/agent-handbook/AGENTS.md`, while preserving [README.md](README.md) untouched as the human-facing guide and keeping all application code and CI/CD behavior intact.
- Alternatives considered —
  - Embedding agent instructions inside [README.md](README.md): rejected because it mixes human onboarding with agent operational protocols and diverges from standard handbook root discovery.
  - Placing handbook files inside a subdirectory (e.g. `docs/agent/`): rejected because root-level files match the handbook defaults with zero relocation overhead in a small repository.
- Rationale — Keeps one authoritative source per responsibility, maintains zero disruption to Vite/ESLint/TypeScript/GitHub Pages tooling, and enables immediate multi-session and multi-agent discovery.
- Consequences — Maintainers and agents keep project workflow state in the six root markdown files and keep [README.md](README.md) focused on human setup and content updates. Root markdown files are excluded from Vite's `dist/` output and GitHub Pages artifacts.
- Risks — Documentation drift between [README.md](README.md) and [AGENTS.md](AGENTS.md) if build/sync commands change (mitigated by explicit update obligations in [AGENTS.md](AGENTS.md)).
- Related requirements — `REQ-005`
- Related tasks — `NONE`
- Reconsider when — The repository expands significantly or adopts an external issue tracker that supersedes local [TASKS.md](TASKS.md).
- Replaces — `NONE`

### Status history

| Date | Status | Reason | Superseding decision |
| --- | --- | --- | --- |
| 2026-12-16 | `ACCEPTED` | Authorized via `/adopt-handbook` integration on commit `bdcbd59`. | `NONE` |

## `DEC-002` — Use Node built-in `node:test` runner for zero-dependency automated tests

- Date — 2026-12-16
- Initial status — `ACCEPTED`
- Context — The repository needed simple automated tests covering content validation, Google Scholar sync parsing/merging, and static multi-page structure while keeping maintenance overhead minimal.
- Decision — Use Node's built-in `node:test` and `node:assert/strict` modules under `tests/*.test.mjs`, wired to `npm run test:unit`, `npm run check`, ESLint (`eslint src scripts tests`), and `.github/workflows/deploy.yml`, with entry-point guards and named exports in `scripts/validate-content.mjs` and `scripts/sync-publications.mjs`.
- Alternatives considered —
  - Adding Vitest + jsdom/Testing Library: rejected for initial scope because it introduces significant devDependencies and configuration overhead for a lightweight static site.
- Rationale — Project already requires Node `>=22.13.0` (CI runs Node 22), where `node:test` is built-in, fast (<100ms), deterministic, and adds zero external dependencies or lockfile churn.
- Consequences — Unit and structure tests run in milliseconds locally and in GitHub Actions without extra packages; browser/DOM rendering and visual layout tests remain out of scope until needed.
- Risks — React component rendering edge cases in `src/main.tsx` are not exercised by `node:test` alone (mitigated by strict TypeScript, ESLint + `jsx-a11y`, `validate-content.mjs`, Vite build, and manual preview on UI changes).
- Related requirements — `REQ-004`, `REQ-005`
- Related tasks — `TASK-002`
- Reconsider when — Interactive client-side UI logic grows enough to warrant DOM/component or end-to-end browser testing.
- Replaces — `NONE`

### Status history

| Date | Status | Reason | Superseding decision |
| --- | --- | --- | --- |
| 2026-12-16 | `ACCEPTED` | Implemented under `TASK-002` per user request for simple automated tests. | `NONE` |
