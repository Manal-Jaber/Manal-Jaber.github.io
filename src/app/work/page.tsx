import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Manal Jaber-Shehayeb: 3D experiences built with Three.js, web apps and websites.",
  alternates: { canonical: "/work/" },
};

export default function Page() {
  return (
    <div className="container-page py-12 md:py-20">
      <h1 className="mb-8 font-display text-3xl md:mb-12 md:text-4xl">
        Check my latest projects
      </h1>
      <ProjectGrid projects={projects} headingAs="h2" eagerFirstRow />
    </div>
  );
}
