import type { Metadata } from "next";
import { FeaturedProject } from "@/components/FeaturedProject";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import { pages } from "@/content/pages";
import { projects } from "@/content/projects";
import { PageTransition } from "@/components/PageTransition";

const page = pages.projects;

export const metadata: Metadata = {
  title: page.label,
  description:
    "Projects by Manal Jaber-Shehayeb: Fosoul, 3D experiments built with Three.js, and earlier web apps and websites.",
  alternates: { canonical: page.href },
};

export default function Page() {
  const featured = projects.filter((p) => p.group === "featured");
  const groups = [
    {
      title: "3D experiments",
      lead: "Personal projects with Three.js.",
      items: projects.filter((p) => p.group === "3d"),
    },
    {
      title: "Earlier projects",
      lead: "Full-stack projects from my Codi Tech internship.",
      items: projects.filter((p) => p.group === "early"),
    },
  ];
  return (
    <PageTransition>
      <PageHeader page={page} />
      <div className="container-page pb-24">
        <div className="flex flex-col gap-6">
          {featured.map((project) => (
            <FeaturedProject
              key={project.title}
              project={project}
              headingAs="h2"
            />
          ))}
        </div>
        {groups.map(({ title, lead, items }, i) => (
          <section key={title} className="mt-20" aria-labelledby={`group-${i}`}>
            <h2 id={`group-${i}`} className="font-display text-3xl text-ink">
              {title}
            </h2>
            <p className="mb-8 mt-2 text-muted">{lead}</p>
            <ProjectGrid
              projects={items}
              headingAs="h3"
              eagerFirstRow={i === 0}
            />
          </section>
        ))}
      </div>
    </PageTransition>
  );
}
