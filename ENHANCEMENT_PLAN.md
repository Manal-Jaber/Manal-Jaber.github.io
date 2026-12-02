# Portfolio enhancement plan

Draft, 2 Dec 2026. Follows [`IMPROVEMENT_PLAN.md`](IMPROVEMENT_PLAN.md), whose five phases are done on `portfolio-improvements`.

Sources: the CVs in `~/Downloads/CVs` (software CV, July 2026; academic CV, Dec 2025; research portfolio, Mar 2026), the Fosoul screenshot and logo, the book cover, and the new portrait.

**The problem in one line:** the site today says "frontend developer, 4 years, VML" and shows eight project cards. The CVs describe a senior engineer with 6+ years, a physicist with published-quality research, a teacher who reached hundreds of students, and a published author. Almost none of that is on the site.

---

## Part A: Content

### A1. Positioning: who the site says you are

The site should lead with one clear identity and then reveal the range.

|             | Today                                       | Proposed                                                                                                                                                                                                                        |
| ----------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title       | Frontend Software Engineer                  | **Senior Software Engineer**                                                                                                                                                                                                    |
| One-liner   | "Curious Child. Astonished by the World..." | Keep the Sophie's World line as the signature, and add one plain sentence underneath: _"I build immersive 3D web experiences, e-commerce integrations and AI-powered workflows. Before that, I was a physicist and a teacher."_ |
| Roles shown | Software Engineer, Physicist                | Engineer · Physicist · Teacher · Writer                                                                                                                                                                                         |
| Years       | "last 4 years" (2024 text)                  | 6+ years in software                                                                                                                                                                                                            |
| Current job | "at VML" (out of date)                      | Kangaroo Rewards, since April 2025                                                                                                                                                                                              |

Update `site.ts`: `jobTitle`, `description` and `keywords`. Drop "Product Manager", "Project Manager" and "Data Scientist". Add "Three.js", "Shopify", "React", "Next.js", "Physicist".

### A2. New and expanded sections

In page order. ★ marks the highest-value additions.

**1. Hero.** Name, title, the one-liner above, the real portrait (see B2), and three buttons: _See my work_, _Download CV_, _Get in touch_.

**2. ★ Highlights strip.** Four or five numbers, taken from the CVs:

- **6+ years** building for the web
- **5 brand launches at VML:** Aldar, ATLP, FAB, NewMurabba, SNB
- **300+ visitors** at planetarium shows
- **2 national 3rd places** for students I coached
- **1 published book**

**3. About, rewritten as a story.** Three short paragraphs instead of two cards:

1. _Physics first._ BS in General Physics and MS in Subatomic and Nuclear Physics (Lebanese University, 2016); cosmology research with Dr. Ziad Sakr.
2. _Then teaching._ Teach for Lebanon fellow, physics teacher, astronomy instructor at The Cosmic Dome.
3. _Then software._ Moved into engineering in 2020; now senior at Kangaroo Rewards. The thread through all three: curiosity, and making hard things visible (simulations, then 3D on the web).

**4. ★ Experience timeline** (new). Role, dates, two or three outcome bullets each:

| Company                             | Role                                                                | Dates               | Lead bullets                                                                                                                                                                                                |
| ----------------------------------- | ------------------------------------------------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kangaroo Rewards                    | Senior Software Engineer                                            | Apr 2025 – now      | Shopify extensions and WooCommerce plugins; Shopify and Amazon integrations; gamification ("Spin to Win", draws, tiers); AI recommendation and generative A/B workflows; AI-assisted Vue 2 → Nuxt migration |
| VML (Wunderman Thompson / Mirum)    | Software Engineer                                                   | Apr 2021 – Mar 2025 | Led teams of 4–5, >50% faster delivery; introduced Three.js 3D experiences; custom-GPT agent site; internal Next.js npm library; Cypress testing                                                            |
| Institute of Learning Organizations | Software Developer                                                  | Nov 2020 – May 2021 | Laravel features; Python report automation (>90% efficiency gain)                                                                                                                                           |
| Internships (collapsed)             | Zaka AI (ML), Park Innovation (Android, QA), Codi Tech (full stack) | 2020 – 2022         | One line each                                                                                                                                                                                               |

**5. ★ Work, regrouped** into three tiers instead of one flat grid:

