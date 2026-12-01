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
src/app/            Routes: / , /work , /articles , /interests
src/components/     Header, Intro, AboutMe, Project
src/subcomponents/  CustomImage
public/data/        Page content (JSON)
public/             Images, icons, fonts
.claude/skills/     Agent skills used when working on the 3D hero
```

## Editing content

Text and links live in `public/data/`:

| File          | Controls                          |
| ------------- | --------------------------------- |
| `Header.json` | Name, avatar and navigation links |
| `Home.json`   | About sections and skill icons    |
| `Work.json`   | Project cards on `/work`          |

New code can be written in TypeScript (`.ts` / `.tsx`). Existing `.js` / `.jsx`
files keep working and are converted as they are touched.

## Deploying

Every push to `main` runs `.github/workflows/next-deploy.yml`, which builds the
static export and publishes `out/` to GitHub Pages. The export settings are in
`next.config.mjs`, so a local `npm run build` produces the same output.

Pull requests run `.github/workflows/ci.yml`: format check, lint, type check and
build.

## Roadmap and history

- [`IMPROVEMENT_PLAN.md`](IMPROVEMENT_PLAN.md): the phased improvement plan.
- [`CHANGES_INDEX.md`](CHANGES_INDEX.md): which commit or PR introduced what.
