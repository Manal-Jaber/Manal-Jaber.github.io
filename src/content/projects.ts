import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Haunted House",
    featured: true,
    tags: ["Three.js"],
    description: "A 3d experience of a haunted house I did on Halloween",
    image: {
      src: "/img/projects/haunted-house.png",
      alt: "Haunted House screenshot",
      width: 1919,
      height: 941,
    },
    href: "https://haunted-house-inky.vercel.app/",
  },
  {
    title: "Spiral Galaxy",
    featured: true,
    tags: ["Three.js"],
    description:
      "A 3d experience of a spiral galaxy I did to combine my passion for astronomy with 3d",
    image: {
      src: "/img/projects/spiral-galaxy.png",
      alt: "Spiral Galaxy screenshot",
      width: 1105,
      height: 727,
    },
    href: "https://spiral-galaxy-tau.vercel.app/",
  },
  {
    title: "Newton Tree",
    featured: true,
    tags: ["Three.js"],
    description: "Get your revenge on Newton for finding gravity",
    image: {
      src: "/img/projects/newton-tree.png",
      alt: "Newton Tree screenshot",
      width: 1280,
      height: 943,
    },
    href: "https://newton-tree.vercel.app/",
  },
  {
    title: "Petstagram",
    imageFit: "contain",
    description:
      "Animals lovers social platform to share moments and pics of their pets",
    image: {
      src: "/img/projects/petstagram.png",
      alt: "Petstagram screenshot",
      width: 355,
      height: 632,
    },
  },
  {
    title: "E-learning",
    description:
      "Online Learning Platform for students, teachers, and administration.",
    image: {
      src: "/img/projects/e-learning.png",
      alt: "E-learning screenshot",
      width: 1343,
      height: 600,
    },
  },
  {
    title: "All Stiches",
    description: "E-commerce website for a Crouchet Store.",
    image: {
      src: "/img/projects/all-stiches.png",
      alt: "All Stiches screenshot",
      width: 1347,
      height: 625,
    },
  },
  {
    title: "Financial Tracker",
    description:
      "Financial Application that allows the company to manage its expenses and incomes.",
    image: {
      src: "/img/projects/financial-tracker.png",
      alt: "Financial Tracker screenshot",
      width: 1357,
      height: 610,
    },
  },
  {
    title: "Slaves to Siren",
    description: "Portfolio website for a Musical Band called Slaves To Siren.",
    image: {
      src: "/img/projects/slaves-to-sirens.png",
      alt: "Slaves to Siren screenshot",
      width: 1347,
      height: 625,
    },
  },
];
