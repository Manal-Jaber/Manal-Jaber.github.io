import Image from "next/image";
import type { Project } from "@/content/types";

const externalLink = { target: "_blank", rel: "noopener noreferrer" };

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 11l6-6M6 5h5v5" />
    </svg>
  );
}

type ProjectCardProps = {
  project: Project;
  /** Heading level for the title: "h2" on /projects, "h3" inside a home section. */
  headingAs?: "h2" | "h3";
  /** Load the cover immediately instead of when it scrolls near the viewport. */
  eager?: boolean;
};

export function ProjectCard({
  project,
  headingAs: Heading = "h3",
  eager = false,
}: ProjectCardProps) {
  const {
    image,
    imageFit,
    title,
    description,
    href,
    repo,
    year,
    tags,
    context,
  } = project;

  return (
    <article className="card spotlight reveal group relative flex h-full flex-col overflow-hidden transition duration-300 focus-within:border-accent/60 hover:-translate-y-1 hover:border-accent/60 motion-reduce:transform-none">
      <div className="relative aspect-[16/10] bg-raised">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className={
            imageFit === "contain"
              ? "object-contain p-3"
              : "object-cover object-top"
          }
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <Heading className="font-display text-xl text-ink">{title}</Heading>
          {year && <span className="text-sm text-faint">{year}</span>}
        </div>
        {context && <p className="label">{context}</p>}
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        {tags && (
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-raised px-2.5 py-0.5 text-xs text-faint"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {(href || repo) && (
          <div className="mt-auto flex gap-5 pt-2 text-sm font-medium">
            {href && (
              <a
                href={href}
                {...externalLink}
                // The pseudo-element stretches this link over the whole card.
                className="inline-flex items-center gap-1 text-accent after:absolute after:inset-0 hover:underline"
              >
                Live <Arrow />
                <span className="sr-only">: {title} (opens in a new tab)</span>
              </a>
            )}
            {repo && (
              <a
                href={repo}
                {...externalLink}
                className="relative z-10 inline-flex items-center gap-1 text-accent hover:underline"
              >
                Code <Arrow />
                <span className="sr-only">: {title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
