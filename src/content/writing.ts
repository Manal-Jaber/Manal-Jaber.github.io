import type { Book, Bookshop, WritingItem } from "./types";

export const book: Book = {
  title: "Until the War Ends",
  originalTitle: "ريثما تنتهي الحرب",
  lang: "ar",
  description:
    "A collection of short stories in Arabic, written with nine fellow authors from the seventh cohort of the creative writing workshop at Dar – The Creative Hub.",
  cover: {
    src: "/img/misc/until-the-war-ends.webp",
    alt: "Cover of the book ريثما تنتهي الحرب: an open window over an old town, a wooden chair with a red shawl",
    width: 640,
    height: 919,
  },
};

export const bookshop: Bookshop = {
  name: "Fosoul",
  originalName: "فصول",
  lang: "ar",
  description:
    "I own Fosoul, a bookshop. Its online home is a 3D shop you can walk through, which I built.",
  logo: {
    src: "/img/misc/fosoul-logo.webp",
    alt: "Fosoul logo: a coffee cup with a book page rising like steam",
    width: 256,
    height: 256,
  },
  links: [
    { label: "Visit Fosoul online", href: "https://fosoul.vercel.app/" },
    {
      label: "Fosoul on Instagram",
      href: "https://www.instagram.com/fosoul.lb/",
      icon: "instagram",
    },
  ],
};

export const writing: WritingItem[] = [
  {
    title: "Physics writer and head of physics articles",
    org: "Dope Magazine, Lebanese University",
    years: "2018 – 2021",
    text: "Wrote and edited articles on contemporary physics and led the physics writing team.",
  },
  {
    title: "Science translator",
    org: "I Believe in Science",
    years: "2016 – 2018",
    text: "Translated popular-science physics articles into Arabic for Arabic-speaking readers.",
  },
];