- **Featured: Fosoul.** A large card first. From the screenshot it is a 3D bookshop you walk through as a character, with genre shelves, featured and best-seller tables. Use the screenshot, the logo and the live link `https://fosoul.vercel.app/`. _I could not open the live site from here; I need a two-line description, your role and the stack._
- **Client work (VML):** a logo row or small cards for Aldar, ATLP, FAB, NewMurabba and SNB, linking to the live sites, labelled "Contributed to launch".
- **3D experiments:** Haunted House, Spiral Galaxy, Newton Tree (existing).
- **Earlier projects:** Petstagram, E-learning, All Stiches, Financial Tracker, Slaves to Siren, shown smaller. These match the Codi Tech internship projects, so label them with that context and year.

Kangaroo Rewards work could become a short case study ("Gamification engine for a loyalty platform"). _Only if it is allowed to be public; tell me._

**6. ★ Research** (new). Five compact cards from the research portfolio, each with _Topic → What I built → Outcome_:

- Alternative Big Bang Nucleosynthesis (Python analysis of survey data)
- Modified Gravity Cosmology (Gadget N-body simulations)
- One Pion Exchange in Nuclear Matter (MS thesis; Python simulation matching neutron-star benchmarks)
- Light dispersion in a prism (interactive Java simulation)
- Bluetooth indoor positioning system (BBA project)

A strong candidate for a small interactive demo later: a prism-dispersion toy in three.js, rebuilding your 2015 Java simulation for the web.

**7. ★ Teaching and outreach** (new). A compact list:

- Teach for Lebanon fellow, 2017–2019: coached student teams to **3rd place twice** in the National Science Competition (Black Hole Radiation; Affordable and Clean Energy)
- Astronomy instructor at The Cosmic Dome: planetarium shows for 300+ students and visitors, telescope sky tours
- Physics Guru YouTube channel, 2020: lessons during the COVID lockdown
- Physics and math teacher at several schools, 2016–2022
- Financial-literacy trainer, Farah Social Foundation, 2023

**8. ★ Writing** (new). Lead with the book:

- **ريثما تنتهي الحرب** (_Until the War Ends_), a short-story collection from the 7th cohort of the creative writing workshop at Dar – The Creative Hub, with nine co-authors. Show the cover with a 3D-book effect (see B6), and set the title in Arabic, right to left.
- Physics writer and head of physics articles, Dope Magazine (Lebanese University), 2018–2021
- Translator of popular-science articles into Arabic, I Believe in Science, 2016–2018
- Book reviews on Goodreads

**9. Skills, regrouped** to match the CV instead of the 2024 icon wall:

AI agents and automation · E-commerce (Shopify, WooCommerce, Liquid) · Frontend (React, Next.js, Vue/Nuxt, TypeScript) · 3D and motion (Three.js, GSAP, Framer Motion, Blender) · Backend (Node, PHP/Laravel, Python) · Machine learning (TensorFlow, scikit-learn) · Testing (Cypress)

Keep icons for about ten core tools only; show the rest as text chips.

**10. Education and awards.** Lebanese University: BS Computer Science (final year), BBA Business Computer (2018), BS Physics and MS Subatomic and Nuclear Physics (2016). Hult Prize Lebanon semifinalist (2018).

**11. Beyond work** (optional, one line each). Reading, Zumba, kickboxing, nature photography. It makes the page human; skip it if you prefer a strictly professional site.

**12. Contact.** Email, LinkedIn, GitHub, Goodreads, and two CV downloads: _Software CV_ and _Academic CV_.

### A3. Navigation and pages

- **Home** (one page): Hero → Highlights → About → Experience → Featured work → Research → Teaching → Writing → Contact.
- **`/work/`**: the full, grouped project list.
- Optional later: **`/research/`** with longer write-ups and figures, if the home page gets too long.
- Header nav: About · Experience · Work · Research · Writing · Contact. On phones, the existing menu.

### A4. Content model changes (`src/content/`)

- `experience.ts`: company, role, dates, location, bullets, optional logo.
- `research.ts`: title, context, dates, topic, built, outcome, tags.
- `outreach.ts` and `writing.ts`: simple lists with optional links and images.
- `projects.ts`: add `group: "featured" | "client" | "3d" | "early"`, plus `role` and `stack`.
- `site.ts`: `email`, `linkedin`, `goodreads`, and `cv: { software, academic }`.

### A5. Privacy

