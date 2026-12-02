import Link from "next/link";
import { Constellation } from "@/components/Constellation";
import { SocialLinks } from "@/components/SocialLinks";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface/80">
      <div className="container-page flex flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:text-left">
        <Link
          href={pages.contact.href}
          className="group flex items-center gap-5"
        >
          <Constellation
            stars={pages.contact.stars}
            lines={pages.contact.lines}
            className="hidden h-12 w-20 sm:block"
          />
          <span>
            <span className="block font-voice text-xl text-ink">
              {pages.contact.question}
            </span>
            <span className="text-sm text-accent group-hover:underline">
              Write to me →
            </span>
          </span>
        </Link>
        <SocialLinks />
      </div>
      <div className="container-page flex flex-col items-center gap-4 border-t border-white/5 py-6 text-sm text-faint sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {site.nav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
