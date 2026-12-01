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
  /** Live URL. Leave out when the project is not online. */
  href?: string;
};
