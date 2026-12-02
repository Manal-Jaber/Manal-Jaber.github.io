import { Constellation } from "@/components/Constellation";
import type { PageInfo } from "@/content/pages";

/** Page name, question, title and lead: the top of every inner page. */
export function PageHeader({
  page,
  headingAs: Heading = "h1",
  id,
}: {
  page: PageInfo;
  /** "h2" when the header introduces a section of the home page. */
  headingAs?: "h1" | "h2";
  id?: string;
}) {
  return (
    <header className="container-page grid items-end gap-8 pb-12 pt-16 md:grid-cols-[1fr_auto] md:pb-16 md:pt-24">
      <div className="max-w-3xl">
        <p className="label">{page.label}</p>
        <p className="mt-6 font-voice text-xl text-muted md:text-2xl">
          {page.question}
        </p>
        <Heading
          id={id}
          className="mt-3 font-display text-5xl font-medium tracking-tight text-ink md:text-6xl"
        >
          {page.title}
        </Heading>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {page.lead}
        </p>
      </div>
      <Constellation
        stars={page.stars}
        lines={page.lines}
        transitionName={`constellation-${page.order}`}
        className="hidden w-48 md:block"
      />
    </header>
  );
}
