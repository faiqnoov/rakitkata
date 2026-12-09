# RakitKata — Implementation Tasks

> **Source of truth:** [`PLAN.md`](./PLAN.md). If this file conflicts with `PLAN.md`, `PLAN.md` wins.
> **Purpose:** Sequential, agent-sized implementation roadmap. Pick **one task at a time**, implement only its scope, run its verification, and report actual results.
> **Created:** 2026-12-09

---

## How to Use This File

1. Read the referenced `PLAN.md` section(s) for the task before starting.
2. Confirm all **Dependencies** are complete.
3. If the task contains a **Needs Confirmation** item that is still open, use the documented placeholder strategy or stop and ask the owner. Never invent values.
4. Stay inside the task **Scope**. Anything listed as out of scope belongs to another task.
5. Run the task's **Verification** steps and report actual results (`PLAN.md` §12: do not claim a check passed unless it was run).
6. Mark the task complete by changing `[ ]` to `[x]` in the [Progress Checklist](#progress-checklist).

### Standard verification commands

Use these whenever a task says **"Standard checks"**:

```sh
pnpm astro check   # available after T002
pnpm build
```

Dev server (per `AGENTS.md`):

```sh
pnpm astro dev --background
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

### Priority labels

| Label | Meaning |
|---|---|
| **MVP** | Required for the initial public release (`PLAN.md` §4 P0/P1, §16). |
| **MVP (P2)** | Part of the initial release plan but may follow after the core site works (`PLAN.md` §4 P2). |
| **Conditional** | Only required if a pending owner decision makes it necessary. |
| **Optional / Future** | Not required for launch. Listed in [Future Enhancements](#phase-9--optional--future-enhancements). |

### Global rules for every task

- Do not modify `PLAN.md`.
- Do not recreate the Astro project or blindly replace generated config (`PLAN.md` §8, §15).
- Do not add dependencies unless the task explicitly justifies them (`PLAN.md` §7.5, §12).
- No React, no shadcn/ui, no state libraries, no CMS, no database, no server adapter (`PLAN.md` §7.3–7.5, §14).
- No fabricated clients, logos, testimonials, statistics, contact details, prices, or turnaround promises (`PLAN.md` §3.4).
- User-facing copy is in Bahasa Indonesia; technical English terms are acceptable (`PLAN.md` §9.3).
- If a `PLAN.md` technical detail is outdated for the installed version, check official docs and propose the smallest compatible adjustment (`PLAN.md` §15.12).

---

## Repository Baseline (observed at task creation)

Recorded so tasks do not assume a blank project. **T001 must re-verify this.**

| Item | Observed state |
|---|---|
| Astro | `astro@^7.4.14` (installed `7.4.14`), only dependency |
| Node | `engines.node >= 22.23.4`; local `v24.14.1` |
| pnpm | local `8.7.5`; `pnpm-lock.yaml` present |
| TypeScript | `tsconfig.json` extends `astro/tsconfigs/strict` |
| `astro.config.mjs` | Empty `defineConfig({})` — no integrations, no `site` |
| Pages | `src/pages/index.astro` (starter page, `lang="en"`) |
| Public | `favicon.ico`, `favicon.svg` (Astro defaults) |
| Not installed | Tailwind CSS, `@astrojs/check`, `@lucide/astro`, `@astrojs/sitemap`, `@astrojs/mdx` |
| Git | Two commits; **no remote configured** |
| Other | `AGENTS.md`, `README.md` (starter), `.vscode/` |

---

## Open Decisions Register (Needs Confirmation)

From `PLAN.md` §17 plus ambiguities found while decomposing. Tasks reference these IDs.

| ID | Decision | Affects | Placeholder strategy until confirmed |
|---|---|---|---|
| **D1** | Final domain / canonical URL | T007, T037, T038, T039, T050 | Keep `site` in one config location; use clearly marked placeholder; do not deploy to a custom domain. |
| **D2** | Official business email and WhatsApp number | T007, T010, T029 | Fields left `undefined`/empty in `site.ts`; UI hides contact items that are not confirmed. |
| **D3** | Official social media profiles | T007, T010 | Render no social links. |
| **D4** | Whether to publish service prices | T013, T026 | No prices anywhere; FAQ pricing answer directs to a conversation. |
| **D5** | Contact path: WhatsApp CTA, form, or both; form provider if any | T029, T030, T036 | CTAs link to `/contact/`; contact page shows only confirmed channels. |
| **D6** | Final portfolio samples and publication permissions | T025, T028 | Only fictional, clearly labelled concept samples. |
| **D7** | Whether the blog is included in the first public release | T009, T033–T035, T038 | Build blog as P2; exclude "Blog" nav link and blog routes from launch if no quality articles exist. |
| **D8** | Final logo and wordmark assets | T009, T010, T040 | Text-based "RakitKata" wordmark in Manrope; placeholder favicon/OG image marked for replacement. |
| **D9** | Whether analytics are necessary | F001, T036 | No analytics or tracking scripts. |
| **D10** | Revision policy and turnaround times | T013 (FAQ) | FAQ answers describe the process without numbers or limits (`PLAN.md` §5.8). |
| **D11** | Owner/studio background details for About page | T032 | Use only positioning, approach, and values from `PLAN.md` §2; no invented history, team size, or credentials. |
| **D12** | Mobile navigation interaction pattern (no-JS `<details>` vs. small inline script) | T009 | Default to the simplest accessible option; record the choice in the task report. |
| **D13** | Measurable performance/accessibility targets (e.g. Lighthouse thresholds) | T044, T045 | `PLAN.md` defines none. Record actual results; fix clear issues; do not claim a target. |
| **D14** | GitHub repository owner/name | T048 | Do not create a remote without owner input. |
| **D15** | `www` vs. apex canonical host and trailing-slash policy | T037, T050 | Follow Astro defaults producing `/route/` URLs (matches `PLAN.md` §4); decide host at deployment. |

---

## Phase 0 — Repository Baseline & Tooling

### T001 — Inspect repository and verify environment
- **Priority:** MVP
- **PLAN refs:** §7.1, §8, §15
- **Objective:** Confirm the actual starting state before any change, and confirm the starter project installs and builds.
- **Scope:**
  - Review `package.json`, `pnpm-lock.yaml`, `astro.config.mjs`, `tsconfig.json`, `src/`, `public/`, `.gitignore`, `README.md`, `AGENTS.md`.
  - Confirm installed Astro version and Node/pnpm versions; check that the local pnpm version is compatible with the lockfile version.
  - Note which `PLAN.md` §7.1 dependencies are missing.
  - Check the current Astro docs for the installed major version on: Tailwind integration, Content Collections config filename/loader API, fonts handling, sitemap integration.
  - No file changes (except, optionally, a short note in the task report).
- **Dependencies:** None
- **Acceptance Criteria:**
  - Written summary of versions, installed/missing dependencies, and any `PLAN.md` details that differ from the installed Astro version (e.g. config filenames/APIs).
  - `pnpm install` completes without errors.
  - `pnpm build` succeeds on the unmodified starter.
- **Verification:** `node -v`, `pnpm -v`, `pnpm install --frozen-lockfile`, `pnpm build`, `git status` (clean apart from expected untracked docs).

### T002 — Add Astro type-checking command
- **Priority:** MVP
- **PLAN refs:** §7.1 (TypeScript strict), §12 (Code quality checks)
- **Objective:** Make `pnpm astro check` available so every later task can type-check.
- **Scope:**
  - Add `@astrojs/check` and `typescript` as dev dependencies (justified by §12).
  - Optionally add a `check` script to `package.json` (`astro check`).
  - Keep `tsconfig.json` on `astro/tsconfigs/strict`.
- **Dependencies:** T001
- **Acceptance Criteria:**
  - `pnpm astro check` runs and reports 0 errors on the current codebase.
  - No other dependencies added.
- **Verification:** `pnpm astro check`, `pnpm build`.

### T003 — Update README for RakitKata
- **Priority:** MVP
- **PLAN refs:** §15
- **Objective:** Replace the Astro starter README with a short project README.
- **Scope:** `README.md` only — project name, one-line description, requirements (Node, pnpm), commands (install, dev in background mode, check, build, preview), pointers to `PLAN.md` and `TASKS.md`. No business facts beyond `PLAN.md` §1.
- **Dependencies:** T002
- **Acceptance Criteria:** README commands match `package.json` scripts and `AGENTS.md`; no starter boilerplate remains.
- **Verification:** Manually run each documented command once (dev server via `--background`, then `stop`).

---

## Phase 1 — Design System Foundation

### T004 — Install and configure Tailwind CSS v4
- **Priority:** MVP
- **PLAN refs:** §6, §7.1, §8 (`styles/global.css`)
- **Objective:** Add Tailwind CSS v4 using the method officially supported for the installed Astro version.
- **Scope:**
  - Prefer `pnpm astro add tailwind` (or the documented manual Vite-plugin setup) — follow current Astro/Tailwind docs.
  - Create `src/styles/global.css` with the Tailwind import.
  - Preserve existing config; only add what Tailwind requires.
  - Out of scope: design tokens (T005), fonts (T006).
- **Dependencies:** T002
- **Acceptance Criteria:**
  - Tailwind utilities render when `global.css` is imported into a page.
  - No `tailwind.config.*` file unless the installed version requires one (v4 is CSS-first).
  - Standard checks pass.
- **Verification:** Standard checks; temporarily apply a utility class on the starter page in the dev server and confirm it renders, then revert the test markup.

### T005 — Define design tokens in global CSS
- **Priority:** MVP
- **PLAN refs:** §6.2, §6.4, §6.5
- **Objective:** Encode brand colors, layout width, radius, and base styles as Tailwind v4 theme tokens.
- **Scope:** `src/styles/global.css`:
  - Colors exactly as §6.2: `ivory #F7F6F1`, `brand #263D32`, `charcoal #252923`, `accent #D8A16D`, `surface #E9E7DF`, `white #FFFFFF`.
  - Content max-width ≈ `1200px`; radius tokens within `8px–16px`; a consistent spacing scale (Tailwind default is acceptable).
  - Base styles: body background `ivory`, text `charcoal`, visible `:focus-visible` outline, `prefers-reduced-motion` rule that minimizes transitions/animations.
  - Out of scope: typography (T006).
- **Dependencies:** T004
- **Acceptance Criteria:**
  - Utilities such as `bg-ivory`, `text-brand`, `bg-surface` work.
  - Focus outline is clearly visible on light backgrounds.
  - Accent color is documented (CSS comment) as not for long body text on light backgrounds.
  - Brand-on-ivory, charcoal-on-ivory, and white-on-brand text meet WCAG AA contrast (check with a contrast tool; record ratios).
- **Verification:** Standard checks; contrast checker results recorded; inspect a test page in the dev server with OS reduced-motion enabled.

### T006 — Set up Manrope typography and type scale
- **Priority:** MVP
- **PLAN refs:** §6.3, §12 (fonts)
- **Objective:** Load Manrope efficiently and define the typographic scale.
- **Scope:**
  - Self-host Manrope if practical (Astro's built-in fonts feature if available in the installed version, or a self-hosted variable/woff2 file). Use a robust fallback stack.
  - Load only the weights actually used (decide a minimal set, e.g. regular/medium/semibold/bold or a single variable file; record choice).
  - Define scale tokens/classes for display, section heading, body, label/eyebrow, metadata; comfortable body line-height; readable measure for long-form (~65–75ch).
  - Avoid adding a second font family.
- **Dependencies:** T005
- **Acceptance Criteria:**
  - Manrope renders in the browser; fallback looks acceptable when fonts are blocked.
  - Only the selected weights are requested (Network tab).
  - No layout-breaking font swap; `font-display` strategy chosen deliberately.
  - Standard checks pass.
- **Verification:** Standard checks; DevTools Network tab (font requests); visual check with fonts blocked.

### T007 — Create central site configuration
- **Priority:** MVP
- **PLAN refs:** §7.6, §8 (`lib/site.ts`), §13, §17
- **Objective:** Single source for site name, descriptor, tagline, default SEO values, URL, and contact/social details.
- **Scope:** `src/lib/site.ts` with typed exports:
  - `name: "RakitKata"`, `descriptor`, `tagline`, `locale: "id"`, default title/description (§10).
  - `url`: placeholder clearly marked **Needs Confirmation (D1)**.
  - `contact`: `email`, `whatsapp` — optional/undefined until **D2** confirmed.
  - `social`: empty until **D3** confirmed.
  - No secrets or private data.
- **Dependencies:** T002
- **Acceptance Criteria:**
  - All placeholders are marked with a consistent, searchable comment (e.g. `// NEEDS CONFIRMATION: D1`).
  - Types allow absent contact/social values so UI can conditionally hide them.
  - No invented phone numbers, emails, or URLs.
- **Verification:** `pnpm astro check`; `grep -rn "NEEDS CONFIRMATION" src/`.

### T008 — Create BaseLayout with SEO head
- **Priority:** MVP
- **PLAN refs:** §8 (`layouts/BaseLayout.astro`), §10, §11
- **Objective:** Shared page shell with semantic structure and per-page metadata.
- **Scope:** `src/layouts/BaseLayout.astro`:
  - Props (typed): `title`, `description`, optional `image`, optional `canonical` override, optional `noindex`.
  - `<html lang="id">`, charset, viewport, favicon links, `<title>`, meta description, canonical (built from `Astro.site` + path when available), Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:image`, `og:locale` = `id_ID`, `og:site_name`), Twitter card basics.
  - Imports `global.css`; skip-to-content link; `<main id="main">` slot. Header/footer slots or direct includes added in T009/T010.
  - Out of scope: `site` value in config (T037), OG image asset (T040).
- **Dependencies:** T006, T007
- **Acceptance Criteria:**
  - Head renders all listed tags with values from props/`site.ts` defaults.
  - Canonical logic degrades safely when `site` is not yet configured (no broken/`undefined` URLs).
  - Skip link is the first focusable element and becomes visible on focus.
  - Standard checks pass.
- **Verification:** Standard checks; view page source in dev server; Tab once to see skip link.

### T009 — Build Navbar with responsive navigation
- **Priority:** MVP
- **PLAN refs:** §5.1, §6.5, §11
- **Objective:** Site header with wordmark, navigation, and primary CTA, accessible on all screen sizes.
- **Scope:**
  - `src/data/navigation.ts`: typed nav items — Layanan `/services/`, Portfolio `/portfolio/`, Tentang `/about/`, Blog `/blog/` (Blog visibility controlled by a flag pending **D7**); primary CTA "Diskusikan Proyek" → `/contact/` (pending **D5**).
  - `src/components/layout/Navbar.astro` inside `<header>` with `<nav aria-label>`.
  - Text wordmark "RakitKata" linking to `/` (pending **D8**).
  - Active state using `aria-current="page"`; hover and focus-visible styles.
  - Mobile navigation using the simplest accessible pattern (**D12**); icon-only toggle must have an accessible name; usable without a framework.
- **Dependencies:** T008
- **Acceptance Criteria:**
  - Keyboard: all links and toggle reachable and operable; focus visible; menu closable.
  - Active page indicated by more than color alone.
  - No horizontal overflow at 360px; touch targets comfortable (~44px).
  - No client framework hydration; any script is minimal and inline/bundled by Astro.
  - Standard checks pass.
- **Verification:** Standard checks; dev server at 360/768/1440px; keyboard-only navigation test.

### T010 — Build Footer
- **Priority:** MVP
- **PLAN refs:** §5.10, §3.4
- **Objective:** Site-wide footer with confirmed information only.
- **Scope:** `src/components/layout/Footer.astro`:
  - Wordmark + short description (from `PLAN.md` §1.1/§2.3), main nav, service links (to `/services/` anchors or page), tagline "Complexity, Clearly Communicated.", copyright with current year.
  - Contact details render only if present in `site.ts` (**D2**); social links only if present (**D3**).
  - Add Navbar + Footer to `BaseLayout`.
- **Dependencies:** T009
- **Acceptance Criteria:**
  - `<footer>` landmark; links crawlable; no empty or `#` links.
  - With no confirmed contact/social data, those blocks are absent (not "TBD" text).
  - Standard checks pass.
- **Verification:** Standard checks; dev server visual check mobile/desktop; inspect rendered HTML for empty hrefs.

### T011 — Create core UI primitives
- **Priority:** MVP
- **PLAN refs:** §8 (`components/ui/`), §6.4, §12
- **Objective:** Minimal reusable primitives needed by homepage sections.
- **Scope:**
  - `Container.astro` (max-width ≈1200px, responsive gutters).
  - `Button.astro` (renders `<a>` or `<button>`; variants: primary `brand`, secondary/outline; typed props; focus-visible style; comfortable touch target).
  - `SectionHeading.astro` (optional eyebrow, heading level prop to keep hierarchy correct, optional intro).
  - Do not create other primitives until a second use exists (§8 structure notes).
- **Dependencies:** T005, T006
- **Acceptance Criteria:**
  - Props typed with TypeScript interfaces.
  - Button variants meet contrast; heading level is configurable (no forced `h2`).
  - Standard checks pass.
- **Verification:** Standard checks; render each variant on a temporary page in dev, then remove test page.

### T012 — Add Lucide icons (on first need)
- **Priority:** MVP (only when icons are first required)
- **PLAN refs:** §7.1
- **Objective:** Install `@lucide/astro` at the point a component first needs an icon (likely T009 menu toggle or T016 service cards).
- **Scope:** Install `@lucide/astro`; use tree-shaken per-icon imports; decorative icons get `aria-hidden="true"`; meaningful icons/controls have accessible names.
- **Dependencies:** T004
- **Acceptance Criteria:** Icons render server-side as inline SVG; no client JS added; standard checks pass.
- **Verification:** Standard checks; inspect HTML output for inline SVG; confirm no new client bundle.

---

## Phase 2 — Homepage (P0)

> Section order follows `PLAN.md` §5. Each section is an `.astro` component in `src/components/sections/`, rendered without client hydration.

### T013 — Create homepage content data files
- **Priority:** MVP
- **PLAN refs:** §3, §5.4, §5.6, §5.8, §8 (`data/`)
- **Objective:** Keep structured homepage content separate from presentation.
- **Scope:**
  - `src/data/services.ts`: three service groups (§3.1–3.3) — `slug/id`, title, purpose/short description, deliverables list, link target.
  - `src/data/process.ts`: four stages (§5.6) — Discovery, Research & Structure, Writing & Review, Delivery & Handover.
  - `src/data/faq.ts`: six questions from §5.8 with concise, honest Bahasa Indonesia answers. No turnaround times, revision limits (**D10**), or prices (**D4**). "Markdown/Docs-as-Code" answer must not overpromise.
  - Typed exports.
- **Dependencies:** T002
- **Acceptance Criteria:**
  - Content matches `PLAN.md` service lists and process stages; nothing added that `PLAN.md` doesn't support.
  - FAQ answers flagged for owner review with `// NEEDS CONFIRMATION: owner copy review` where they describe business policy.
  - `pnpm astro check` passes.
- **Verification:** `pnpm astro check`; manual copy review against §3, §5.6, §5.8.

### T014 — Build Hero section with documentation visual
- **Priority:** MVP
- **PLAN refs:** §5.2, §6.1
- **Objective:** Hero with exact copy and an original documentation-inspired composition.
- **Scope:** `src/components/sections/Hero.astro`:
  - Eyebrow `TECHNICAL WRITING & DOCUMENTATION STUDIO`, `<h1>` `Informasi Kompleks. Dokumentasi yang Jelas.`, supporting copy (exact text from §5.2).
  - CTAs: "Diskusikan Proyek" (primary → `/contact/`), "Lihat Layanan" (secondary → `/services/` or `#layanan`).
  - Visual: HTML/CSS/SVG composition (e.g. document preview, spec snippet, API reference card, or small process diagram). No stock photos, no heavy gradients/glassmorphism.
  - Visual is decorative → `aria-hidden` or has meaningful text alternative; must not duplicate the `h1`.
- **Dependencies:** T011, T010
- **Acceptance Criteria:**
  - Exactly one `<h1>` on the homepage (this one).
  - Text left-aligned or editorial layout (avoid large centered text blocks, §6.1).
  - Readable and non-overflowing at 360px; visual may simplify or stack on mobile.
  - No client JS; standard checks pass.
- **Verification:** Standard checks; dev server at 360/430/768/1024/1440px.

### T015 — Build Problem & Solution section
- **Priority:** MVP
- **PLAN refs:** §2.2, §5.3
- **Objective:** Explain common documentation problems and how RakitKata addresses them.
- **Scope:** `src/components/sections/ProblemSolution.astro`; copy derived from §2.2 problems; practical, non-fear-based tone; no statistics.
- **Dependencies:** T011
- **Acceptance Criteria:** Uses `<section>` with an `h2`; no invented metrics or claims; collapses to single column on mobile; standard checks pass.
- **Verification:** Standard checks; visual check mobile/desktop; copy review against §2.2 and §3.4.

### T016 — Build Services Overview section and ServiceCard
- **Priority:** MVP
- **PLAN refs:** §5.4, §8 (`ServiceCard.astro`)
- **Objective:** Present the three service groups on the homepage.
- **Scope:** `src/components/ui/ServiceCard.astro` (typed props) and `src/components/sections/ServicesOverview.astro` consuming `data/services.ts`. Each card: title, short description, representative deliverables, link to the relevant `/services/` anchor. Section `id="layanan"` for in-page link.
- **Dependencies:** T013, T011 (T012 if icons are used)
- **Acceptance Criteria:** Three cards with correct content; link text is descriptive (not just "Selengkapnya" without context, or uses `aria-label`); restrained card styling (§6.1 "too many rounded cards"); 1→3 column responsive grid; standard checks pass.
- **Verification:** Standard checks; responsive check; keyboard focus on card links.

### T017 — Build Documentation Showcase section
- **Priority:** MVP
- **PLAN refs:** §3.4, §5.5
- **Objective:** Show previews of the type of work RakitKata produces.
- **Scope:** `src/components/sections/DocumentationShowcase.astro` with three previews: User guide, API reference, Process/workflow documentation. Built with HTML/CSS/SVG. Each clearly labelled **Illustrative Sample** / **Concept Project**. Optional link to `/portfolio/` (enable after T027).
- **Dependencies:** T011
- **Acceptance Criteria:**
  - Every preview visibly labelled as illustrative (not color-only).
  - Previews remain readable on mobile (scaled, stacked, or scrollable within a contained region without page overflow).
  - Fictional content only — no real company names or confidential material.
  - Standard checks pass.
- **Verification:** Standard checks; 360px check for readability and overflow; content-integrity review.

### T018 — Build Working Process section
- **Priority:** MVP
- **PLAN refs:** §5.6
- **Objective:** Present the four-stage process.
- **Scope:** `src/components/sections/WorkingProcess.astro` consuming `data/process.ts`; semantic ordered list (`<ol>`).
- **Dependencies:** T013, T011
- **Acceptance Criteria:** Four stages in order with descriptions; copy does not imply client review/validation can be skipped; standard checks pass.
- **Verification:** Standard checks; screen reader / HTML inspection confirms `<ol>`; responsive check.

### T019 — Build Ideal Clients section
- **Priority:** MVP
- **PLAN refs:** §2.1, §5.7
- **Objective:** Show the audience groups RakitKata serves.
- **Scope:** `src/components/sections/IdealClients.astro` — software houses, SaaS/startups, IT teams, operations teams/SMEs. Audience descriptions only; **no logos or client names**.
- **Dependencies:** T011
- **Acceptance Criteria:** Four groups shown; no implied existing clients; standard checks pass.
- **Verification:** Standard checks; responsive check; content-integrity review.

### T020 — Build FAQ section
- **Priority:** MVP
- **PLAN refs:** §5.8, §11
- **Objective:** Accessible FAQ using native disclosure.
- **Scope:** `src/components/sections/FAQ.astro` consuming `data/faq.ts`; native `<details>`/`<summary>`; visible focus and open/closed indicator.
- **Dependencies:** T013, T011
- **Acceptance Criteria:** Keyboard operable (Enter/Space); state indicator not color-only; no JS; standard checks pass.
- **Verification:** Standard checks; keyboard test; reduced-motion check if any transition is added.

### T021 — Build Final CTA section
- **Priority:** MVP
- **PLAN refs:** §5.9
- **Objective:** Closing conversion section.
- **Scope:** `src/components/sections/FinalCTA.astro` — headline `Dokumentasi yang Lebih Baik Dimulai dari Percakapan.`, supporting copy (exact, §5.9), CTA "Konsultasikan Proyek Anda" → `/contact/` (**D5**).
- **Dependencies:** T011
- **Acceptance Criteria:** Exact copy; contrast meets AA (e.g. if on `brand` background); standard checks pass.
- **Verification:** Standard checks; contrast check; responsive check.

### T022 — Assemble homepage and set metadata
- **Priority:** MVP
- **PLAN refs:** §5, §10
- **Objective:** Replace the starter `index.astro` with the full homepage.
- **Scope:** `src/pages/index.astro` using `BaseLayout` and sections in §5 order (Hero → ProblemSolution → ServicesOverview → DocumentationShowcase → WorkingProcess → IdealClients → FAQ → FinalCTA). Title `RakitKata — Technical Writing & Documentation Studio`; description exactly as §10.
- **Dependencies:** T014–T021
- **Acceptance Criteria:**
  - Section order matches §5; heading hierarchy is h1 → h2 → h3 without skips.
  - Landmarks: one `header`, `nav`, `main`, `footer`.
  - CTA links resolve (temporary 404 for `/contact/` is acceptable only until T029; note it in report).
  - Standard checks pass; page has zero hydrated islands.
- **Verification:** Standard checks; dev server full-page review at 360/430/768/1024/1440px; inspect heading outline (e.g. DevTools Accessibility tree or an outline extension).

---

## Phase 3 — Content Collections

### T023 — Define blog and portfolio content collections
- **Priority:** MVP
- **PLAN refs:** §7.1, §8 (`content.config.ts`), §9.1, §9.2
- **Objective:** Schema-validated collections using the installed Astro version's API.
- **Scope:**
  - `src/content.config.ts` (filename/loader API per installed Astro docs, verified in T001).
  - `blog`: `title`, `description`, `pubDate` (date), `updatedDate?`, `author`, `tags` (string[]), `draft` (boolean, default false), `coverImage?` (Astro `image()` helper preferred).
  - `portfolio`: `title`, `description`, `service` (enum matching the three service ids in `data/services.ts`), `publishedDate?`, `tags`, `draft`, `projectType` (`concept` | `client`), `coverImage?`.
  - Create `src/content/blog/` and `src/content/portfolio/` directories.
  - Markdown only for now; MDX is optional (see F004).
- **Dependencies:** T013
- **Acceptance Criteria:**
  - Invalid frontmatter fails `astro check`/`build` with a clear schema error.
  - Empty collections do not break the build.
  - Standard checks pass.
- **Verification:** Standard checks; temporarily add an invalid test entry to confirm validation fails, then remove it.

### T024 — Add content query helpers
- **Priority:** MVP
- **PLAN refs:** §8 (`lib/utils.ts`), §9.2, §12
- **Objective:** Centralize draft filtering, sorting, and date formatting.
- **Scope:** `src/lib/utils.ts` (only functions with ≥2 callers): get published entries (exclude `draft: true` in production builds), sort by date, format dates in `id-ID` locale.
- **Dependencies:** T023
- **Acceptance Criteria:** Typed helpers; drafts never appear in `pnpm build` output; standard checks pass.
- **Verification:** Standard checks; build with a temporary draft entry and confirm it is not in `dist/`.

### T025 — Write three illustrative portfolio samples
- **Priority:** MVP
- **PLAN refs:** §3.4, §5.5, §9.2, §9.3, §16
- **Objective:** Provide at least three high-quality concept samples, one per service group.
- **Scope:** `src/content/portfolio/*.md`:
  1. Software Documentation sample (e.g. user guide for a fictional app).
  2. API Documentation sample (e.g. reference for a fictional API: auth, endpoints, request/response, errors).
  3. SOP & Process Documentation sample (e.g. SOP with workflow and roles for a fictional operation).
  - All `projectType: concept`; fictional organizations clearly fictional; Bahasa Indonesia with appropriate technical English.
  - **D6**: no `client` entries without owner-provided permission and verified info.
- **Dependencies:** T023
- **Acceptance Criteria:**
  - Three entries pass schema validation.
  - Each entry is substantive (demonstrates structure, headings, examples), not thin placeholder text.
  - Owner review requested before launch (**Needs Confirmation: D6**).
- **Verification:** Standard checks; manual content review against §3.4 and §9.3.

---

## Phase 4 — Core Inner Pages (P1)

### T026 — Build Services page
- **Priority:** MVP
- **PLAN refs:** §3, §4 (`/services/`)
- **Objective:** Detailed overview of the three service groups.
- **Scope:** `src/pages/services.astro` using `data/services.ts`; one section per service with stable anchor ids used by homepage/footer links; purpose and deliverables; CTA to `/contact/`. No prices (**D4**). Unique title/description.
- **Dependencies:** T022
- **Acceptance Criteria:** All homepage/footer service links land on the correct anchor; content not duplicated wholesale from the homepage (§4); single `h1`; standard checks pass.
- **Verification:** Standard checks; click every service link from homepage and footer; responsive check.

### T027 — Build Portfolio index page
- **Priority:** MVP
- **PLAN refs:** §4 (`/portfolio/`), §9.2
- **Objective:** List published portfolio entries.
- **Scope:** `src/pages/portfolio/index.astro` — list cards with title, description, service, `projectType` label ("Concept Project" for `concept`), link to detail. Empty-state message if no entries. Enable the Showcase → Portfolio link (T017).
- **Dependencies:** T024, T025, T011
- **Acceptance Criteria:** Concept label visible in text on every concept entry; drafts excluded; unique metadata; standard checks pass.
- **Verification:** Standard checks; dev server review; build output contains only published entries.

### T028 — Build Portfolio detail page
- **Priority:** MVP
- **PLAN refs:** §4 (`/portfolio/[slug]/`), §8 (`[...slug].astro`), §9.2
- **Objective:** Static detail page per portfolio entry.
- **Scope:** `src/pages/portfolio/[...slug].astro` with `getStaticPaths`; renders Markdown content in a readable measure; prominent **Concept Project / Illustrative Sample** notice for `concept`; service and tags metadata; back link to index; CTA to `/contact/`. Title/description from frontmatter.
- **Dependencies:** T027
- **Acceptance Criteria:** One route per published entry; long-form typography readable (code blocks, tables, lists styled and not overflowing on mobile); standard checks pass.
- **Verification:** Standard checks; visit each sample at 360px and 1440px; check `dist/portfolio/*/index.html` exist.

### T029 — Build Contact page
- **Priority:** MVP
- **PLAN refs:** §4 (`/contact/`), §7.6, §17
- **Objective:** Primary conversion destination for all CTAs.
- **Scope:** `src/pages/contact.astro`:
  - Short intro inviting visitors to describe documentation needs.
  - Render only confirmed channels from `site.ts` (WhatsApp link `https://wa.me/<number>` and/or `mailto:`) — **D2/D5**.
  - If no channel is confirmed yet, the page must not show fake details; add a visible dev-only notice or block launch via T047.
  - Form embedding is handled in T030 (conditional).
- **Dependencies:** T010, T007
- **Acceptance Criteria:** All site CTAs resolve to this page (or to the confirmed channel); no invented contact data; unique metadata; standard checks pass.
- **Verification:** Standard checks; click every CTA on every built page; `grep` built HTML for placeholder strings.

### T030 — Implement contact form (Conditional)
- **Priority:** Conditional — only if **D5** selects a form
- **PLAN refs:** §7.5, §7.6, §11, §13
- **Objective:** Simple, accessible contact form with a managed endpoint.
- **Scope:**
  - Plain HTML form in `contact.astro` (or a small `ContactForm.astro`); provider per **D5** (e.g. Netlify Forms: `data-netlify="true"`, hidden `form-name`, honeypot field).
  - Visible labels, native validation (`required`, `type="email"`), clear error/success feedback (success page or message), spam protection appropriate to the provider.
  - Privacy notice linking to `/privacy/` (requires T036).
  - No form library, no custom backend, no server adapter.
- **Dependencies:** T029, T036; decision **D5**
- **Acceptance Criteria:** Form is keyboard operable, labelled, and validated; submission works on the deployed provider; feedback not color-only; standard checks pass.
- **Verification:** Standard checks; local validation tests; test submission on a Netlify deploy preview (forms do not submit in local dev for Netlify Forms).

### T031 — Build 404 page
- **Priority:** MVP
- **PLAN refs:** §4 (`/404`), §10
- **Objective:** Helpful not-found page.
- **Scope:** `src/pages/404.astro` using `BaseLayout` with `noindex`; brief message in Bahasa Indonesia; links to home, services, portfolio, contact.
- **Dependencies:** T010
- **Acceptance Criteria:** `dist/404.html` generated; page has navigation and helpful links; standard checks pass.
- **Verification:** Standard checks; `pnpm preview` and visit a non-existent URL.

---

## Phase 5 — Secondary Pages (P2)

### T032 — Build About page
- **Priority:** MVP (P2)
- **PLAN refs:** §2, §4 (`/about/`)
- **Objective:** Introduce the studio, approach, and values.
- **Scope:** `src/pages/about.astro` — positioning (§2.3), brand attributes/values (§2.4), approach (may reference process without duplicating it). No invented history, team size, years of experience, credentials, or certifications (**D11**). Present as an independent studio, not a large agency (§2.4).
- **Dependencies:** T022
- **Acceptance Criteria:** All claims traceable to `PLAN.md` or owner-confirmed info; owner-specific content marked `NEEDS CONFIRMATION: D11`; standard checks pass.
- **Verification:** Standard checks; content-integrity review; responsive check.

### T033 — Create ArticleLayout and Blog index
- **Priority:** MVP (P2) — launch inclusion pending **D7**
- **PLAN refs:** §4 (`/blog/`), §8 (`ArticleLayout.astro`), §9.1
- **Objective:** Long-form layout and article listing.
- **Scope:**
  - `src/layouts/ArticleLayout.astro` (wraps `BaseLayout`; title, dates, author, tags, readable prose styles; `og:type=article`).
  - `src/pages/blog/index.astro` listing published posts sorted by `pubDate` desc; empty state if none.
  - Prose styles may be shared with portfolio detail; avoid adding a typography plugin unless justified.
- **Dependencies:** T024, T028
- **Acceptance Criteria:** Drafts excluded; dates formatted in `id-ID`; empty collection renders gracefully; standard checks pass.
- **Verification:** Standard checks; dev server with zero and with one test post.

### T034 — Build Blog article page
- **Priority:** MVP (P2) — launch inclusion pending **D7**
- **PLAN refs:** §4 (`/blog/[slug]/`), §9.1
- **Objective:** Static page per article.
- **Scope:** `src/pages/blog/[...slug].astro` using `ArticleLayout` and `getStaticPaths`; title/description from frontmatter; optional cover image via Astro image optimization with alt text.
- **Dependencies:** T033
- **Acceptance Criteria:** Valid routes for each published post; cover images have dimensions and alt text; standard checks pass.
- **Verification:** Standard checks; visit test article at 360px/1440px.

### T035 — Blog launch content (Conditional)
- **Priority:** Conditional — only if **D7** includes the blog at launch
- **PLAN refs:** §9.1, §9.3
- **Objective:** Publish genuinely useful initial articles, or hide the blog.
- **Scope:**
  - If included: owner-approved articles in `src/content/blog/` (no thin content).
  - If not included: set the navigation flag to hide "Blog", and ensure blog routes are not linked or indexed (or not built).
- **Dependencies:** T034; decision **D7**
- **Acceptance Criteria:** Either ≥1 owner-approved article published, or no public links to an empty blog; standard checks pass.
- **Verification:** Standard checks; crawl built HTML for `/blog` links.

### T036 — Build Privacy page (Conditional)
- **Priority:** Conditional — required if a contact form (T030) or analytics (F001) is added; otherwise optional
- **PLAN refs:** §4 (`/privacy/`), §7.6, §13
- **Objective:** Accurate privacy information for data actually collected.
- **Scope:** `src/pages/privacy.astro` describing only real data flows (form provider, hosting logs, analytics if any). No legal/compliance claims the owner has not confirmed. Mark owner/legal review as **Needs Confirmation**.
- **Dependencies:** T010; decisions **D5**, **D9**
- **Acceptance Criteria:** Content matches implemented services; linked from footer and form (if any); standard checks pass.
- **Verification:** Standard checks; cross-check against actual third-party services in the codebase.

---

## Phase 6 — SEO & Discoverability

### T037 — Configure canonical site URL
- **Priority:** MVP
- **PLAN refs:** §10, §14, §17
- **Objective:** Set `site` in `astro.config.mjs` once **D1** is confirmed, sourcing the same value as `site.ts`.
- **Scope:** `astro.config.mjs` `site` option (and a `trailingSlash` policy consistent with `PLAN.md` route style `/services/` — **D15**). Keep one source of truth for the URL.
- **Dependencies:** T008; decision **D1** (may use a Netlify subdomain temporarily if the owner agrees)
- **Acceptance Criteria:** Canonical and `og:url` tags are absolute and correct on every page; no `undefined` in URLs; standard checks pass.
- **Verification:** Standard checks; `grep -r 'rel="canonical"' dist/` and inspect values.

### T038 — Generate sitemap
- **Priority:** MVP
- **PLAN refs:** §10
- **Objective:** Produce `sitemap.xml` for public pages.
- **Scope:** Add `@astrojs/sitemap` via `pnpm astro add sitemap`; exclude `404` and any noindex/hidden routes (e.g. blog if hidden per **D7**, privacy if not published).
- **Dependencies:** T037
- **Acceptance Criteria:** `dist/sitemap-index.xml` (or equivalent) lists only intended public URLs with the correct domain; standard checks pass.
- **Verification:** Standard checks; open generated sitemap files in `dist/`.

### T039 — Configure robots.txt
- **Priority:** MVP
- **PLAN refs:** §10
- **Objective:** Allow crawling and point to the sitemap.
- **Scope:** `public/robots.txt` or a `src/pages/robots.txt.ts` endpoint using `site` (preferred so the sitemap URL follows config).
- **Dependencies:** T038
- **Acceptance Criteria:** `dist/robots.txt` exists, allows crawling, references the correct absolute sitemap URL.
- **Verification:** `pnpm build`; inspect `dist/robots.txt`.

### T040 — Favicon and default Open Graph image
- **Priority:** MVP
- **PLAN refs:** §8 (`public/og/`), §10, §17
- **Objective:** Replace Astro default favicons and provide a default OG image.
- **Scope:** Simple text-based RakitKata favicon (SVG + ICO/PNG fallback) and a default 1200×630 OG image in `public/og/` using brand colors and wordmark/tagline. Both marked as placeholders pending **D8**. Wire OG image default into `BaseLayout`.
- **Dependencies:** T008
- **Acceptance Criteria:** No Astro default branding remains; OG image referenced with absolute URL (after T037); standard checks pass.
- **Verification:** Standard checks; view favicon in browser tab; validate OG tags with a social preview debugger after deployment.

### T041 — SEO metadata audit
- **Priority:** MVP
- **PLAN refs:** §10, §11
- **Objective:** Verify every public page meets §10.
- **Scope:** Review all built pages for unique title, unique description, canonical, OG tags, single `h1`, logical heading order, image alt text, crawlable internal links (no JS-only navigation). Fix issues within page metadata only.
- **Dependencies:** T026–T034 (whichever are in scope for launch), T037, T040
- **Acceptance Criteria:** No duplicate titles/descriptions across `dist/**/*.html`; all items above present; findings and fixes recorded.
- **Verification:** `pnpm build`; script or grep over `dist/` for `<title>` and `meta name="description"` duplicates; manual spot checks.

### T042 — Structured data (Optional)
- **Priority:** Optional
- **PLAN refs:** §10
- **Objective:** Add minimal JSON-LD only where information is accurate and eligible (e.g. `WebSite`, basic `Organization` name/URL; `Article` for blog posts).
- **Scope:** JSON-LD in `BaseLayout`/`ArticleLayout`. No ratings, reviews, address, founding date, or statistics unless owner-confirmed.
- **Dependencies:** T037, T041
- **Acceptance Criteria:** Valid JSON-LD with no fabricated fields.
- **Verification:** Google Rich Results Test / Schema.org validator on deployed URLs.

---

## Phase 7 — Quality Assurance

### T043 — Responsive design QA
- **Priority:** MVP
- **PLAN refs:** §11 (Responsive behavior), §6.4
- **Objective:** Verify all launch pages at required widths.
- **Scope:** Test every launch page at 360, 430, 768, 1024, 1440px. Fix layout defects found (overflow, cramped touch targets, unreadable previews, non-collapsing columns, type scaling).
- **Dependencies:** T022, T026–T031 (+ T032–T036 if in launch scope)
- **Acceptance Criteria:** No horizontal page overflow at any width; navigation adapts; documentation previews readable on mobile; multi-column sections collapse cleanly; findings and fixes recorded per page.
- **Verification:** DevTools device emulation at the five widths; `document.documentElement.scrollWidth <= window.innerWidth` check in console on each page.

### T044 — Accessibility audit
- **Priority:** MVP
- **PLAN refs:** §6.2, §6.5, §11
- **Objective:** No known critical accessibility issues at launch (§16).
- **Scope:** Keyboard-only walkthrough of all pages; focus visibility; landmarks; heading order; accessible names for icon controls; color contrast; status not color-only; form labels (if T030); reduced motion; automated audit (Lighthouse/axe). Fix issues found.
- **Dependencies:** T043
- **Acceptance Criteria:** Zero critical/serious automated findings; manual checklist completed with results recorded. Numeric score targets: **Needs Confirmation (D13)** — report actual scores only.
- **Verification:** Lighthouse Accessibility (or axe DevTools) on each page template; keyboard test; OS reduced-motion test.

### T045 — Performance audit
- **Priority:** MVP
- **PLAN refs:** §6.3, §12
- **Objective:** Confirm the static-first, low-JS build and fix clear inefficiencies.
- **Scope:** Check client JS shipped (should be none or minimal), image optimization (Astro `<Image>`, dimensions, modern formats, lazy-loading below the fold), font requests limited to chosen weights, no unnecessary third-party scripts. Run Lighthouse on homepage and one detail page using `pnpm preview`.
- **Dependencies:** T043
- **Acceptance Criteria:** No unexpected client bundles in `dist/_astro/`; images have dimensions; results recorded (no invented targets — **D13**).
- **Verification:** `pnpm build`; inspect `dist/_astro/` for JS files; Lighthouse Performance on `pnpm preview`.

### T046 — Link and content integrity review
- **Priority:** MVP
- **PLAN refs:** §3.4, §13, §16, §17
- **Objective:** Ensure all links work and no fabricated or placeholder content ships.
- **Scope:**
  - Check all internal links and anchors in `dist/`.
  - Search for placeholders (`NEEDS CONFIRMATION`, `TODO`, `lorem`, `example.com`) in built output and resolve or escalate to the owner.
  - Confirm: concept samples labelled; no fake clients/testimonials/metrics/contact details; no secrets in source.
- **Dependencies:** T041, T044, T045
- **Acceptance Criteria:** Zero broken internal links; zero unresolved placeholders in `dist/` (or an owner-approved exception list); content-integrity checklist signed off.
- **Verification:** `pnpm build`; `grep -rniE "needs confirmation|todo|lorem|example\.com" dist/`; a link checker run against `pnpm preview` (tool choice left to implementer; do not add it as a project dependency unless justified).

---

## Phase 8 — Deployment & Launch

### T047 — Owner decision checkpoint before deployment
- **Priority:** MVP
- **PLAN refs:** §16, §17
- **Objective:** Collect required confirmations before public deployment.
- **Scope:** Present open items from the [Open Decisions Register](#open-decisions-register-needs-confirmation) to the owner; update `site.ts`/content only with confirmed values. Launch blockers: **D1** (domain), **D2/D5** (at least one working contact channel), **D6** (sample approval), **D7** (blog in/out).
- **Dependencies:** T046
- **Acceptance Criteria:** Each launch blocker is confirmed or explicitly deferred by the owner in writing; no invented values entered.
- **Verification:** Review `grep -rn "NEEDS CONFIRMATION" src/` output with the owner.

### T048 — Connect GitHub repository
- **Priority:** MVP
- **PLAN refs:** §7.1, §14
- **Objective:** Host source on GitHub for Netlify integration.
- **Scope:** Add remote for the owner-specified repository (**D14**); push `main`. Verify `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.env*`.
- **Dependencies:** T047
- **Acceptance Criteria:** Repository on GitHub matches local `main`; no secrets or build artifacts committed.
- **Verification:** `git remote -v`; `git status`; review repository file list on GitHub.

### T049 — Configure Netlify static deployment
- **Priority:** MVP
- **PLAN refs:** §14
- **Objective:** Deploy the static build on Netlify without a server adapter.
- **Scope:** Netlify site linked to the GitHub repo; build command `pnpm build`; publish directory `dist`; Node version compatible with `package.json` `engines` (set via Netlify environment or an optional `netlify.toml` — prefer `netlify.toml` for reproducibility if the owner agrees). Do not add `@astrojs/netlify` adapter.
- **Dependencies:** T048
- **Acceptance Criteria:** Netlify build succeeds; site reachable at the Netlify subdomain over HTTPS; 404 page served for unknown routes.
- **Verification:** Netlify deploy log; visit deployed URL; request a nonexistent path.

### T050 — Custom domain and post-deploy verification
- **Priority:** MVP
- **PLAN refs:** §14, §16
- **Objective:** Serve the site on the confirmed domain and verify production behavior.
- **Scope:** Configure custom domain (**D1**) and HTTPS in Netlify; decide www/apex redirect (**D15**); verify canonical URLs, sitemap, robots, 404, redirects, OG previews, and contact path on production.
- **Dependencies:** T049; decision **D1**
- **Acceptance Criteria:** HTTPS active with valid certificate; non-canonical host redirects to canonical; canonical/sitemap/robots use the production domain; contact CTA works end-to-end (form submission received, if T030).
- **Verification:** Browser checks on production; `curl -I` on http/https and www/apex variants; fetch `/sitemap-index.xml` and `/robots.txt`; submit test form if applicable.

### T051 — Launch readiness review
- **Priority:** MVP
- **PLAN refs:** §16
- **Objective:** Confirm the "Definition of a Successful Initial Website".
- **Scope:** Walk through each §16 criterion against production and record pass/fail with evidence.
- **Dependencies:** T050
- **Acceptance Criteria:** Every §16 item passes or has an owner-approved exception.
- **Verification:** Checklist with links/screenshots; final `pnpm astro check` and `pnpm build` results on `main`.

---

## Phase 9 — Optional / Future Enhancements

Not required for launch. Each requires an explicit owner decision before work begins.

| ID | Enhancement | Trigger / Decision | Notes |
|---|---|---|---|
| **F001** | Privacy-respecting analytics | **D9** | Minimize data; update privacy page (T036); no tracking by default (§13). |
| **F002** | Service pricing display | **D4** | Add to Services page only with owner-provided figures. |
| **F003** | Social media links | **D3** | Populate `site.ts`; footer renders automatically. |
| **F004** | MDX support | A content entry genuinely needs components | `pnpm astro add mdx`; keep Markdown as default. |
| **F005** | Real client portfolio entries | **D6** + written client permission | `projectType: client`; verified information only. |
| **F006** | Final logo/wordmark integration | **D8** | Replace text wordmark, favicon, OG image (T040). |
| **F007** | Additional blog articles | Ongoing | Follow §9.3; no thin content. |
| **F008** | Interactive component needing a framework | Concrete requirement only | Re-evaluate React policy (§7.3) before adding any integration. |

---

## Progress Checklist

**Phase 0 — Baseline**
- [x] T001 Inspect repository and verify environment
- [x] T002 Add Astro type-checking command
- [x] T003 Update README for RakitKata

**Phase 1 — Design System Foundation**
- [x] T004 Install and configure Tailwind CSS v4
- [x] T005 Define design tokens
- [x] T006 Manrope typography and type scale
- [x] T007 Central site configuration
- [x] T008 BaseLayout with SEO head
- [x] T009 Navbar with responsive navigation
- [ ] T010 Footer
- [ ] T011 Core UI primitives
- [ ] T012 Lucide icons (on first need)

**Phase 2 — Homepage (P0)**
- [ ] T013 Homepage content data files
- [ ] T014 Hero
- [ ] T015 Problem & Solution
- [ ] T016 Services Overview + ServiceCard
- [ ] T017 Documentation Showcase
- [ ] T018 Working Process
- [ ] T019 Ideal Clients
- [ ] T020 FAQ
- [ ] T021 Final CTA
- [ ] T022 Assemble homepage and metadata

**Phase 3 — Content Collections**
- [ ] T023 Blog and portfolio collections
- [ ] T024 Content query helpers
- [ ] T025 Three illustrative portfolio samples

**Phase 4 — Core Inner Pages (P1)**
- [ ] T026 Services page
- [ ] T027 Portfolio index
- [ ] T028 Portfolio detail
- [ ] T029 Contact page
- [ ] T030 Contact form *(Conditional: D5)*
- [ ] T031 404 page

**Phase 5 — Secondary Pages (P2)**
- [ ] T032 About page
- [ ] T033 ArticleLayout and Blog index
- [ ] T034 Blog article page
- [ ] T035 Blog launch content *(Conditional: D7)*
- [ ] T036 Privacy page *(Conditional: D5/D9)*

**Phase 6 — SEO**
- [ ] T037 Canonical site URL
- [ ] T038 Sitemap
- [ ] T039 robots.txt
- [ ] T040 Favicon and default OG image
- [ ] T041 SEO metadata audit
- [ ] T042 Structured data *(Optional)*

**Phase 7 — QA**
- [ ] T043 Responsive QA
- [ ] T044 Accessibility audit
- [ ] T045 Performance audit
- [ ] T046 Link and content integrity review

**Phase 8 — Deployment & Launch**
- [ ] T047 Owner decision checkpoint
- [ ] T048 Connect GitHub repository
- [ ] T049 Netlify static deployment
- [ ] T050 Custom domain and post-deploy verification
- [ ] T051 Launch readiness review
