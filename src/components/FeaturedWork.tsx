import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Section } from "@/components/Section";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  const featured = projects.filter((project) => project.featured);
  return (
    <Section
      id="work"
      title="Featured work"
      action={
        <Link href="/work/" className="text-accent hover:underline">
          All {projects.length} projects →
        </Link>
      }
    >
      <ProjectGrid projects={featured} />
    </Section>
  );
}
