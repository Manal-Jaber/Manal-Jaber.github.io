import type { Degree, Highlight, SkillGroup, StoryChapter } from "./types";

export const highlights: Highlight[] = [
  { value: "6+", label: "years building for the web" },
  { value: "5", label: "brand launches at VML" },
  { value: "300+", label: "planetarium visitors taught" },
  { value: "2×", label: "national 3rd places coached" },
  { value: "1", label: "published book" },
  { value: "1", label: "bookshop of my own" },
];

export const story: StoryChapter[] = [
  {
    kicker: "Physics first",
    years: "2012 – 2020",
    text: "I studied physics at the Lebanese University, finishing a Master's in Subatomic and Nuclear Physics, then did cosmology research on Big Bang nucleosynthesis and modified gravity.",
  },
  {
    kicker: "Then teaching",
    years: "2016 – 2023",
    text: "I taught physics and math, was a Teach for Lebanon fellow, and ran planetarium shows and stargazing nights at The Cosmic Dome.",
  },
  {
    kicker: "Now software",
    years: "2020 – now",
    text: "I moved into engineering in 2020 and now work as a Senior Software Engineer at Kangaroo Rewards. I also own Fosoul, a bookshop. The thread through it all: curiosity, and making hard things visible.",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    list: [
      { label: "TypeScript", icon: "typescript" },
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "next" },
      { label: "Vue", icon: "vue" },
      { label: "Nuxt", icon: "nuxt" },
      { label: "Angular", icon: "angular" },
      { label: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    category: "3D and motion",
    list: [
      { label: "Three.js", icon: "threejs" },
      { label: "GSAP", icon: "gsap" },
      { label: "Framer Motion", icon: "framer" },
      { label: "Blender", icon: "blender" },
    ],
  },
  {
    category: "E-commerce",
    list: [
      { label: "Shopify apps", icon: "shopify" },
      { label: "Liquid", icon: "shopify" },
      { label: "WooCommerce", icon: "woocommerce" },
      { label: "WordPress", icon: "wordpress" },
    ],
  },
  {
    category: "AI and automation",
    list: [
      { label: "Custom AI agents" },
      { label: "LLM workflows" },
      { label: "Generative AI" },
    ],
  },
  {
    category: "Backend",
    list: [
      { label: "Node.js", icon: "node" },
      { label: "PHP", icon: "php" },
      { label: "Laravel", icon: "laravel" },
      { label: "Python", icon: "python" },
      { label: "GraphQL", icon: "graphql" },
    ],
  },
  {
    category: "Data and ML",
    list: [
      { label: "TensorFlow", icon: "tensorflow" },
      { label: "scikit-learn", icon: "scikitlearn" },
      { label: "Pandas", icon: "pandas" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    category: "Testing",
    list: [{ label: "Cypress", icon: "cypress" }, { label: "Protractor" }],
  },
];

export const education: Degree[] = [
  {
    degree: "BS in Computer Science (final year)",
    school: "Lebanese University",
    year: "in progress",
  },
  {
    degree: "BBA in Business Computer",
    school: "Lebanese University",
    year: "2018",
  },
  {
    degree: "BS in General Physics and MS in Subatomic and Nuclear Physics",
    school: "Lebanese University",
    year: "2016",
  },
];

export const awards: string[] = [
  "Hult Prize Lebanon semifinalist, clean-energy social enterprise (2018)",
];
