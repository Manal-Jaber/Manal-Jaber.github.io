import { Icon } from "@/components/Icon";
import { contact, site } from "@/content/site";

/** The contact page, written like the start of a message to Manal. */
export function Contact() {
  const { intro, email, cv, social } = contact;
  return (
    <div className="container-page pb-24">
      <div className="reveal relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-surface p-8 md:p-14">
        {/* Radar pulse: a signal going out. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64"
        >
          {[0, 0.8, 1.6].map((delay) => (
            <span
              key={delay}
              className="absolute inset-0 animate-pulse-ring rounded-full border border-star/40 motion-reduce:hidden"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
          <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star" />
        </div>

        <p className="relative font-voice text-2xl text-ink">
          Dear {site.name.split(" ")[0]},
        </p>
        <p className="relative mt-4 max-w-xl text-lg leading-relaxed text-muted">
          {intro}
        </p>
        {email && (
          <a
            href={`mailto:${email}`}
            className="relative mt-8 inline-block break-all font-display text-3xl text-ink underline decoration-accent/40 decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-4xl"
          >
            {email}
          </a>
        )}
        <ul className="relative mt-10 flex flex-wrap gap-3">
          {social.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer me"
                className="btn btn-secondary"
              >
                {icon && <Icon name={icon} className="h-4 w-4" />}
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
          {cv?.map(({ label, href }) => (
            <li key={href}>
              <a href={href} download className="btn btn-secondary">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