- **Do not publish the phone number** that appears on the CVs.
- The CVs use two emails. Use **manal.jaber.dev@gmail.com** (the newest CV) on the site.
- Publish CVs without the phone number. A `public/cv/` folder with phone-free exports would do.

### A6. What I need from you

1. Fosoul: two-line description, your role, stack, and whether it is solo or a team project.
2. The book: publication year and a link to buy or read about it.
3. LinkedIn, Goodreads and Physics Guru YouTube links.
4. Whether any Kangaroo Rewards work can be shown publicly.
5. ~~Your Kangaroo title~~ Answered: **Senior Software Engineer**.
6. Phone-free PDF exports of the CVs you want downloadable.

---

## Part B: Graphics

### B1. Diagnosis: why it looks plain

- **Flat colour.** Everything is one dark purple with one accent. There is no depth, texture or second colour.
- **The galaxy is boxed in.** It sits as a blob behind the avatar instead of owning the hero.
- **Generic layout.** Every section is the same heading plus cards, at the same rhythm.
- **Typography.** Preahvihear is a Khmer-script font with a quirky Latin set. It reads as playful rather than confident, and there is no strong display type.
- **No real photo.** The cartoon avatar is charming, but alone it undersells a senior engineer.
- **Static cards.** Hover is a small lift. Nothing rewards exploring.

### B2. Art direction: "Observatory"

One idea that ties physics, astronomy, 3D and writing together: **a night sky you explore**.

- **Palette.** Keep deep space (`#0B0614` → `#11071F`) and violet (`#A97CF8`). Add a **warm star-gold** second accent (around `#F5B971`) for highlights, numbers and the "now" marker. Warm tones also match the Fosoul and book artwork, which are amber and terracotta.
- **Texture.** A subtle film-grain overlay and a faint starfield across the whole page, not only the hero.
- **Type.** A characterful serif for display (Fraunces or Instrument Serif) with Inter or Geist for body text. Add an Arabic face (IBM Plex Sans Arabic or Amiri) for the book title. Retire Preahvihear, or keep it only for the "Curious child" signature line.
- **Your photo.** Use `misc/manal.jpeg` as the hero portrait in a **violet-and-gold duotone**; it is black and white, so this works cleanly. Place it inside a circular "planet" frame with thin orbit rings and a small glowing satellite. The cartoon avatar stays as the header logo and as a hover easter egg (the portrait flips to the avatar).

### B3. Hero

- Full-bleed galaxy behind everything, with gentle parallax on mouse move and scroll. The camera eases toward the core as you scroll the first screen.
- Large serif name, then a rotating role line (_Software Engineer → Physicist → Teacher → Writer_) with a typing caret, reusing the existing ticker idea.
- Portrait planet on the right; the stacked layout on phones keeps the same order.
- A small "Currently: Senior Software Engineer @ Kangaroo Rewards" pill with a pulsing gold dot.

### B4. Section treatments

| Section                | Treatment                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| Highlights             | Big gold numerals that count up when scrolled into view                                                      |
| About                  | Bento grid: portrait crop, story text, a "physics → teaching → software" mini-timeline, and a quote card     |
| Experience             | Vertical **trajectory line** drawn as you scroll; each role is a glowing node; the current job pulses        |
| Featured work (Fosoul) | Wide card with a 3D tilt that follows the cursor, the screenshot in a browser frame, and the logo as a badge |
| 3D experiments         | Hover plays a short muted clip or GIF loop of each scene (record 3–5 s each)                                 |
| Client work            | Monochrome logo row that turns to colour on hover                                                            |
| Research               | Cards styled as **lab notebook pages**: faint grid paper, a hand-drawn diagram or equation per card          |
| Teaching               | Constellation layout: each item is a star, linked by thin lines                                              |
| Writing                | The book as a **CSS 3D book** that opens slightly on hover, with the Arabic title set right to left          |
| Contact                | "Send a signal" panel with a slow radar pulse and large email link                                           |
| Footer                 | Your name drawn as a small constellation                                                                     |

### B5. Interaction polish

- Spotlight hover on cards: a soft radial glow that follows the cursor, plus gradient borders.
- Magnetic primary buttons.
- Section reveals with stagger, extending the CSS scroll animations already in place.
- Respect `prefers-reduced-motion` everywhere, as now.

### B6. Assets to prepare

