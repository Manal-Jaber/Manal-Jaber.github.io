import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/content/types";

type ProjectGridProps = {
  projects: Project[];
  headingAs?: "h2" | "h3";
  /** Load the first row of covers immediately. Use when the grid is the top of the page. */
  eagerFirstRow?: boolean;
};

export function ProjectGrid({
  projects,
  headingAs,
  eagerFirstRow = false,
}: ProjectGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.title}>
          <ProjectCard
            project={project}
            headingAs={headingAs}
            // The first row is usually on screen at load: do not lazy-load it.
            eager={eagerFirstRow && index < 3}
          />
        </li>
      ))}
    </ul>
  );
}
