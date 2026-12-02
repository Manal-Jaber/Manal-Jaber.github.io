import { Portrait } from "@/components/Portrait";
import { Star } from "@/components/Star";
import { Toolbox } from "@/components/Toolbox";
import { awards, education, highlights, story } from "@/content/about";

export function About() {
  return (
    <div className="container-page flex flex-col gap-20 pb-24">
      {/* Photo beside the story, told as three chapters along a path. */}
      <section
        aria-label="My story"
        className="grid items-start gap-12 lg:grid-cols-[380px_1fr]"
      >
        <Portrait className="mx-auto w-full max-w-[380px]" />
        <ol className="relative flex flex-col gap-10 border-l border-dashed border-accent/30 pl-8">
          {story.map(({ kicker, years, text }) => (
            <li key={kicker} className="reveal relative">
              <Star className="absolute -left-[41px] top-1 h-4 w-4 text-star" />
              <p className="label">{years}</p>
              <h3 className="mt-2 font-display text-3xl text-ink">{kicker}</h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Field notes: the numbers, written like a log. */}
      <section aria-labelledby="field-notes">
        <h3 id="field-notes" className="label mb-6">
          Field notes
        </h3>
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
          {highlights.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col gap-1 bg-surface px-5 py-6"
            >
              <dt className="order-2 text-sm text-faint">{label}</dt>
              <dd className="order-1 font-display text-4xl text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-label="Skills and education"
        className="grid gap-6 lg:grid-cols-[1.6fr_1fr]"
      >
        <div className="card spotlight reveal p-6 md:p-8">
          <h3 className="font-display text-2xl text-ink">Toolbox</h3>
          <div className="mt-6">
            <Toolbox />
          </div>
        </div>

        <div className="card spotlight reveal flex flex-col gap-6 p-6 md:p-8">
          <div>
            <h3 className="font-display text-2xl text-ink">Education</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {education.map(({ degree, school, year }) => (
                <li key={degree}>
                  <p className="text-ink">{degree}</p>
                  <p className="text-sm text-faint">
                    {school} · {year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-white/10 pt-6">
            <h3 className="font-display text-2xl text-ink">Awards</h3>
            <ul className="mt-4 flex flex-col gap-2 text-muted">
              {awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
