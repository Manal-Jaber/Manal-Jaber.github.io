import type { ImageData, NavItem, SocialLink } from "./types";

export const site = {
  name: "Manal Jaber",
  fullName: "Manal Jaber-Shehayeb",
  url: "https://manal-jaber.github.io/",
  jobTitle: "Frontend Software Engineer",
  description:
    "Portfolio of Manal Jaber-Shehayeb, a frontend software engineer and physicist. Projects built with React, Next.js and Three.js.",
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
    { label: "About", href: "/#about" },
    { label: "Work", href: "/work/" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
};

/**
 * Contact details shown in the Contact section and the footer.
 * `email` and `cv` are optional: set them to show the matching buttons.
 * Put the CV file in `public/` and use its path, for example "/cv.pdf".
 */
export const contact: {
  intro: string;
  email?: string;
  cv?: string;
  social: SocialLink[];
} = {
  intro: "Want to work together, or just say hello? Find me here.",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/Manal-Jaber",
      icon: "github",
    },
    { label: "X", href: "https://x.com/ManalJaber94", icon: "x" },
  ],
};