| Asset                          | Action                                                                 |
| ------------------------------ | ---------------------------------------------------------------------- |
| `misc/manal.jpeg`              | Duotone versions in WebP; square crop for the hero, 4:5 crop for About |
| `projects/fosoul.png` (951 KB) | WebP at 1200 px (about 80 KB)                                          |
| `misc/fosoul-logo.png` (2 MB)  | WebP at 256 px                                                         |
| `misc/until-the-war-ends.jpg`  | WebP at 600 px                                                         |
| Client logos                   | SVGs for Aldar, ATLP, FAB, NewMurabba, SNB                             |
| 3D project clips               | 3–5 s muted MP4/WebM loops                                             |
| OG image                       | Regenerate with the real portrait and new title                        |

Done: the new images are in `public/img/misc/` and `public/img/projects/` with lowercase ASCII names.

### B7. Performance budget

The home page scored 87–90 for performance in the last audit, so the new visuals need limits:

- Keep three.js lazy-loaded, as now. Add no new 3D libraries.
- Fonts: at most two families plus Arabic, WOFF2, subset to the scripts used.
- Images: WebP or AVIF, sized for display; video clips load only on hover.
- Target: Lighthouse mobile ≥ 90 on Home, ≥ 95 on `/work/`.

---

## Status, 2 Dec 2026

E1–E4 are built on `portfolio-improvements`, using the recommended options for every open decision: "Observatory" art direction, Fraunces serif headings, the portrait in the hero with the cartoon avatar as the logo and hover easter egg, no "Beyond work" section, English only.

Done:

- Content: new title and intro, highlights strip, three-chapter story, toolbox, education and awards, experience timeline, Fosoul as the featured project, VML brand row, research, teaching and outreach, the book and other writing, contact with email. `/work/` is grouped into Featured, 3D experiments and Earlier projects.
- Visuals: deeper palette with a gold accent, page-wide starfield and grain, Fraunces and Inter, duotone portrait in an orbiting "planet" with the galaxy behind it, typed role line, "currently" pill, scroll-drawn timeline, lab-notebook research cards, 3D book, radar contact panel, cursor spotlight on cards.
- Assets: portrait duotone (18 KB), Fosoul screenshot (64 KB) and logo (11 KB), book cover (99 KB), all WebP.
- Checks: axe finds 0 violations on `/` and `/work/` at desktop and phone widths. Lighthouse mobile, locally with gzip: Home performance 85–88, `/work/` 84; accessibility, best practices and SEO 100.

Still open:

- Facts in A6: Fosoul description and role, the book's year and link, LinkedIn, Goodreads and YouTube links, CV PDFs without a phone number, whether Kangaroo work can be shown.
- Client logos and 3D project clips (B6); the Highlights count-up animation.
- Regenerate the OG image with the portrait (E5); phone test.
- Performance is below the ≥ 90 target on Home; the largest element is the portrait, delayed by font loading under Lighthouse's slow-network simulation.

## Phases

| Phase                          | Scope                                                                                 | Effort | Needs from you                |
| ------------------------------ | ------------------------------------------------------------------------------------- | ------ | ----------------------------- |
| E1 Content model and copy      | A1, A4, A5; rewrite About; add experience, research, outreach, writing data           | 1–2 d  | Answers in A6                 |
| E2 New sections, plain styling | Highlights, Experience, Research, Teaching, Writing, regrouped Work, Contact with CVs | 2 d    | CV PDFs                       |
| E3 Visual system               | Palette, fonts, grain, starfield, portrait duotone, new hero                          | 2–3 d  | Approval of the art direction |
| E4 Section treatments          | B4 and B5                                                                             | 2–3 d  | Client logos, project clips   |
| E5 Polish and audit            | OG image, performance, accessibility re-check, phone test                             | 1 d    | A phone test                  |

Content (E1–E2) can ship before the redesign (E3–E4). That way the site becomes accurate quickly even if the visual work takes longer.

## Open decisions

1. **Art direction:** "Observatory" as above, or something else (for example, a cleaner editorial look with less space imagery)?
2. **Display font:** serif (Fraunces or Instrument Serif) or a modern sans (Space Grotesk, Geist)?
3. **Photo and avatar:** portrait in the hero with the avatar as the logo, or the reverse?
4. **"Beyond work" section:** include or skip?
5. **Language:** English only, or an Arabic version of some sections later?
