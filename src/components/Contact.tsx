import { Icon } from "@/components/Icon";
import { Section } from "@/components/Section";
import { contact } from "@/content/site";

export function Contact() {
  const { intro, email, cv, social } = contact;
  return (
    <Section id="contact" title="Get in touch">
      <div className="card reveal flex flex-col items-start gap-6 p-6 md:p-10">
        <p className="max-w-xl text-lg text-muted">{intro}</p>
        <ul className="flex flex-wrap gap-3">
          {email && (
            <li>
              <a href={`mailto:${email}`} className="btn btn-primary">
                Email me
              </a>
            </li>
          )}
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
          {cv && (
            <li>
              <a href={cv} download className="btn btn-secondary">
                Download CV
              </a>
            </li>
          )}
        </ul>
      </div>
    </Section>
  );
}
