import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  /** Small mono label above the heading. */
  label?: string;
  title: string;
  /** One-sentence introduction under the heading. */
  lead?: string;
  /** Optional element shown on the right of the heading, such as a link. */
  action?: ReactNode;
  children: ReactNode;
};

export function Section({
  id,
  label,
  title,
  lead,
  action,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 md:py-24">
      <div className="container-page">
        <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <div className="max-w-2xl">
            {label && <p className="label mb-3">{label}</p>}
            <h2
              id={`${id}-title`}
              className="font-display text-4xl font-medium tracking-tight text-ink md:text-5xl"
            >
              {title}
            </h2>
            {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
