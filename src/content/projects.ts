import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Fosoul",
    group: "featured",
    year: 2026,
    context: "My bookshop",
    description:
      "Fosoul is the bookshop I own, and this is its home online: a 3D shop you walk through in the browser, browsing shelves by genre and stopping at the featured and best-seller tables.",
    image: {
      src: "/img/projects/fosoul.webp",
      alt: "Fosoul: a character standing in a 3D bookshop with genre shelves and book tables",
      width: 1200,
      height: 578,
    },
    logo: {
      src: "/img/misc/fosoul-logo.webp",
      alt: "Fosoul logo",
      width: 256,
      height: 256,
    },
    href: "https://fosoul.vercel.app/",
    links: [
      {
        label: "Fosoul on Instagram",
        href: "https://www.instagram.com/fosoul.lb/",
        icon: "instagram",
      },
    ],
  },
  {
    title: "Haunted House",
    group: "3d",
    context: "Personal project",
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
    group: "3d",
    context: "Personal project",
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
    group: "3d",
    context: "Personal project",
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
    group: "early",
    context: "Codi Tech internship",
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
    group: "early",
    context: "Codi Tech internship",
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
    group: "early",
    context: "Codi Tech internship",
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
    group: "early",
    context: "Codi Tech internship",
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
    group: "early",
    context: "Codi Tech internship",
    description: "Portfolio website for a band called Slaves to Siren.",
    image: {
      src: "/img/projects/slaves-to-sirens.webp",
      alt: "Slaves to Siren screenshot",
      width: 800,
      height: 362,
    },
  },
];
