# Manal Jaber-Shehayeb · Portfolio

Personal portfolio, live at <https://manal-jaber.github.io/>.

Built with Next.js 15 (App Router, static export), React 19 and Tailwind CSS 3.

## Getting started

Requires Node 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the dev server                                 |
| `npm run build`        | Build the static site into `out/`                    |
| `npm start`            | Serve the built `out/` folder locally                |
| `npm run lint`         | Run ESLint                                           |
| `npm run typecheck`    | Run the TypeScript compiler without emitting files   |
| `npm run format`       | Format every file with Prettier                      |
| `npm run format:check` | Check formatting without changing files (used by CI) |

## Project layout

```
src/app/            Routes: / (with About), /experience, /projects, /research, /teaching, /writing, /contact
src/app/fonts/      Preahvihear, loaded with next/font
src/components/     Header, Nav, Hero, About, Toolbox, PageHeader, PageTransition, ...
src/content/        Page content as typed TypeScript modules
public/             Images served as-is
.claude/skills/     Agent skills used when working on the 3D hero
```

## Editing content

Text and links live in `src/content/`:

| File            | Controls                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------- |
| `pages.ts`      | The seven pages: letter number, question, title, lead and constellation                       |
| `site.ts`       | Name, title, hero roles and intro, portrait, navigation, metadata, `contact`                  |
| `about.ts`      | Highlights strip, the three-chapter story, toolbox, education, awards                         |
| `experience.ts` | Jobs on the timeline, and the VML client brands                                               |
| `projects.ts`   | Projects. `group` is `featured`, `3d` or `early`; `year`, `tags`, `href`, `logo` are optional |
| `research.ts`   | Research projects, and the teaching and outreach list                                         |
| `writing.ts`    | The book and other writing                                                                    |
| `icons.ts`      | Brand icons used for social links                                                             |
| `types.ts`      | The shape each content file must follow                                                       |

To offer CV downloads, put PDFs without a phone number in `public/cv/` and list
them in `contact.cv` in `site.ts`.

Content is checked at build time: a missing field or an unknown icon name
fails `npm run typecheck` and `npm run build` instead of breaking the live page.
A project with no `href` is shown as a plain card with no link.

Colours are CSS variables at the top of `src/app/global.css`, exposed to
Tailwind as `background`, `surface`, `raised`, `brand`, `accent`, `muted` and
`gold`. Use `accent` for purple text; `brand` is too dark to read on the
background. Fonts: Preahvihear for headings and the hero, the system sans-serif
for body text. See `THEME.md`.

Pages are Server Components and ship as static HTML. Only `Nav.tsx` (mobile menu),
`RoleRotator.tsx` (typed roles), `Spotlight.tsx` (card glow) and
`GalaxyCanvas.tsx` run in the browser. New code is written in TypeScript.

## Images and SEO

- Save screenshots as WebP, about 800 px wide, in `public/img/projects/`. The
  site is a static export, so Next.js does not resize images for you.
- `src/app/opengraph-image.png` (1200 × 630) is the preview shown when the site
  is shared. `src/app/icon.png`, `apple-icon.png` and `public/icons/` are the
  browser and home-screen icons.
- `sitemap.ts`, `robots.ts` and `manifest.ts` in `src/app/` generate
  `sitemap.xml`, `robots.txt` and the web manifest at build time. Add new routes
  to the list in `sitemap.ts`.

## The galaxy hero

The spiral galaxy behind the avatar is plain three.js (no React Three Fiber):

- `src/components/galaxy/createGalaxy.ts` builds the scene: one `Points` object
  with a small GLSL shader. The constants at the top control the shape and
  colours (`BRANCHES`, `SPIN`, `SCATTER`, `COLOR_*`).
- `src/components/galaxy/GalaxyCanvas.tsx` loads that module after the page has
  painted, so three.js is not part of the initial download.

It pauses when scrolled out of view, draws a single still frame for visitors who
prefer reduced motion, and falls back to the purple glow when WebGL is missing.
The agent skills in `.claude/skills/` describe the three.js patterns it follows.

## Deploying

Every push to `main` runs `.github/workflows/next-deploy.yml`, which builds the
static export and publishes `out/` to GitHub Pages. The export settings are in
`next.config.mjs`, so a local `npm run build` produces the same output.

Pull requests run `.github/workflows/ci.yml`: format check, lint, type check and
build.

## Roadmap and history

- [`THEME.md`](THEME.md): theme identity (colours, type, motifs, motion, page concepts). Check new work against it.

- [`IMPROVEMENT_PLAN.md`](IMPROVEMENT_PLAN.md): the phased improvement plan.
- [`CHANGES_INDEX.md`](CHANGES_INDEX.md): which commit or PR introduced what.
