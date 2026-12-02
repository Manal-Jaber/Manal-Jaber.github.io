import { Star } from "@/components/Star";
import { clients, experience } from "@/content/experience";

/** Jobs as a star chart: a dashed path, one star per role. */
export function Experience() {
  return (
    <div className="container-page pb-24">
      <ol className="relative">
        <div
          aria-hidden="true"
          className="draw-line absolute bottom-2 left-[11px] top-2 border-l border-dashed border-accent/40 md:left-[calc(11rem+11px)]"
        />
        {experience.map(
          ({ company, companyNote, role, start, end, bullets }) => {
            const current = !end;
            return (
              <li
                key={company}
                className="reveal relative grid gap-2 pb-14 pl-10 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0"
              >
                <p className="label md:pr-8 md:pt-2 md:text-right">
                  {start} – {end ?? "now"}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center md:left-44"
                >
                  {current && (
                    <span className="absolute h-6 w-6 animate-pulse-ring rounded-full bg-star/40 motion-reduce:animate-none" />
                  )}
                  <Star
                    className={`relative h-5 w-5 ${current ? "text-star" : "text-ink/70"}`}
                  />
                </span>
                <div className="card spotlight p-6 md:ml-4">
                  <h2 className="font-display text-2xl text-ink">{role}</h2>
                  <p className="mt-1 text-muted">{company}</p>
                  {companyNote && (
                    <p className="text-sm text-faint">{companyNote}</p>
                  )}
                  <ul className="mt-4 flex flex-col gap-2 leading-relaxed text-muted">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <Star className="mt-2 h-2.5 w-2.5 shrink-0 text-faint" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          },
        )}
      </ol>

      <section
        aria-labelledby="launches"
        className="reveal mt-20 rounded-2xl border border-white/10 bg-surface/60 px-6 py-8"
      >
        <h2 id="launches" className="label">
          Brand launches I contributed to at VML
        </h2>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3 font-display text-3xl text-ink/70">
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
