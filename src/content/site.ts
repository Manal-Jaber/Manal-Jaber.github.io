import type { ImageData, NavItem } from "./types";

export const site = {
  name: "Manal Jaber",
  fullName: "Manal Jaber-Shehayeb",
  url: "https://manal-jaber.github.io/",
  description: "Manal Jaber-Shehayeb Portfolio",
  twitter: "@ManalJaber94",
  keywords: [
    "Software Engineer",
    "Product Manager",
    "Project Manager",
    "Data Scientist",
    "Computer Scientist",
  ],
  avatar: {
    src: "/avatars/manal-static.webp",
    alt: "",
    width: 60,
    height: 60,
  } satisfies ImageData,
  /** Animated version of the avatar, shown while the logo is hovered. */
  avatarAnimatedSrc: "/avatars/manal.webp",
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work/" },
  ] satisfies NavItem[],
};
