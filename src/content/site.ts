import { pageList } from "./pages";
import type { ImageData, NavItem, SocialLink } from "./types";

export const site = {
  name: "Manal Jaber",
  fullName: "Manal Jaber-Shehayeb",
  url: "https://manal-jaber.github.io/",
  jobTitle: "Senior Software Engineer",
  description:
    "Manal Jaber-Shehayeb is a senior software engineer who builds immersive 3D web experiences, e-commerce integrations and AI-powered workflows. Physicist, teacher, published author and bookshop owner.",
  twitter: "@ManalJaber94",
  keywords: [
    "Senior Software Engineer",
    "Frontend Engineer",
    "Three.js",
    "React",
    "Next.js",
    "Shopify",
    "Physicist",
    "Lebanon",
  ],
  intro:
    "I build immersive 3D web experiences, e-commerce integrations and AI-powered workflows. Before software, I was a physicist and a teacher. I also own Fosoul, a bookshop.",
  current: {
    role: "Senior Software Engineer",
    company: "Kangaroo Rewards",
  },
  portrait: {
    src: "/img/misc/manal.webp",
    alt: "Portrait of Manal Jaber-Shehayeb",
    width: 900,
    height: 900,
  } satisfies ImageData,
  avatar: {
    src: "/avatars/manal-static.webp",
    alt: "",
    width: 60,
    height: 60,
  } satisfies ImageData,
  /** Animated version of the avatar, shown while the logo is hovered. */
  avatarAnimatedSrc: "/avatars/manal.webp",
  nav: pageList.map(({ label, href }) => ({ label, href })) satisfies NavItem[],
};

/**
 * Contact details shown in the Contact section and the footer.
 * `cv` is optional: put PDFs in `public/cv/` and list them to show
 * download buttons. Do not publish files that include a phone number.
 */
export const contact: {
  intro: string;
  email?: string;
  cv?: { label: string; href: string }[];
  social: SocialLink[];
} = {
  intro: "If something here made you curious, write to me.",
  email: "manal.jaber.dev@gmail.com",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/Manal-Jaber",
      icon: "github",
    },
    { label: "X", href: "https://x.com/ManalJaber94", icon: "x" },
  ],
};
