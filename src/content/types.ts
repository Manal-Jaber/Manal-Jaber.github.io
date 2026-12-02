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

export type Highlight = {
  value: string;
  label: string;
};

export type StoryChapter = {
  /** Short label shown above the paragraph, e.g. "Physics first". */
  kicker: string;
  years: string;
  text: string;
};

export type Skill = {
  label: string;
  /** Brand logo. Leave out for skills without one; a star is shown instead. */
  icon?: IconName;
};

export type SkillGroup = {
  category: string;
  list: Skill[];
};

export type Role = {
  company: string;
  /** What the company does, shown under its name. */
  companyNote?: string;
  role: string;
  start: string;
  end?: string;
  bullets: string[];
};

export type ProjectGroup = "featured" | "3d" | "early";

export type Project = {
  title: string;
  description: string;
  image: ImageData;
  group: ProjectGroup;
  /** How the screenshot fills the card cover. Defaults to "cover". */
  imageFit?: "cover" | "contain";
  /** Small logo shown on the card. */
  logo?: ImageData;
  /** Live URL. Leave out when the project is not online. */
  href?: string;
  /** Source code URL. */
  repo?: string;
  /** Extra links shown as secondary buttons, e.g. a social account. */
  links?: SocialLink[];
  year?: number;
  /** Context, e.g. "Personal project" or "Codi Tech internship". */
  context?: string;
  tags?: string[];
};

export type ResearchItem = {
  title: string;
  context: string;
  years: string;
  topic: string;
  built: string;
  outcome: string;
  tags: string[];
};

export type OutreachItem = {
  title: string;
  org: string;
  years: string;
  text: string;
};

export type Book = {
  title: string;
  /** Title in its original script and language. */
  originalTitle: string;
  lang: string;
  description: string;
  cover: ImageData;
};

export type Bookshop = {
  name: string;
  /** Name in its original script. */
  originalName: string;
  lang: string;
  description: string;
  logo: ImageData;
  links: SocialLink[];
};

export type WritingItem = {
  title: string;
  org: string;
  years: string;
  text: string;
};

export type Degree = {
  degree: string;
  school: string;
  year: string;
};
