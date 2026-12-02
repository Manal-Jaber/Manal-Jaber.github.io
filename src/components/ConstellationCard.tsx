import Link from "next/link";
import { Constellation } from "@/components/Constellation";
import type { PageInfo } from "@/content/pages";

/** Home-page card that leads to one page. The whole card is the link. */
export function ConstellationCard({ page }: { page: PageInfo }) {
  return (
    <Link
      href={page.href}
      className="card spotlight reveal group relative flex h-full flex-col gap-5 overflow-hidden p-6 transition duration-200 hover:-translate-y-1 hover:border-accent/40 motion-reduce:transform-none"
    >
      <span aria-hidden="true" className="shooting-star" />
      <div className="flex justify-end">
        <span
          aria-hidden="true"
          className="text-faint transition-colors group-hover:text-accent"
        >
          →
        </span>
      </div>
      <Constellation
        stars={page.stars}
        lines={page.lines}
        variant="card"
        transitionName={`constellation-${page.order}`}
        className="h-24"
      />
      <div className="mt-auto">
        <p className="font-voice text-base text-muted">{page.question}</p>
        <h3 className="mt-1 font-display text-2xl text-ink">{page.label}</h3>
      </div>
    </Link>
  );
}
