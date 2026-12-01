import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Work" };

export default function Page() {
  return (
    <div className="relative mx-auto mt-12 w-3/4 touch-auto pb-12">
      <h1 className="mb-8 text-3xl">Check my latest projects</h1>
      <ul className="grid grid-cols-3 gap-14">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
