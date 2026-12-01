import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/content/types";

type ProjectGridProps = {
  projects: Project[];
  headingAs?: "h2" | "h3";
};

export function ProjectGrid({ projects, headingAs }: ProjectGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.title}>
          <ProjectCard project={project} headingAs={headingAs} />
        </li>
      ))}
    </ul>
  );
}
