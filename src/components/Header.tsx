import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

export function Header() {
  const { name, avatar, avatarAnimatedSrc, nav } = site;
  return (
    <header
      // Kept still during page transitions, as an anchor (see global.css).
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-50 border-b border-white/10 bg-surface/80 backdrop-blur-md"
    >
      <div className="container-page flex items-center justify-between py-3">
        <Link
          href="/"
          aria-label={`${name}, home`}
          className="group flex flex-row items-center gap-4"
        >
          <span className="font-voice text-xl">{name}</span>
          <span
            className="relative block"
            style={{ width: avatar.width, height: avatar.height }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              width={avatar.width}
              height={avatar.height}
              priority
              className="group-hover:opacity-0 group-focus-visible:opacity-0"
            />
            {/* The animated avatar is a CSS background, so the browser only
              downloads it the first time the logo is hovered or focused. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 hidden bg-contain bg-center bg-no-repeat group-hover:block group-hover:bg-[image:var(--avatar-animated)] group-focus-visible:block group-focus-visible:bg-[image:var(--avatar-animated)]"
              style={
                {
                  "--avatar-animated": `url(${avatarAnimatedSrc})`,
                } as CSSProperties
              }
            />
          </span>
        </Link>
        <Nav items={nav} />
      </div>
    </header>
  );
}
