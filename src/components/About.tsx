import { Icon } from "@/components/Icon";
import { Section } from "@/components/Section";
import { about } from "@/content/about";

export function About() {
  return (
    <Section id="about" title="About me">
      <ul className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {about.map(({ title, description, details, skills }) => (
          <li
            key={title}
            className="card reveal flex flex-col gap-5 p-6 md:p-8"
          >
            <div className="group">
              <h3 className="font-display text-2xl">
                {title}{" "}
                {/* Typing cursor that blinks while the heading is hovered. */}
                <span
                  aria-hidden="true"
                  className="invisible animate-ticker text-accent group-hover:visible motion-reduce:animate-none"
                >
                  |
                </span>
              </h3>
              <p className="mt-1 text-accent">{description}</p>
            </div>
            <p className="leading-relaxed text-muted">{details}</p>
            {skills && (
              <dl className="flex flex-col gap-5 border-t border-white/10 pt-5">
                {skills.map(({ category, list }) => (
                  <div key={category}>
                    <dt className="mb-3 text-xs uppercase tracking-widest text-muted">
                      {category}
                    </dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {list.map(({ label, icon }) => (
                          <li
                            key={label}
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-raised px-3 py-1.5 text-sm"
                          >
                            <Icon name={icon} className="h-5 w-5" />
                            {label}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
