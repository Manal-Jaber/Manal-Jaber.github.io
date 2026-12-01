import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface">
      <div className="container-page flex flex-col items-center gap-5 py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <nav aria-label="Footer">
          <ul className="flex gap-6">
            {site.nav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
    </footer>
  );
}
