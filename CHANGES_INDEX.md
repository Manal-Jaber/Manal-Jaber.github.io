# Repository change index

A map of every change made to this repo, grouped by era and branch. Use it to find **which commit / PR introduced what** and **which branches still hold unmerged work**.

_Last updated: 1 Dec 2026, from `origin/main` at `d2e198d`._

---

## 1. Quick status: branches compared to `main`

| Branch | Last commit | Commits not in `main` | Status |
|---|---|---|---|
| `main` | 2025-01-16 `d2e198d` | – | Live site (Next 15, deployed to GitHub Pages) |
| `new-design` | 2025-01-16 `bfdda52` | **0** | Fully merged (PRs #18, #20, #21, #22, #25) |
| `modern-design` | 2024-11-01 `aa7d1aa` | **0** | Fully merged as history of `new-design`, then **replaced** by `ed7e3dd` (its R3F code is no longer in `main`) |
| `portfolio-improvements` | 2026-11-17 `e8dfd08` | **1** | **Not merged**: adds `IMPROVEMENT_PLAN.md` (see §3) |
| `version-1` | 2024-08-21 `84df1e7` | 0 | Snapshot of the v1 site (Next 13 + SCSS) |
| `content` | 2024-08-21 `b606316` | 0 | Merged (PR #17) |
| `page/landing`, `page/projects` | 2023–2024 | 0 | Merged |
| `component/Navbar`, `component/Title-Tag`, `component/ImageTextContainer` | 2023 | 0 | Merged |
| `global/setup`, `gh-pages` | 2022–2023 | 0 | Merged |
| `Manal-Jaber-patch-1..4` | 2024–2025 | 0 | Merged (README + workflow edits) |

> Only `portfolio-improvements` has a diff against `main`. Every other branch is already contained in `main` and can be deleted safely.

---

## 2. Graph

### Eras at a glance

```mermaid
flowchart LR
    A["v0 · Setup<br/>Nov 2022<br/>Next 13 + TS + SCSS"] --> B["v1 · Components & pages<br/>Jan 2023 – Aug 2024<br/>PRs #1–#17"]
    B --> T(["tag: version-1<br/>84df1e7"])
    T --> C["modern-design<br/>Oct – Nov 2024<br/>Next 14 + React Three Fiber"]
    C --> D["new-design<br/>Dec 2024 – Jan 2025<br/>Next 15 + React 19 + Tailwind"]
    D --> M(["main today<br/>d2e198d"])
    M -.-> P["portfolio-improvements<br/>Nov 2026<br/>plan only · NOT merged"]
```

### Commit graph (simplified, newest on top)

```
* e8dfd08 2026-11-17  (portfolio-improvements)  Add portfolio improvement plan      <- NOT IN MAIN
|
* d2e198d 2025-01-16  (main)  Merge PR #25 new-design
|\
| * bfdda52           (new-design)  Fixed build errors
* | 39178d0           Merge PR #24  Delete .github/workflows/deploy.yml
* | aecec78           Merge PR #23  Create next-deploy.yml
* | 15e91da           Merge PR #22  Revert "Nextconfig for github actions"
* | 7e2bb24           Merge PR #21  Nextconfig for github actions
* | c446a64           Merge PR #20  Fixed content
* | c1d0fda           Merge PR #19  Create deploy.yml
* | 9144582           Merge PR #18  new-design
|\|
| * 15f1e88 2025-01-16  new-design ready
| * 788f63e 2024-12-09  Updated data
| * ed7e3dd 2024-12-09  Replaced the setup with a simple next app   <- drops R3F/TS
| * aa7d1aa 2024-11-01  (modern-design) Updated info
| * 60361a2 2024-11-01  Fixed header position on scroll
| * f5710c1 2024-10-23  Added design of homepage
| * cc5e9ec 2024-10-18  Started Intro
| * e2b8d16 2024-10-17  Added header and start of intro
| * 6da1003 2024-10-17  New Next R3F project                        <- replaces v1
|/
* 84df1e7 2024-08-21  (version-1)  Merge PR #17 content
* 7135e77 2024-08-11  Merge PR #16  Update README.md
* 19dfc08 2024-03-23  Merge PR #15  Fixed ts error
* 990e62d 2024-03-23  Merge PR #14  Fixed projects page
* 1c53306 2023-12-02  Merge PR #13  Added projects page
* 5a95b4b 2023-11-03  Merge PR #12  ImageTextContainer component
* cbbc65e 2023-10-30  Merge PR #11  Fixed font (Title tag)
* 506f766 2023-10-30  Merge PR #10  Added title tag
* 97ff9da 2023-10-26  Merge PR #9   Navbar styling + functionality
* b3b7391 2023-10-12  Merge PR #8   Dynamic intro/social, navbar on all pages
* 77ea5e7 2023-10-10  Merge PR #7   Fixed import of Landing
* 84c9b05 2023-10-10  Merge PR #6   Create nextjs.yml (Pages deploy)
* f970d98 2023-10-10  Merge PR #5   Made new header
* 2f078ed 2023-10-06  Merge PR #4   Added images
* 8805a69 2023-01-15  Merge PR #3   Navbar + Details page
* 43285e3 2022-11-23  Merge PR #2   Routing + absolute paths
* 446676c 2022-11-23  Merge PR #1   Landing page
* 23b6970 2022-11-23  general
* 004704e 2022-11-23  First Commit
```

---

## 3. Change index by era

### v0 · Initial setup (Nov 2022)

| Commit / PR | Branch | Change |
|---|---|---|
| `004704e`, `23b6970` | main | Project created (Next 13, React 18, TypeScript, SCSS modules) |
| `e823c17` · PR #1 | `page/landing` | Landing page |
| `5591af4`, `016a79c` · PR #2 | `global/setup` | Routing and absolute import paths |

### v1 · Components and pages (Jan 2023 – Aug 2024)

| Commit / PR | Branch | Change |
|---|---|---|
| `3b14fac` · PR #3 | `component/Navbar` | Details page (`pages/details-page.tsx`) |
| `2f6f3d8` · PR #3 | `component/Navbar` | Navbar |
| `650e9ca` · PR #4 | `global/setup` | Image assets |
| `c5ab2a1`, `374417a` · PR #5 | `component/Navbar` | Pointer fix, new header |
| `c7636ba` · PR #6 | `gh-pages` | First deploy workflow `.github/workflows/nextjs.yml` |
| `6cd9f75` · PR #7 | `page/landing` | Fixed Landing import |
| `395f31a`, `1f40be5`, `6d2e1da` · PR #8 | `component/Navbar` | Navbar on all pages; Social and Intro driven by data; `utilities/DynamicImage.tsx` |
| `93535bb` · PR #9 | `component/Navbar` | Navbar styling and behaviour fixes |
| `81a2f90`, `5f274ff` · PRs #10–#11 | `component/Title-Tag` | `TitleTag` component + font fix |
| `2ee9a0c` · PR #12 | `component/ImageTextContainer` | `ImageTextContainer` component |
| `e086f0d` · PR #13 | `page/projects` | Projects page + `ProjectDisplayComponent` |
| `55e5c4b`, `1d93c81` · PRs #14–#15 | `page/projects` | Projects page fixes, TS error fix |
| `c09b36e` · PR #16 | `Manal-Jaber-patch-1` | README update |
| `3a77ae7` · PR #17 | `content` | New profile picture and home-page description (`assets/data/HomePage.json`) |

**v1 stack:** Next 13.0.4, React 18, TypeScript 4.9, Sass, Font Awesome, clsx. Pages router (`pages/`), content in `assets/data/*.json`.

### modern-design (Oct – Nov 2024)

| Commit | Change |
|---|---|
| `6da1003` | Replaced the v1 project with a Next 14 + React Three Fiber starter (app router, `src/components/canvas`, shaders, `usePostprocess`, PWA, Prettier). Removed all v1 `components/`, `styles/`, `utilities/` |
| `e2b8d16` | `Header.tsx` and start of `Intro.tsx`, laptop image |
| `cc5e9ec` | Intro work, Layout simplified |
| `f5710c1` | Homepage design: `AboutMe.tsx`, global styles, Tailwind theme |
| `60361a2` | Header becomes fixed on scroll |
| `aa7d1aa` | Copy updates in Intro / AboutMe |

**Diff vs `main`:** none to merge (0 commits ahead). Its files differ from `main` because `ed7e3dd` deleted the R3F setup afterwards.

### new-design (Dec 2024 – Jan 2025) → current `main`

| Commit / PR | Change |
|---|---|
| `ed7e3dd` | Replaced the R3F setup with a plain Next app (JS, Tailwind). Removed TS, three.js, shaders, yarn.lock |
| `788f63e` | Added `/work`, `/articles`, `/interests` routes; rewrote `Header.jsx` and `AboutMe.jsx`; removed Geist fonts |
| `15f1e88` · PR #18 | "new-design ready": `Project.jsx`, `CustomImage`, Work page with projects, Header/Intro/AboutMe redesign, data JSON in `public/data/` |
| `36250fe` · PR #19 | Added `.github/workflows/deploy.yml` |
| `e52a5b5` · PR #20 | Content fix |
| `3933b67` · PR #21 / `45bd922` · PR #22 | `next.config.mjs` change for GitHub Actions, then reverted |
| `50c1133` · PR #23 | Added `.github/workflows/next-deploy.yml` (the deploy in use today) |
| `897fbb4` · PR #24 | Deleted `deploy.yml` |
| `bfdda52` · PR #25 | Fixed build error in `Intro.jsx` |

**Current `main` stack:** Next 15.0.4, React 19, plain JS, Tailwind 3. App router under `src/app/` with routes `/`, `/work`, `/articles`, `/interests`. Components: `Header`, `Intro`, `AboutMe`, `Project`, `CustomImage`. Content in `public/data/{Header,Home,HomePage,Work}.json`. Deployed by `next-deploy.yml`.

### portfolio-improvements (Nov 2026) · **not merged**

| Commit | Change |
|---|---|
| `e8dfd08` | Adds `IMPROVEMENT_PLAN.md` (113 lines), the only diff against `main` |
| `11e3515`, `ad006dd` (on `main`) | Added this index and four agent skills in `.claude/skills/` (three.js scene setup, materials and lighting, glTF loading, shader programming) |
| `2f57986`, `1363348` | Plan revision 2: plain three.js galaxy hero, one-page home, typed content, branch cleanup list |
| `34dc6e9` | Tooling: Next 15.0.4 → 15.5.29, React 19.3, explicit static export in `next.config.mjs`, TypeScript with `allowJs` (replaces `jsconfig.json`), Prettier + Tailwind plugin, `.editorconfig`, PR checks in `ci.yml`, simplified `next-deploy.yml`, project README |
| `765982d` | Foundations: content moved from `public/data/*.json` to typed modules in `src/content/`; all pages are Server Components (no client `fetch`, no loading states); CSS sticky header with mobile menu (`Nav.tsx`); font via `next/font/local`; 11 PNG skill icons replaced by inline SVG (`Icon.tsx`); about 2.5 MB of unused assets removed; components converted to TSX |
| `b9b70da` | Design refresh: colour tokens as CSS variables with a readable `accent` purple; one-page home (Hero, About, Featured work, Contact) with anchor nav; `/articles` and `/interests` removed; responsive layouts; new project cards (cover, tags, Live/Code links); contact section, footer and social links; skip link; CSS scroll fade-in; Preahvihear limited to headings |
| `52c1339` | Galaxy hero: `three@0.187.0` added; `src/components/galaxy/` draws a shader-driven spiral galaxy behind the hero avatar, lazy-loaded, paused off screen, still frame under reduced motion |
| `d6c228d` | Copy fixes; per-page metadata, canonical URLs, `sitemap.xml`, `robots.txt`, web manifest, JSON-LD `Person`; new OG image and square icons; styled 404 page; screenshots converted to WebP and font to WOFF2; scroll fade-in reworked so text is never half-transparent |
| `fd335ef`, `fe31a98` | Next 16 upgrade; CI fixes (tsconfig formatting, `next-env.d.ts` untracked, Node 24 action versions) |
| Enhancement commit | Content from the CVs (experience, research, teaching, writing, Fosoul) and the "Observatory" redesign; see `ENHANCEMENT_PLAN.md` |

What the plan contains:
- Comparison of `modern-design` and `main` (stack, pages, content, 3D, deploy, metadata).
- Problems found on `main`: client-only rendering (empty static HTML), empty `next.config.mjs`, ~520 KB unused assets, non-responsive layout, header jump on scroll, no mobile menu, purple `#7127BA` text failing contrast (2.5:1), heading/landmark issues, unused social links, placeholder pages, copy typos, stale branches, no PR CI.
- Goals and a phased plan to rebuild `modern-design` on top of `main`.

---

## 4. Where to look for…

| Topic | Commit(s) |
|---|---|
| Deploy / GitHub Actions | `c7636ba` (first), `36250fe`, `50c1133` (current), `897fbb4`, `3933b67`/`45bd922` |
| Header / navbar | `2f6f3d8`, `374417a`, `395f31a`, `93535bb`, `e2b8d16`, `60361a2`, `788f63e`, `15f1e88` |
| Intro / About | `6d2e1da`, `cc5e9ec`, `f5710c1`, `aa7d1aa`, `15f1e88`, `bfdda52` |
| Projects / Work page | `e086f0d`, `55e5c4b`, `1d93c81`, `788f63e`, `15f1e88` |
| Stack rewrites | `6da1003` (→ R3F), `ed7e3dd` (→ plain Next + Tailwind) |
| Content / copy | `3a77ae7`, `aa7d1aa`, `788f63e`, `e52a5b5` |

## 5. Keeping this file current

Regenerate the raw data with:

```bash
git fetch --all && git log --oneline --graph --all --date=short --format='%h %ad %d %s'
```

```bash
for b in $(git branch -r | grep -v HEAD | sed 's|origin/||'); do echo "$b $(git rev-list --count origin/main..origin/$b) ahead"; done
```
