import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  /** Optional element shown on the right of the heading, such as a link. */
  action?: ReactNode;
  children: ReactNode;
};

export function Section({ id, title, action, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-20">
      <div className="container-page">
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
          <h2 id={`${id}-title`} className="font-display text-3xl md:text-4xl">
            {title}
          </h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
