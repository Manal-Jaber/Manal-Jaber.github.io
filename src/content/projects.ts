import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Haunted House",
    featured: true,
    tags: ["Three.js"],
    description: "A 3D experience of a haunted house I did on Halloween",
    image: {
      src: "/img/projects/haunted-house.webp",
      alt: "Haunted House screenshot",
      width: 800,
      height: 392,
    },
    href: "https://haunted-house-inky.vercel.app/",
  },
  {
    title: "Spiral Galaxy",
    featured: true,
    tags: ["Three.js"],
    description:
      "A 3D experience of a spiral galaxy I did to combine my passion for astronomy with 3D",
    image: {
      src: "/img/projects/spiral-galaxy.webp",
      alt: "Spiral Galaxy screenshot",
      width: 800,
      height: 526,
    },
    href: "https://spiral-galaxy-tau.vercel.app/",
  },
  {
    title: "Newton Tree",
    featured: true,
    tags: ["Three.js"],
    description: "Get your revenge on Newton for finding gravity",
    image: {
      src: "/img/projects/newton-tree.webp",
      alt: "Newton Tree screenshot",
      width: 800,
      height: 589,
    },
    href: "https://newton-tree.vercel.app/",
  },
  {
    title: "Petstagram",
    imageFit: "contain",
    description:
      "A social platform for animal lovers to share moments and pictures of their pets",
    image: {
      src: "/img/projects/petstagram.webp",
      alt: "Petstagram screenshot",
      width: 355,
      height: 632,
    },
  },
  {
    title: "E-learning",
    description:
      "Online learning platform for students, teachers and administration.",
    image: {
      src: "/img/projects/e-learning.webp",
      alt: "E-learning screenshot",
      width: 800,
      height: 357,
    },
  },
  {
    title: "All Stiches",
    description: "E-commerce website for a crochet store.",
    image: {
      src: "/img/projects/all-stiches.webp",
      alt: "All Stiches screenshot",
      width: 800,
      height: 371,
    },
  },
  {
    title: "Financial Tracker",
    description:
      "Financial application that lets a company manage its expenses and income.",
    image: {
      src: "/img/projects/financial-tracker.webp",
      alt: "Financial Tracker screenshot",
      width: 800,
      height: 360,
    },
  },
  {
    title: "Slaves to Siren",
    description: "Portfolio website for a band called Slaves to Siren.",
    image: {
      src: "/img/projects/slaves-to-sirens.webp",
      alt: "Slaves to Siren screenshot",
      width: 800,
      height: 362,
    },
  },
];
