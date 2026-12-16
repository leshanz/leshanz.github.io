# Product requirements

## Product

- Name — `leshanz.github.io` (`leshanz-personal-site`)
- Problem — Provide an authoritative, easily maintainable online presence for Leshan Zhao's academic research, publications, talks, CV, and contact information.
- Objectives — Present clear biography, research focus, publications, and talks across clean static pages; automate publication metadata refreshes from Google Scholar and Crossref; validate content and local assets before deploying to GitHub Pages.
- Target users — Academic collaborators, physics researchers, hiring/fellowship committees, conference attendees, and the site owner (as content maintainer).
- Scope — Three static HTML/React pages (`/`, `/research/`, `/publications/`), static assets (`public/`), structured JSON data (`src/data/`), publication sync and content validation scripts (`scripts/`), and GitHub Pages CI/CD (`.github/workflows/deploy.yml`).
- Non-goals — Backend server, database, user authentication, or dynamic CMS (site is strictly static).
- Success metrics — Unknown / not yet defined by the product owner.

## Requirements

### `REQ-001` — Static multi-page site shell and metadata

- Type — Functional
- Behavior or quality threshold — Serve three static routes (`/`, `/research/`, `/publications/`) from `base: "/"` with shared header navigation, contact section, footer, accessible landmark/ARIA markup, and per-page SEO, Open Graph, and Twitter Card metadata.
- Acceptance criteria —
  - `REQ-001-AC1`: Vite production build emits `dist/index.html`, `dist/research/index.html`, and `dist/publications/index.html`.
  - `REQ-001-AC2`: Each HTML page declares its `data-page` attribute (`home`, `research`, `publications`) and loads `/src/main.tsx`.
  - `REQ-001-AC3`: ESLint including `eslint-plugin-jsx-a11y` passes with zero errors on `src` and `scripts`.
- Related or superseding requirements — `REQ-005`

### `REQ-002` — Home page profile, experience, CV, and contact

- Type — Functional
- Behavior or quality threshold — Render the hero section (headshot, title, summary, CV PDF link `/Leshan_Zhao_CV.pdf`, research link, contact anchor), research area marquee, About biography, Experience timeline, and Contact section (email, department address, Google Scholar, GitHub, LinkedIn).
- Acceptance criteria —
  - `REQ-002-AC1`: All local asset paths referenced in `src/main.tsx` (including `/leshan-zhao-head.jpg` and `/Leshan_Zhao_CV.pdf`) exist under `public/` and pass `scripts/validate-content.mjs`.
  - `REQ-002-AC2`: External links open in a new tab with `rel="noreferrer"`.
- Related or superseding requirements — `REQ-001`, `REQ-005`

### `REQ-003` — Research overview page

- Type — Functional
- Behavior or quality threshold — Render the Research page hero and research topic cards with indexed labels, titles, descriptions, and lazy-loaded figures from `public/research/`.
- Acceptance criteria —
  - `REQ-003-AC1`: Each research card references an existing image under `public/research/` validated by `scripts/validate-content.mjs` and includes descriptive `alt` text.
- Related or superseding requirements — `REQ-001`, `REQ-005`

### `REQ-004` — Publications and talks data management and rendering

- Type — Functional
- Behavior or quality threshold — Display journal articles from `src/data/publications.json` (with Google Scholar and optional journal links) and talks/presentations from `src/data/talks.json` sorted newest-first, plus profile links (Google Scholar, ORCID). Support refreshing `publications.json` via `scripts/sync-publications.mjs` while preserving overrides from `src/data/publication-overrides.json` and exiting without data loss if Scholar fails.
- Acceptance criteria —
  - `REQ-004-AC1`: `scripts/validate-content.mjs` verifies required fields, unique IDs, valid HTTP(S) URLs, newest-to-oldest publication years, `et al.` formatting (no ellipses), absence of `preprintUrl` or `arxiv.org` URLs, and valid ISO `YYYY-MM-DD` talk dates.
  - `REQ-004-AC2`: `scripts/sync-publications.mjs` merges `publication-overrides.json` with highest precedence and aborts without overwriting `publications.json` when no publications are parsed.
  - `REQ-004-AC3`: `TalksList` renders a fallback message when `talks` is empty and sorts non-empty entries newest-first by ISO date.
- Related or superseding requirements — `REQ-001`, `REQ-005`

### `REQ-005` — Automated verification, testing, and GitHub Pages deployment

- Type — Non-functional
- Behavior or quality threshold — Provide deterministic automated tests (`npm run test:unit`) and a single verification command (`npm run check` / `npm test`) covering linting, unit/structure tests, content validation, TypeScript type-checking, and production bundling, and automatically deploy `dist/` to GitHub Pages on pushes to `main` or manual workflow dispatch.
- Acceptance criteria —
  - `REQ-005-AC1`: `npm run check` executes `eslint src scripts tests`, `node --test tests/*.test.mjs`, `node scripts/validate-content.mjs`, `tsc --noEmit`, and `vite build` cleanly.
  - `REQ-005-AC2`: `.github/workflows/deploy.yml` runs `npm ci`, `npm run lint`, `npm run test:unit`, and `npm run build` on Node 22 before uploading `dist/` to GitHub Pages.
- Related or superseding requirements — `REQ-001`, `REQ-002`, `REQ-003`, `REQ-004`

## Boundaries and uncertainty

- Constraints — Static hosting on GitHub Pages; Node.js `>=22.13.0`; no backend runtime; publication sync depends on live Google Scholar HTML and Crossref API availability.
- Dependencies — React 19, Vite 8, TypeScript 5.9, ESLint 9 ecosystem, GitHub Actions (`actions/checkout@v6`, `actions/setup-node@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v4`, `actions/deploy-pages@v4`), Google Scholar, Crossref API.
- Assumptions — Repository Pages source is configured to **GitHub Actions** as documented in [README.md](README.md).
- Risks — Google Scholar markup changes or rate limiting can break `npm run publications:sync` (mitigated by fail-safe exit without overwriting `publications.json`); lack of automated UI/browser tests increases risk of visual regressions during layout changes (mitigated by manual preview checks).
- Open questions —
  - Should `summary` fields in `src/data/publication-overrides.json` be rendered in `PublicationList` or kept metadata-only? (Owner: User / project owner)
  - Can empty untracked local directories (`.openai/`, `app/`, `build/`, `db/`, `drizzle/`, `examples/`, `worker/`) be removed from the local working tree? (Owner: User / project owner)
  - Should `UebtZRa9Y70C` (APS Global Physics Summit 2026 abstract, also listed in `talks.json`) remain in `publications.json`? (Owner: User / project owner)
  - Are explicit success metrics or additional site sections planned? (Owner: User / project owner)

## Revision history

| Date | Revision | Affected IDs | Authorized change and reason |
| --- | --- | --- | --- |
| 2026-12-16 | `bdcbd59` | `REQ-001`, `REQ-002`, `REQ-003`, `REQ-004`, `REQ-005` | Initial baseline requirements documented from verified repository source during authorized `/adopt-handbook` integration. |
| 2026-12-16 | `bdcbd59` (working tree) | `REQ-005` | Refined verification criteria to include zero-dependency `node:test` automated test suite (`npm run test:unit`) and CI execution per user request (`TASK-002`). |
