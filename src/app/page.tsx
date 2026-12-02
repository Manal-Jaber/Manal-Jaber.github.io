import Link from "next/link";
import { About } from "@/components/About";
import { ConstellationCard } from "@/components/ConstellationCard";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Hero } from "@/components/Hero";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pages, routePages } from "@/content/pages";
import { projects } from "@/content/projects";
import { PageTransition } from "@/components/PageTransition";

export default function Page() {
  const featured = projects.find((p) => p.group === "featured");
  return (
    <PageTransition>
      <Hero />

      <section id="about" aria-labelledby="about-title">
        <PageHeader page={pages.about} headingAs="h2" id="about-title" />
        <About />
      </section>

      {featured && (
        <Section
          id="featured"
          label="Latest"
          title="Now building"
          action={
            <Link href="/projects/" className="text-accent hover:underline">
              All projects →
            </Link>
          }
        >
          <FeaturedProject project={featured} />
        </Section>
      )}

      <Section
        id="explore"
        label="Explore"
        title="Ask me anything"
        lead="Each page answers one question about me. Pick one."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {routePages.map((page) => (
            <li key={page.href}>
              <ConstellationCard page={page} />
            </li>
          ))}
        </ul>
      </Section>
    </PageTransition>
  );
}
