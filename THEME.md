# Theme identity: Sophie's Observatory

The reference for how the site looks, moves and speaks. Check new pages and components against it before adding them.

## 1. The idea

The site already has a signature: _"Curious child, astonished by the world, because I have not yet become world-weary"_, from Sophie's World. In the novel, a curious girl is asked one big question at a time (_Who are you? Where does the world come from?_).

The theme combines that curiosity with the night sky Manal grew up studying:

- **Questions.** Each page answers one plain question about Manal, shown above its title. The questions must make sense without knowing the book.
- **An observatory.** The visual world is a night sky: stars, constellations, orbits, observation logs. It ties together physics, astronomy, 3D on the web and teaching under the dome.

The tone is warm, curious and precise. Calm surfaces; the sky does the decorating, not the text. No inside references that need explaining.

## 2. Pages

Every page except About is a real route. About is part of the home page, since this is a portfolio; the home page also has a card for each of the other six pages.

| Order | Route          | Question on the page            | Content                                         |
| ----- | -------------- | ------------------------------- | ----------------------------------------------- |
| –     | `/`            | (hero signature)                | Hero, featured project, the constellation cards |
| No. 1 | `/#about`      | Who are you?                    | Photo, three-chapter story, toolbox, education  |
| No. 2 | `/experience/` | Where have you been?            | Jobs as a star chart                            |
| No. 3 | `/projects/`   | What have you built?            | Fosoul, 3D experiments, brand launches, earlier |
| No. 4 | `/research/`   | Where does the world come from? | Research as an observation log                  |
| No. 5 | `/teaching/`   | Who did you share the sky with? | Teaching and outreach                           |
| No. 6 | `/writing/`    | What stories do you tell?       | The book, articles, translations                |
| No. 7 | `/contact/`    | Will you write back?            | Email and links                                 |

## 3. Colour

Defined once as CSS variables in `src/app/global.css` and exposed to Tailwind.

| Token        | Hex       | Use                                                         | Contrast on background |
| ------------ | --------- | ----------------------------------------------------------- | ---------------------- |
| `background` | `#0D0618` | Page night sky                                              | –                      |
| `surface`    | `#170B28` | Cards                                                       | –                      |
| `raised`     | `#211138` | Chips, inner panels                                         | –                      |
| `ink`        | `#F4EFFA` | Headings and important text                                 | 17.6 : 1               |
| `muted`      | `#CEC6DC` | Body text                                                   | 12.1 : 1               |
| `faint`      | `#A39BB5` | Captions, dates, labels                                     | 7.5 : 1                |
| `accent`     | `#B9A0FB` | Links and interactive text only                             | 9.0 : 1                |
| `brand`      | `#7127BA` | Buttons, glows, large shapes. Never small text.             | 2.5 : 1                |
| `star`       | `#F2D29B` | Star glyphs and the "now" marker only. Never body or titles | 13.7 : 1               |

Rules:

- **No gradient text.** Headings are `ink`.
- **One colour per job.** Purple text means "you can click this". Gold means "a star", nothing else.
- Labels and dates are `faint`, not coloured.
- Glows use `brand` at low opacity; never more than one glow per screen.

## 4. Type

Only the original fonts from Manal's first design.

| Role    | Face              | Where                                                            |
| ------- | ----------------- | ---------------------------------------------------------------- |
| Display | Preahvihear       | Hero lines, page titles, questions, card titles, the header name |
| Body    | System sans-serif | Paragraphs, lists, buttons, labels                               |
| Arabic  | System Arabic     | Arabic titles, always with `lang="ar"` and `dir="rtl"`           |

- Page title: Preahvihear 48–64 px. The question above it: Preahvihear 20–24 px in `muted`.
- Body: system sans 16–18 px, line height 1.7, max 65 characters per line.
- Labels (page names, dates, log headers): system sans 12 px, medium, uppercase, letter-spacing 0.18em, `faint`.
- Do not add web fonts. Preahvihear is self-hosted as WOFF2 in `src/app/fonts/`.

## 5. Motifs

| Motif                               | Meaning                        | Used for                                     |
| ----------------------------------- | ------------------------------ | -------------------------------------------- |
| Four-point star ✦                   | A point of interest            | List bullets, timeline nodes, "now" marker   |
| Constellation (dots and thin lines) | A path or a group              | Home page cards, page headers, teaching page |
| Orbit ring                          | Something ongoing              | Hero glow, current role                      |
| Observation log                     | Careful, honest record-keeping | Research entries: `OBS. 01 · 2018–2020`      |
| Arched window                       | Looking out at the world       | The portrait frame (echoes the book cover)   |

