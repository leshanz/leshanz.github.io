# Project operating instructions

## Purpose and discovery

- Project overview — `leshanz.github.io` (`leshanz-personal-site`), personal academic research website for Leshan Zhao (Ph.D. candidate, Department of Physics and Astronomy, Johns Hopkins University).
- Objectives — Present biography, academic/industry experience, research areas, journal publications, talks/presentations, CV, and external profile links as a fast static multi-page site published to GitHub Pages.
- Global entry — `~/agent-handbook/AGENTS.md` (keep read-only during project work).
- Repository structure —
  - `index.html`, `research/index.html`, `publications/index.html`: Multi-page HTML entry points (`data-page="home" | "research" | "publications"`) and SEO/Open Graph metadata.
  - `src/main.tsx`: React application entry and all page/section components (`Header`, `HomePage`, `ResearchPage`, `PublicationsPage`, `ResearchCards`, `PublicationList`, `TalksList`, `ContactSection`, `Footer`).
  - `src/styles.css`: Site-wide stylesheet.
  - `src/data/publications.json`: Publication list synced from Google Scholar and Crossref.
  - `src/data/publication-overrides.json`: Manual overrides (verified DOIs, journal URLs, custom summaries) preserved across syncs.
  - `src/data/talks.json`: Manually maintained talks and presentations data (includes `_instructions` and `_template`).
  - `public/`: Static assets served from site root (`Leshan_Zhao_CV.pdf`, `leshan-zhao-head.jpg`, `og.png`, `research/{disorder,machine-learning,spectroscopy}.png`).
  - `scripts/validate-content.mjs`: Content schema, ordering, URL, and referenced local asset validator.
  - `scripts/sync-publications.mjs`: Google Scholar + Crossref publication sync script.
  - `tests/`: Automated Node (`node:test`) unit and site-structure tests (`validate-content.test.mjs`, `sync-publications.test.mjs`, `site-structure.test.mjs`).
  - `.github/workflows/deploy.yml`: GitHub Actions CI validation, testing, and GitHub Pages deployment workflow.
  - `eslint.config.mjs`, `tsconfig.json`, `vite.config.ts`, `package.json`: Tooling and build configuration.
  - Untracked local directories (`.openai/`, `app/`, `build/`, `db/`, `drizzle/`, `examples/`, `worker/`): Currently empty local leftovers not tracked by Git.
- Technology stack — Node.js `>=22.13.0` (ESM `"type": "module"`), React `19.2.6`, React DOM `19.2.6`, TypeScript `5.9.3`, Vite `8.0.13`, ESLint `9.39.4` (`typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`).
- Architecture and module boundaries — Static multi-page Vite app (`base: "/"`). Each HTML entry loads `/src/main.tsx` and selects its view via `document.body.dataset.page`. Structured data lives in `src/data/*.json`; static media and CV live in `public/`; build-time content integrity is enforced by `scripts/validate-content.mjs`.

## Canonical sources

Paths are project-relative unless explicitly external.

| Responsibility | Location |
| --- | --- |
| Requirements | [PRD.md](PRD.md) |
| Tasks and current status | [TASKS.md](TASKS.md) |
| Recent history | [PROGRESS.md](PROGRESS.md) |
| Continuation | [HANDOFF.md](HANDOFF.md) |
| Decisions | [DECISIONS.md](DECISIONS.md) |
| Implementation and canonical data | `index.html`, `research/index.html`, `publications/index.html`, `src/`, `public/`, `scripts/`, `tests/` |
| Verification evidence | Recorded per check in [TASKS.md](TASKS.md), [HANDOFF.md](HANDOFF.md), [PROGRESS.md](PROGRESS.md), and GitHub Actions runs for `.github/workflows/deploy.yml` |
| Other references | [README.md](README.md) (human setup and content update guide), `.github/workflows/deploy.yml` (Pages build/deploy workflow) |

## Execution

- Development environment — Node.js `>=22.13.0` (CI pins Node 22) and npm.
- Setup — `npm ci`; start dev server with `npm run dev`; preview built output with `npm run preview`.
- Build — `npm run build` (runs `npm run content:validate && tsc --noEmit && vite build`, emitting `dist/`).
- Test — `npm run test:unit` runs `node --test tests/*.test.mjs`; `npm test` aliases `npm run check`.
- Verification — `npm run check` (`npm run lint && npm run test:unit && npm run build`) must exit `0`:
  1. `eslint src scripts tests` passes with zero errors/warnings.
  2. `node --test tests/*.test.mjs` passes all unit and structure tests.
  3. `node scripts/validate-content.mjs` confirms valid publication/talk schemas, ordering, URLs, and referenced `public/` assets.
  4. `tsc --noEmit` passes strict TypeScript checks.
  5. `vite build` produces `dist/index.html`, `dist/research/index.html`, `dist/publications/index.html`, and bundled assets.
  - When updating publications, run `npm run publications:sync` (requires live network access to Google Scholar and Crossref), inspect the diff in `src/data/publications.json`, and run `npm run check`.
  - When changing UI layout or styling, also perform manual visual verification via `npm run dev` or `npm run preview` (note explicitly if skipped).

## Local constraints

- Conventions — Use English for site copy, code, comments, and technical documentation. Keep `src/data/publications.json` ordered newest-to-oldest, format truncated authors with `et al.` (never `...` or `…`), and exclude `preprintUrl` or `arxiv.org` URLs. Keep verified DOIs, journal URLs, and custom summaries in `src/data/publication-overrides.json`. Maintain `src/data/talks.json` manually using ISO `YYYY-MM-DD` dates (`src/main.tsx` sorts talks newest-first at render time).
- Restricted files and directories — Keep `~/agent-handbook` read-only. Do not commit files ignored by `.gitignore` (`dist/`, `node_modules/`, `*.tsbuildinfo`, `.DS_Store`, `.next/`, `.vinext/`, `.wrangler/`). Do not overwrite binary assets in `public/` (`Leshan_Zhao_CV.pdf`, photos, research figures) without explicit user direction. Do not push to `main` without authorization (pushes to `main` automatically deploy to GitHub Pages).
- Data handling — All tracked content is public academic information. Never commit secrets, tokens, or private personal data. `scripts/sync-publications.mjs` optionally reads `GOOGLE_SCHOLAR_ID` (defaults to `IcP_P_sAAAAJ`).
- Documentation — The assigned agent or maintainer updates [TASKS.md](TASKS.md), [PROGRESS.md](PROGRESS.md), [HANDOFF.md](HANDOFF.md), [PRD.md](PRD.md), [DECISIONS.md](DECISIONS.md), and this file per handbook rules. Keep [README.md](README.md) accurate when human setup, validation, or content-update workflows change.
- Known constraints — Automated tests cover validation logic, Scholar parsing/merging, and static site structure via `node:test`, but no automated browser/visual regression tests exist. `scripts/sync-publications.mjs` relies on Google Scholar HTML structure and Crossref API and exits without overwriting `src/data/publications.json` if Scholar blocks or changes markup. `src/data/publication-overrides.json` contains `summary` strings that `src/main.tsx` does not currently render.
- Workflow exceptions — None currently authorized. Apply handbook workflows proportionally to task scope (lightweight start/close for small isolated copy or data edits).
- Coordination — Single-maintainer repository (`leshanz`). Default to sequential ownership tracked in [TASKS.md](TASKS.md) and [HANDOFF.md](HANDOFF.md). If parallel agents are introduced, register claims in [TASKS.md](TASKS.md), assign one writer per shared file, and designate the user (or an appointed coordinator) as integrator.
