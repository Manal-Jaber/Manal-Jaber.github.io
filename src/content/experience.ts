import type { Role } from "./types";

export const experience: Role[] = [
  {
    company: "Kangaroo Rewards",
    companyNote: "Loyalty program platform",
    role: "Senior Software Engineer",
    start: "Apr 2025",
    bullets: [
      "Build Shopify extensions and WooCommerce plugins that bring the loyalty engine into merchants' storefronts.",
      "Shipped native integrations with Shopify and Amazon that opened the platform to new merchants.",
      "Designed gamification features such as Spin to Win and prize draws, plus tiers, rewards and live geo-targeted campaigns.",
      "Integrated AI recommendations and generative A/B testing for campaign content, and used AI agents to speed up a Vue 2 to Nuxt migration.",
    ],
  },
  {
    company: "VML",
    companyNote:
      "Global marketing agency (formerly Wunderman Thompson / Mirum)",
    role: "Software Engineer",
    start: "Apr 2021",
    end: "Mar 2025",
    bullets: [
      "Led projects from estimate to launch with teams of 4–5, delivering more than 50% faster.",
      "Introduced Three.js to the team's work: 3D carousels, 3D models and immersive experiences.",
      "Built an AI-agent website on a custom GPT, an internal Next.js component library, and Cypress test automation.",
      "Contributed to launches for Aldar, ATLP, FAB, NewMurabba and SNB.",
    ],
  },
  {
    company: "Institute of Learning Organizations",
    role: "Software Developer",
    start: "Nov 2020",
    end: "May 2021",
    bullets: [
      "Built website features in Laravel Blade, and automated report generation in Python, cutting the work by over 90%.",
    ],
  },
  {
    company: "Zaka AI · Park Innovation · Codi Tech",
    role: "Internships",
    start: "Jul 2020",
    end: "Jun 2022",
    bullets: [
      "Machine learning at Zaka AI: trained and deployed a Transformer model to translate series subtitles.",
      "Android development and software QA at Park Innovation; full-stack development at Codi Tech.",
    ],
  },
];

/** Client brands from VML launches, shown as a row on the home page. */
export const clients = ["Aldar", "ATLP", "FAB", "NewMurabba", "SNB"];
