# Portfolio improvement plan

Revision 2, 1 Dec 2026. Based on `main` at `ad006dd`, the history in [`CHANGES_INDEX.md`](CHANGES_INDEX.md), and the agent skills in [`.claude/skills/`](.claude/skills/README.md).

## What changed in this revision

| Area           | Revision 1                            | Revision 2                                                    | Why                                                                                                  |
| -------------- | ------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Working branch | Reset `modern-design` from `main`     | Work on `portfolio-improvements`; leave `modern-design` alone | The index shows `modern-design` has 0 commits that `main` lacks, so there is nothing to rebuild from |
| 3D stack       | React Three Fiber + drei + tunnel-rat | **Plain three.js in one client component**                    | One starfield needs none of the R3F machinery, and the new skills cover plain three.js exactly       |
| Site structure | Four routes, two of them placeholders | **One-page home with anchor sections**, plus `/work`          | Removes the "in progress" pages and the empty nav targets                                            |
| Content        | JSON files with TS types              | **Typed TS modules** in `src/content/`                        | Typos in a key or a missing field fail the build instead of failing at runtime                       |
| Header         | Hide/show on scroll with a JS hook    | **CSS-only sticky header**                                    | No scroll listener, no jump, no client JS                                                            |
| Skill icons    | 11 PNG files                          | **Inline SVG icons**                                          | Sharp at any size, recolourable, no image requests                                                   |
| Branch cleanup | "Delete once confirmed"               | **Confirmed safe**: tag two, delete 14                        | The index verified every other branch is contained in `main`                                         |
| Rewrites       | Convert everything at once            | **Incremental PRs, no third rewrite**                         | The index shows two full rewrites that each threw away finished work                                 |

## 1. Where things stand

### History, from the change index

The site has been rebuilt from scratch twice:

1. **v1** (Nov 2022 – Aug 2024): Next 13, TypeScript, SCSS, pages router. 17 PRs.
2. **modern-design** (Oct – Nov 2024): replaced v1 with a Next 14 + React Three Fiber starter (`6da1003`).
3. **new-design** (Dec 2024 – Jan 2025): replaced that with plain Next 15 + Tailwind (`ed7e3dd`), dropping TypeScript and all 3D. This is `main` today.

