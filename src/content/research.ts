import type { OutreachItem, ResearchItem } from "./types";

export const research: ResearchItem[] = [
  {
    title: "Alternative Big Bang Nucleosynthesis",
    context: "Research with Dr. Ziad Sakr, Lebanese University",
    years: "2018 – 2020",
    topic:
      "How alternative cosmological models change the light elements made in the early universe.",
    built:
      "A Python program that compares large observational survey data against theoretical predictions.",
    outcome:
      "A faster, more rigorous way to test non-standard models against observation.",
    tags: ["Python", "Cosmology"],
  },
  {
    title: "Modified Gravity Cosmology",
    context: "Research with Dr. Ziad Sakr, Lebanese University",
    years: "2018 – 2020",
    topic:
      "Whether modified gravity, rather than dark energy, can explain how cosmic structure forms.",
    built:
      "Large N-body simulations in Gadget, varying the gravitational model.",
    outcome:
      "Comparative datasets that benchmark theories of gravity against observation.",
    tags: ["Gadget", "N-body simulation"],
  },
  {
    title: "One Pion Exchange in Nuclear Matter",
    context: "Master's dissertation, Subatomic Physics",
    years: "2016",
    topic:
      "Energy corrections for dense nucleon systems, needed to describe neutron star matter.",
    built:
      "Analytical first- and second-order derivations, and a Python simulation over the interaction parameters.",
    outcome:
      "Excellent agreement with ab-initio benchmarks for neutron star matter.",
    tags: ["Python", "Nuclear physics"],
  },
  {
    title: "Light Dispersion in a Prism",
    context: "Master's project, Fundamental Physics",
    years: "2015",
    topic:
      "How light bends and splits in a medium with a varying refractive index.",
    built:
      "An interactive Java simulation of reflection, refraction and dispersion.",
    outcome: "A teaching tool that makes the behaviour of light visible.",
    tags: ["Java", "Optics"],
  },
  {
    title: "Indoor Positioning System",
    context: "Graduation project, Business Computer",
    years: "2018",
    topic:
      "Navigation indoors, in malls, hospitals and universities, where GPS does not reach.",
    built:
      "A Bluetooth-beacon positioning system and a working prototype in Java.",
    outcome: "Real-time location inside complex indoor layouts.",
    tags: ["Java", "Bluetooth"],
  },
];

export const outreach: OutreachItem[] = [
  {
    title: "Teach for Lebanon fellow",
    org: "Teach for Lebanon",
    years: "2017 – 2019",
    text: "Taught Syrian refugee students and coached two student teams to 3rd place in the National Science Competition, with projects on black hole radiation and clean energy.",
  },
  {
    title: "Astronomy instructor",
    org: "The Cosmic Dome",
    years: "2017 – 2019",
    text: "Presented planetarium shows to more than 300 students and visitors, and led telescope sky tours on stargazing nights.",
  },
  {
    title: "Physics Guru",
    org: "YouTube",
    years: "2020",
    text: "Published physics lessons on YouTube for students learning remotely during the COVID-19 lockdown.",
  },
  {
    title: "Physics and math teacher",
    org: "Schools across Lebanon",
    years: "2016 – 2022",
    text: "Taught physics and math from elementary to secondary level, and led the technology curriculum at Irfan School.",
  },
  {
    title: "Trainer",
    org: "Farah Social Foundation",
    years: "2023",
    text: "Trained high-school students in financial literacy and mentored community projects on inclusion and social entrepreneurship.",
  },
];
