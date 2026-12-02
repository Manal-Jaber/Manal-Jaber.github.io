import { Icon } from "@/components/Icon";
import { contact } from "@/content/site";

/** Icon-only social links, used in the footer. */
export function SocialLinks() {
  return (
    <ul className="flex items-center gap-4">
      {contact.social.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${label} (opens in a new tab)`}
            className="block text-muted transition-colors hover:text-accent"
          >
            {icon ? <Icon name={icon} className="h-5 w-5" /> : label}
          </a>
        </li>
      ))}
    </ul>
  );
}
