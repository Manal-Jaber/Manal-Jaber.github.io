import type { IconName } from "./icons";

export type ImageData = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon?: IconName;
};

export type Skill = {
  label: string;
  icon: IconName;
};

export type SkillGroup = {
  category: string;
  list: Skill[];
};

export type AboutSection = {
  title: string;
  description: string;
  details: string;
  skills?: SkillGroup[];
};

export type Project = {
  title: string;
  description: string;
  image: ImageData;
  /** How the screenshot fills the card cover. Defaults to "cover". */
  imageFit?: "cover" | "contain";
  /** Live URL. Leave out when the project is not online. */
  href?: string;
  /** Source code URL. */
  repo?: string;
  year?: number;
  tags?: string[];
  /** Featured projects are shown on the home page. */
  featured?: boolean;
};
