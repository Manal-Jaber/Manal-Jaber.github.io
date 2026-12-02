/**
 * The site's pages (see THEME.md). Each answers one question about Manal, and has
 * a title, and a small constellation drawn on its home-page card.
 */

export type PageInfo = {
  href: string;
  /** Position in the navigation. */
  order: number;
  /** Navigation label. */
  label: string;
  question: string;
  title: string;
  lead: string;
  /** Stars in a 100 × 60 box. The first star is the bright "lead" star. */
  stars: [number, number][];
  /** Lines between stars, by index, in the order they draw. */
  lines: [number, number][];
};

export const pages = {
  about: {
    href: "/#about",
    order: 1,
    label: "About",
    question: "Who are you?",
    title: "A physicist who writes code",
    lead: "Physics first, then teaching, now software. One habit through all of it: making hard things visible.",
    stars: [
      [10, 40],
      [28, 18],
      [48, 30],
      [66, 12],
      [88, 24],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  experience: {
    href: "/experience/",
    order: 2,
    label: "Experience",
    question: "Where have you been?",
    title: "Six years of shipping",
    lead: "From agency launches across the Gulf to engineering a loyalty platform.",
    stars: [
      [90, 10],
      [6, 52],
      [24, 46],
      [42, 38],
      [58, 30],
      [74, 20],
      [77, 9],
      [86, 23],
    ],
    lines: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [0, 6],
      [0, 7],
    ],
  },
  projects: {
    href: "/projects/",
    order: 3,
    label: "Projects",
    question: "What have you built?",
    title: "Things I have built",
    lead: "A 3D bookshop, experiments in the browser, and launches for well-known brands.",
    stars: [
      [74, 10],
      [32, 22],
      [60, 22],
      [60, 50],
      [32, 50],
      [46, 10],
      [74, 38],
    ],
    lines: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
      [1, 5],
      [5, 0],
      [0, 2],
      [0, 6],
      [6, 3],
    ],
  },
  research: {
    href: "/research/",
    order: 4,
    label: "Research",
    question: "Where does the world come from?",
    title: "Observation log",
    lead: "Cosmology, nuclear physics and simulation, before I wrote code for a living.",
    stars: [
      [50, 30],
      [50, 6],
      [68, 13],
      [76, 30],
      [68, 47],
      [50, 54],
      [32, 47],
      [24, 30],
      [32, 13],
    ],
    lines: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
      [0, 7],
      [0, 8],
    ],
  },
  teaching: {
    href: "/teaching/",
    order: 5,
    label: "Teaching",
    question: "Who did you share the sky with?",
    title: "Under the dome",
    lead: "Classrooms, planetarium shows and a YouTube channel: years of helping people fall for physics.",
    stars: [
      [60, 4],
      [18, 50],
      [24, 34],
      [36, 22],
      [50, 18],
      [64, 22],
      [76, 34],
      [82, 50],
    ],
    lines: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 1],
      [4, 0],
    ],
  },
  writing: {
    href: "/writing/",
    order: 6,
    label: "Writing",
    question: "What stories do you tell?",
    title: "Words and books",
    lead: "Short stories in Arabic, science articles, translations, and a bookshop of my own.",
    stars: [
      [50, 16],
      [30, 10],
      [12, 16],
      [12, 48],
      [30, 43],
      [50, 52],
      [70, 10],
      [88, 16],
      [88, 48],
      [70, 43],
    ],
    lines: [
      [0, 5],
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [0, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 5],
    ],
  },
  contact: {
    href: "/contact/",
    order: 7,
    label: "Contact",
    question: "Will you write back?",
    title: "Write to me",
    lead: "Open to interesting engineering work, 3D on the web, and conversations about physics or books.",
    stars: [
      [50, 36],
      [16, 14],
      [84, 14],
      [84, 50],
      [16, 50],
    ],
    lines: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
      [1, 0],
      [0, 2],
    ],
  },
} satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof pages;

/** Pages and sections in navigation order. */
export const pageList: PageInfo[] = Object.values(pages).sort(
  (a, b) => a.order - b.order,
);

/** Only the pages with their own route (About lives on the home page). */
export const routePages: PageInfo[] = pageList.filter(
  (page) => !page.href.includes("#"),
);