Each rewrite discarded working features. v1 had social links, a contact entry in the nav and a details page; none of these exist on `main`. The deploy setup also churned: three workflow files and a config change that was reverted (PRs #19–#24).

**Lesson for this plan:** improve `main` in small PRs that each leave the site deployable. No new starter template.

### Problems on `main` today

**Rendering, performance and SEO**

- `Header`, `AboutMe` and `/work` fetch JSON in the browser and render nothing until it arrives. The deployed HTML has no content, so crawlers and link previews see an empty page and visitors see "Loading..." on every visit.
- Every route is marked `"use client"`.
- `next.config.mjs` is empty. The static export only works because the deploy workflow patches the config, so a local build differs from the deployed one.
- Next is pinned at 15.0.4, an early 15.0 release with published security advisories. Upgrade to the current patched release.
- The font is loaded through a relative `url()` in CSS instead of `next/font/local`.
- About 520 KB of unused files are deployed: 48 avatar frames, `girlcoding.jpeg`, `profile.jpg`, four spare avatars, the vecteezy laptop image and `HomePage.json`.

**Layout and responsiveness**

- Fixed widths (`w-3/4`, `grid-cols-3`), an absolutely positioned intro text block and `flex-row` About rows. On phones the content overlaps or overflows.
- The header switches between `fixed` and `absolute` while scrolling, which makes the page jump.
- No mobile menu.

**Accessibility**

- Purple `#7127BA` on `#11071F` has a contrast ratio of 2.5:1. WCAG AA needs 4.5:1 for normal text.
- Two `<h1>` elements on `/work`, no `<main>` landmark, weak alt text, external project links with no `rel` and no visible focus style.

**Content**

- No way to contact Manal: `socialData` is never rendered and every link is `#`.
- `/articles` and `/interests` are placeholder pages.
- Copy typos ("Because i have", "afterwords", "applications.I"). Projects have no tags, role or year.
- `README.md` is create-next-app boilerplate.

**Repo hygiene**

- 18 remote branches; 16 are fully merged leftovers.
- No lint or build check on pull requests.

## 2. Goals

1. A responsive, accessible site whose content is in the HTML and readable without JavaScript.
2. One distinctive 3D accent that reflects the physics and astronomy background, at a small cost in bundle size and battery.
3. Content that is easy to edit and hard to break.

## 3. Recommendations

These are the choices I would make. Each is reflected in the phases below.

### R1. Plain three.js, not React Three Fiber

The hero needs one particle field. That is a single `THREE.Points` object with a small shader, inside one `"use client"` component of roughly 100 lines.

- **Fewer dependencies:** `three` only. No `@react-three/fiber`, `drei`, `tunnel-rat` or `three-stdlib`.
- **No version friction:** the old branch used R3F 8, which targets React 18. `main` is on React 19.
- **Matches the skills:** `threejs-scene-setup` states it is for plain three.js and not for R3F.
- **Smaller bundle:** import named classes from `three` so the bundler drops the rest.

Revisit R3F only if the site later needs several interactive 3D scenes.

### R2. A spiral galaxy drawn by a shader

Particles placed on spiral arms in the brand purples, slowly rotating, with a soft glow per point. It echoes the Spiral Galaxy project and the cosmology research in the About section.

No model files and no textures are needed, so `threejs-gltf-loading` is not used in this release. Do not carry `dog.glb` or `duck.glb` over from the old branch.

### R3. One-page home

`/` becomes Hero → About → Featured work → Contact, with nav links to `#about`, `#work` and `#contact`. `/work` stays as the full project list. Remove `/articles` and `/interests` until there is real content for them.

### R4. Content as typed TS modules

Move `public/data/*.json` to `src/content/{site,about,projects}.ts` and check each with `satisfies`. Content is imported at build time, so pages are static HTML and the JSON is no longer publicly fetchable.

### R5. CSS-only header

`position: sticky; top: 0` with a translucent background and `backdrop-filter: blur()`. It stays visible, never jumps and needs no scroll listener. The only client JS in the header is the mobile menu toggle.

### R6. Inline SVG icons

Replace the 11 PNG skill icons with inline SVGs in one `Icon` component. Use the same component for social links.

### R7. Restore what v1 had

Bring back the social links and contact entry that existed in v1 (`395f31a`, `6d2e1da`), rebuilt in the current stack.

### R8. Tag, then delete merged branches

The index confirms these are contained in `main`.

- **Tag and delete:** `version-1` → tag `v1`; `modern-design` → tag `archive/r3f-2024`.
- **Delete:** `new-design`, `content`, `page/landing`, `page/projects`, `component/Navbar`, `component/Title-Tag`, `component/ImageTextContainer`, `global/setup`, `gh-pages`, `Manal-Jaber-patch-1` to `-4`, `claude/cool-davinci-l5w5g1`.

Check the repository's Pages settings before deleting `gh-pages`. The deploy uses GitHub Actions, so it should be unused.

### R9. Keep the change index current

Add one row to `CHANGES_INDEX.md` in each PR. It currently describes `main` at `d2e198d` and does not list the two later commits (`11e3515`, `ad006dd`).

## 4. Plan, in phases

Each phase is one PR from `portfolio-improvements` (or a short branch off it) into `main`.

### Phase 0: Tooling and safety net (½ day)

- [x] Upgrade Next to the current patched release and re-run the build.
- [x] Make `next.config` explicit: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`.
- [x] Add `ci.yml` running `lint` and `build` on pull requests.
- [x] Add Prettier with the Tailwind plugin, and `.editorconfig`.
- [x] Enable TypeScript with `allowJs`, so files convert one at a time as they are touched.
- [x] Replace the README with setup, content-editing and deploy notes.
- [ ] Branch cleanup (R8).

### Phase 1: Foundations (1–2 days)

- [x] Move content to typed modules (R4). Remove every `fetch`, `isMounted` and loading state.
- [x] Make pages and layout Server Components. Keep `"use client"` for the avatar hover, the mobile menu and the 3D canvas only.
- [x] CSS-only sticky header with a mobile menu button (`aria-expanded`) and an active-link style (R5).
- [x] Load the font with `next/font/local`.
- [x] Delete unused assets. The 48 avatar frames were unused copies of the existing animated `manal.webp`, so they are removed outright.
- [x] Inline SVG icons (R6).

### Phase 2: Design refresh (2–3 days)

- [x] **Tokens:** colours as CSS variables. Text accent around `#A97CF8` (verify ≥ 4.5:1 on the background); keep `#7127BA` for large and decorative elements. One type scale and one spacing scale.
- [x] **Layout:** `max-w-6xl px-4 md:px-8` container. Hero as a grid that stacks on mobile. About as cards. Work as `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.
- [x] **One-page home** with anchor sections (R3).
- [x] **Project cards:** fixed aspect-ratio cover, tech tags, year, "Live" and "Code" links with `target="_blank" rel="noopener"`, focus ring, hover lift.
- [x] **Contact section and footer** with social links, email and CV download (R7).
- [x] **Motion:** fade in on scroll using CSS, disabled under `prefers-reduced-motion`.

Done with placeholders, to fill in during Phase 4: project `year`, `repo` and most `tags`; contact `email` and `cv`. Each appears on the page as soon as its field is set in `src/content/`.

### Phase 3: Galaxy hero (1–2 days)

Build notes are taken from the three skills in `.claude/skills/`.

**Component**

- [x] `src/components/galaxy/GalaxyCanvas.tsx` imports `createGalaxy.ts` (and three.js) on demand once the browser is idle. Pin `three@0.187`, the release the skills were verified against.
- [x] The blurred purple glow sits behind the canvas. It is the fallback before JS loads, when WebGL is unavailable, and under reduced motion.

**Renderer and loop** (`threejs-scene-setup`)

- [x] `WebGLRenderer`, not `WebGPURenderer`: a GLSL `ShaderMaterial` renders nothing under WebGPU.
- [x] Cap the pixel ratio: `Math.min(devicePixelRatio, 1.5)`.
- [x] Drive the scene with `renderer.setAnimationLoop` and `THREE.Timer` (`THREE.Clock` is deprecated). Clamp the delta to 0–0.1 s.
- [x] Size the canvas to the hero element with a `ResizeObserver`; update `camera.aspect` and call `updateProjectionMatrix()`.
- [x] **Pause when not visible:** `setAnimationLoop(null)` when the hero scrolls out of view (`IntersectionObserver`) or the tab is hidden.
- [x] **Reduced motion:** render one static frame and do not start the loop.
- [x] **Clean up on unmount:** dispose the geometry, material and renderer, and disconnect the observers and the timer.

**Shader** (`shader-programming`, `threejs-materials-lighting`)

- [x] Vertex stage places and sizes points; fragment stage draws a soft round glow from `gl_PointCoord`.
- [x] Use `smoothstep` with ascending edges for the falloff. Avoid `discard` and per-pixel branches.
- [x] `precision highp float;`, with uniform defaults set from JS (GLSL ES rejects initialisers).
- [x] Pass time as a `highp` uniform. It only advances while the hero is on screen. It is not wrapped, because the arms rotate at different speeds and a wrap would make them jump; precision stays fine for hours of continuous viewing.
- [x] Additive blending, `transparent: true`, `depthWrite: false`. No lights, textures or tone mapping are needed.

**Verify**

- [x] Playwright smoke test from `threejs-scene-setup`: no console errors, draw calls > 0, non-zero canvas, scene survives a forced context loss.
- [x] Bundle check: three.js must not appear in the initial page chunk.
- [ ] Manual check on a mid-range phone for frame rate and heat. **Still to do**: this needs a real device.

Measured: three.js loads as two on-demand chunks, about 136 KB gzipped together, and neither is referenced by the initial HTML. Star count is 14,000 on desktop and 6,000 below 768 px.

### Phase 4: Content (ongoing)

- [x] Fix copy and typos.
- [ ] Per-project data: role, stack, year, repo link, two-line summary. **Needs facts from Manal.** The fields exist in `src/content/projects.ts` and appear on the cards once filled.
- [ ] Real contact links. GitHub and X are live; **email, LinkedIn and a CV file are still needed.**
- [ ] Bring back Articles or Interests only when there is content, as MDX files or external links.

Copy to confirm with Manal:

- "for the last 4 years" and "working ... at VML" were written in 2024 and may be out of date.
- "All Stiches" and "Slaves to Siren" are kept as written. Check the spelling of both names.
- Keywords in `src/content/site.ts` still list "Product Manager", "Project Manager" and "Data Scientist".

### Phase 5: Quality and launch (½ day)

- [x] Per-page `title` and `description`, canonical URLs, `sitemap.ts`, `robots.ts`, a 1200 × 630 OG image, web manifest with square icons, JSON-LD `Person`.
- [x] Skip link, `<main>`/`<nav>`/`<footer>` landmarks, one `h1` per page, keyboard pass, axe run (0 violations on `/`, `/work/` and the 404 page, desktop and mobile).
- [x] Styled 404 page, since `/articles` and `/interests` no longer exist.
- [x] Images converted to WebP at display size (5.9 MB → 215 KB); font converted to WOFF2 (88 KB → 33 KB); first row of project covers loads eagerly.
- [ ] Lighthouse ≥ 95 on mobile in all four categories. **Partly met**, measured locally with gzip:

  | Page     | Performance | Accessibility | Best practices | SEO |
  | -------- | ----------- | ------------- | -------------- | --- |
  | `/`      | 87–90       | 100           | 100            | 100 |
  | `/work/` | 95–97       | 100           | 100            | 100 |

  The home page loses its points to main-thread time from the galaxy. The test browser has no GPU and draws WebGL in software under a 4× CPU slowdown, so this is a worst case. Re-measure on the deployed site and on a real phone before deciding whether to lower the star count.

- [x] Update `CHANGES_INDEX.md` (R9).

### After launch

- [ ] Merge `portfolio-improvements` into `main` through a pull request.
- [ ] Branch cleanup (R8). It could not be run from the agent session; the commands are in the session notes.
- [ ] Phone test of the galaxy (Phase 3).
- [ ] Upgrade to Next 16 to clear the remaining `npm audit` warnings.

## 5. Order and size

| Phase                | Effort  | Visible impact                            |
| -------------------- | ------- | ----------------------------------------- |
| 0 Tooling            | ½ d     | none (unblocks the rest)                  |
| 1 Foundations        | 1–2 d   | content loads instantly, usable on mobile |
| 2 Design refresh     | 2–3 d   | high                                      |
| 3 Galaxy hero        | 1–2 d   | high                                      |
| 4 Content            | ongoing | high                                      |
| 5 Quality and launch | ½ d     | SEO, accessibility                        |

Total: about 6–9 working days, down from 8–10 in revision 1 because the 3D phase is smaller.

## 6. Open questions

- Keep the purple and Preahvihear identity? Preahvihear is hard to read in long paragraphs; one option is to keep it for headings and use a plain sans-serif for body text.
- Is the one-page home acceptable, or should Articles and Interests stay as routes?
- Is a CV download wanted, and where does the file live?
- Which contact links should be public: email, LinkedIn, GitHub, others?