Keep the existing hand-made details from Manal's first design: the cartoon avatar with the laptop, its drifting glow on hover, the hand-drawn arrow, the ellipse around "World", the blinking cursor, and the animated header avatar.

### Constellation shapes

Each card's constellation is a small picture of its page (`src/content/pages.ts`). The first star is the gold lead star.

| Page       | Shape                                 |
| ---------- | ------------------------------------- |
| About      | A zigzag path                         |
| Experience | A rising trajectory with an arrowhead |
| Projects   | A wireframe cube (3D work)            |
| Research   | The Big Bang: rays from one point     |
| Teaching   | A planetarium dome and telescope      |
| Writing    | An open book                          |
| Contact    | An envelope                           |

## 6. Motion

| Animation            | Duration             | Easing      | Notes                                                   |
| -------------------- | -------------------- | ----------- | ------------------------------------------------------- |
| Galaxy rotation      | continuous           | linear      | Hero only; pauses off screen                            |
| Constellation draw   | 900 ms               | ease-out    | Lines draw in when a card is hovered or shown           |
| Star twinkle         | 3–5 s                | ease-in-out | Opacity only, staggered                                 |
| Reveal on scroll     | scroll-linked        | linear      | Fade + 24 px rise; finished early in the entry          |
| Hover lift           | 200 ms               | ease-out    | 4 px, cards only                                        |
| Shooting star        | 900 ms               | ease-out    | One streak across a card on hover                       |
| Page exit            | 260 ms               | ease-in     | Old page lifts 28 px, shrinks slightly, fades and blurs |
| Page enter           | 650 ms, after 180 ms | ease-out    | New page rises 48 px into place, unblurring             |
| Constellation flight | 520 ms               | ease-out    | From a home card into its page header                   |
| Glow drift           | 3 s                  | linear      | The avatar glow, on hover (existing `wobble`)           |

- Everything respects `prefers-reduced-motion`: no loops, no movement, content shown immediately. Page transitions become an instant swap.
- Page transitions use React's `<ViewTransition>` (`PageTransition.tsx`, wrapped in each `page.tsx`). The header never animates; it is the fixed anchor.
- Animate `opacity` and `transform` only.
- At most one continuously moving thing per screen.

## 7. Components

- **Page header**: page name (label) → question (voice) → title (display) → one-line lead (muted). A small constellation sits to the right on wide screens.
- **Constellation card** (home): title, question, a unique mini constellation, and an arrow. The whole card links to the page.
- **Star chart timeline** (experience): dashed line, star nodes, dates in mono on the left.
- **Observation log card** (research): mono header, then _Question / Instrument / Finding_ rows.
- **Photo**: original black-and-white portrait, untinted, in an arched frame with a thin `ink/15` border. Static: it never sticks or moves on scroll. No colour filters on the face.
- **Toolbox tile**: logo in a small well tinted with its brand colour (16%), label in `muted`. On hover the tile lifts 2 px and its border and shadow take the brand colour. Skills without a logo get a gold star.

## 8. Voice

- First person, plain, warm. Short sentences.
- Questions are Manal asking herself, not marketing ("Where have you been?", not "My Experience").
- No buzzwords stacked in a row. One concrete outcome beats three adjectives.

## 9. Inspiration

What famous portfolios do well, and what this site borrows:

| Portfolio       | What they do                                     | Borrowed here                                       |
| --------------- | ------------------------------------------------ | --------------------------------------------------- |
| Bruno Simon     | The whole site is a 3D world you drive through   | Future idea: an explorable observatory, like Fosoul |
| Brittany Chiang | Calm, focused, every section earns its place     | Restraint in colour; one accent for links           |
| Josh W. Comeau  | Playful micro-interactions that reward curiosity | Constellations that draw on hover; small surprises  |
| Lynn Fisher     | A personality that changes with the screen size  | Hand-made details kept from the first design        |
| Jesse Zhou      | A 3D room as the home page                       | Future idea                                         |
| Rauno Freiberg  | Obsessive craft in tiny details                  | Consistent spacing, labels and timings              |
