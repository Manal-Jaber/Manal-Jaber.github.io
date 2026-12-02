import Image from "next/image";
import { site } from "@/content/site";

/**
 * The real photo, untinted, in an arched window frame. The arch echoes the
 * window on the book cover (see THEME.md).
 */
export function Portrait({ className = "" }: { className?: string }) {
  const { portrait } = site;
  return (
    <figure className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-t-full bg-brand/25 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-t-full border border-ink/15 bg-raised p-2">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          priority
          sizes="(min-width: 1024px) 380px, 80vw"
          className="aspect-[4/5] w-full rounded-t-full object-cover object-top"
        />
      </div>
    </figure>
  );
}
