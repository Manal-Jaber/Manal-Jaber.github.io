import type { AboutSection } from "./types";

export const about: AboutSection[] = [
  {
    title: "I am a Software Engineer.",
    description:
      "In the meantime, I am working as a Frontend Software Engineer at VML",
    details:
      "I have been working as a frontend developer for the last 4 years where I build high quality interactive web applications. I have also worked as a Full Stack developer and built a few systems, some desktop and mobile apps. I aim to learn, grow my skills and build good relations.",
    skills: [
      {
        category: "Structure",
        list: [
          { label: "HTML", icon: "html" },
          { label: "CSS", icon: "css" },
          { label: "Bootstrap", icon: "bootstrap" },
          { label: "Tailwind", icon: "tailwind" },
          { label: "Material UI", icon: "mui" },
        ],
      },
      {
        category: "Frontend",
        list: [
          { label: "jQuery", icon: "jquery" },
          { label: "JavaScript", icon: "javascript" },
          { label: "Angular", icon: "angular" },
          { label: "React", icon: "react" },
          { label: "Next", icon: "next" },
        ],
      },
      {
        category: "Animation",
        list: [{ label: "Three.js", icon: "threejs" }],
      },
    ],
  },
  {
    title: "I am a Physicist.",
    description:
      "I used to teach Math and Physics and do some research in Physics",
    details:
      "I have a Master's in Nuclear and Subatomic Physics after which I taught several years in different schools and institutions. I also did some Cosmology research afterwards.",
  },
];
