# Development history

## 2026-12-16T12:55:00-05:00 — HANDBOOK-ADOPT

- Agent and session — Antigravity / `e62183b9-40ac-49ac-b262-a40135b5bebd`
- Objective — Adopt `~/agent-handbook` into the existing `leshanz.github.io` repository without modifying application code or behavior.
- Completed work — Inventoried repository structure, git history (`main` at `bdcbd59`), scripts, data contracts, and GitHub Pages CI/CD; preserved [README.md](README.md) as the human setup guide; created [AGENTS.md](AGENTS.md), [PRD.md](PRD.md), [TASKS.md](TASKS.md), [PROGRESS.md](PROGRESS.md), [HANDOFF.md](HANDOFF.md), and [DECISIONS.md](DECISIONS.md) mapped to `~/agent-handbook/AGENTS.md`.
- Significant files — [AGENTS.md](AGENTS.md), [PRD.md](PRD.md), [TASKS.md](TASKS.md), [PROGRESS.md](PROGRESS.md), [HANDOFF.md](HANDOFF.md), [DECISIONS.md](DECISIONS.md)
- Findings — No prior agent instructions or handbook records existed. Repository has clean tracked state on `main` (`bdcbd59`), 14 publications, 5 talks, 5 verified local assets, and no unit/E2E test suite beyond `npm run check`. Observed empty untracked local directories (`.openai/`, `app/`, `build/`, `db/`, `drizzle/`, `examples/`, `tests/`, `worker/`) and unused `summary` fields in `src/data/publication-overrides.json`.
- Verification performed — On commit `bdcbd59` (Node `v26.15.0`), executed `./node_modules/.bin/eslint src scripts`, `node scripts/validate-content.mjs`, `./node_modules/.bin/tsc --noEmit`, and `./node_modules/.bin/vite build` (also verified after creating handbook files). Note: `npm run check` exited `255` inside the sandboxed command runner due to npm wrapper sandbox restrictions, while all four underlying checks passed directly.
- Results — All four checks `PASS`: ESLint zero errors; content validation confirmed `14 publications, 5 talks, and 5 local assets`; `tsc --noEmit` exited `0`; `vite build` built all 3 HTML entry points and assets in `dist/`.
- Limitations — `npm run publications:sync` was not executed (requires live network access to Google Scholar/Crossref and is out of scope for handbook adoption); live browser rendering was not checked because no application code changed.
- Decisions — `DEC-001`
- Follow-up — Repository is idle; await user decision on committing the new handbook files and scoping the next development task.

## 2026-12-16T13:02:00-05:00 — TASK-001, TASK-002

- Agent and session — Antigravity / `e62183b9-40ac-49ac-b262-a40135b5bebd`
- Objective — Refresh publications from Google Scholar/Crossref (`TASK-001`) and add simple zero-dependency automated tests integrated with npm scripts and CI (`TASK-002`).
- Completed work — Ran `node scripts/sync-publications.mjs` to update `src/data/publications.json` from 14 to 17 publications while preserving `src/data/publication-overrides.json`; exported pure helpers and added CLI entry-point guards in `scripts/validate-content.mjs` and `scripts/sync-publications.mjs`; added 21 automated tests across `tests/validate-content.test.mjs`, `tests/sync-publications.test.mjs`, and `tests/site-structure.test.mjs` using `node:test`; wired `test:unit`, `check`, `lint`, and `.github/workflows/deploy.yml`; updated `README.md` and handbook docs.
- Significant files — `src/data/publications.json`, `scripts/validate-content.mjs`, `scripts/sync-publications.mjs`, `tests/validate-content.test.mjs`, `tests/sync-publications.test.mjs`, `tests/site-structure.test.mjs`, `package.json`, `.github/workflows/deploy.yml`, `README.md`, `AGENTS.md`, `PRD.md`, `TASKS.md`, `DECISIONS.md`, `HANDOFF.md`
- Findings — Google Scholar sync added 3 2026 items (`5nxA0vEk-isC`, `UebtZRa9Y70C`, `hqOjcs7Dif8C`), updated `LkGwnXOMwfcC` to the 2024 ICRC TAROGE-M paper with DOI `10.22323/1.444.1126`, updated citation counts, and trimmed trailing venue spaces. Noted raw LaTeX `\mathrm{...}` in `hqOjcs7Dif8C` title and overlap of `UebtZRa9Y70C` with `talks.json` for user review.
- Verification performed — Live Scholar/Crossref sync (`node scripts/sync-publications.mjs`, outside sandbox for network access), plus sandboxed `node --test tests/*.test.mjs`, `./node_modules/.bin/eslint src scripts tests`, `node scripts/validate-content.mjs`, `./node_modules/.bin/tsc --noEmit`, and `./node_modules/.bin/vite build`.
- Results — All checks `PASS`: 17 publications synced; 21/21 unit/structure tests passed in ~97ms; ESLint 0 errors; content validation passed (`17 publications, 5 talks, and 5 local assets`); `tsc --noEmit` and `vite build` exited 0.
- Limitations — `npm run check` wrapper was not re-run outside sandbox (all 5 underlying commands passed directly); browser rendering was not manually checked because `src/main.tsx` and `src/styles.css` were not modified.
- Decisions — `DEC-002`
- Follow-up — Repository is idle; await user review/commit decision and confirmation on optional title override for `hqOjcs7Dif8C` or keeping `UebtZRa9Y70C` in `publications.json`.
