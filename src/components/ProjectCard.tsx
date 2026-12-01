import Image from "next/image";
import type { Project } from "@/content/types";

export function ProjectCard({ project }: { project: Project }) {
  const { image, title, description, href } = project;

  const card = (
    <>
      <div className="flex flex-col rounded bg-white px-4 py-1">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-52 w-auto object-scale-down"
        />
      </div>
      <h2 className="text-2xl">{title}</h2>
      <p>{description}</p>
    </>
  );

  // Projects without a live URL are shown as plain cards, not dead links.
  if (!href) return <div className="flex flex-col">{card}</div>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col"
    >
      {card}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
