import { research } from "@/content/research";

/** Research written as an observation log (see THEME.md). */
export function Research() {
  return (
    <ol className="container-page grid gap-6 pb-24 md:grid-cols-2">
      {research.map(
        ({ title, context, years, topic, built, outcome, tags }, i) => (
          <li
            key={title}
            className="card grid-paper spotlight reveal flex flex-col gap-5 p-6 md:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-dashed border-white/15 pb-3">
              <span className="label">
                Obs. {String(i + 1).padStart(2, "0")}
              </span>
              <span className="label">{years}</span>
            </div>
            <div>
              <h2 className="font-display text-2xl text-ink">{title}</h2>
              <p className="mt-1 text-sm text-faint">{context}</p>
            </div>
            <dl className="grid gap-3 text-[0.95rem] leading-relaxed sm:grid-cols-[7rem_1fr]">
              {[
                ["Question", topic],
                ["Instrument", built],
                ["Finding", outcome],
              ].map(([term, text]) => (
                <div key={term} className="contents">
                  <dt className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-faint sm:pt-1">
                    {term}
                  </dt>
                  <dd className="text-muted">{text}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-auto flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-faint"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ol>
  );
}
