import Image from "next/image";
import { Icon } from "@/components/Icon";
import type { Project } from "@/content/types";

/** Wide card for the lead project. */
export function FeaturedProject({
  project,
  headingAs: Heading = "h3",
}: {
  project: Project;
  /** "h2" when the card sits directly under the page h1. */
  headingAs?: "h2" | "h3";
}) {
  const { title, description, image, logo, href, links, year, context, tags } =
    project;
  return (
    <article className="card spotlight reveal group relative grid overflow-hidden rounded-3xl lg:grid-cols-[1.4fr_1fr]">
      <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface/80" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
        <div className="flex items-center gap-4">
          {logo && (
            <Image
              src={logo.src}
              alt={logo.alt}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full"
            />
          )}
          <div>
            <p className="label">Featured · {year}</p>
            <Heading className="font-display text-4xl text-ink">
              {title}
            </Heading>
          </div>
        </div>
        <p className="text-lg leading-relaxed text-muted">{description}</p>
        {(context || tags) && (
          <ul className="flex flex-wrap gap-2 text-sm">
            {context && (
              <li className="rounded-full bg-raised px-3 py-1 text-faint">
                {context}
              </li>
            )}
            {tags?.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-raised px-3 py-1 text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 flex flex-wrap gap-3">
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              // The pseudo-element makes the whole card open the project.
              className="btn btn-primary after:absolute after:inset-0"
            >
              Visit {title} ↗
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {links?.map(({ label, href: url, icon }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              // Sits above the card-wide link so it stays clickable.
              className="btn btn-secondary relative z-10"
            >
              {icon && <Icon name={icon} className="h-4 w-4" />}
              {label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
