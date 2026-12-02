"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/types";

const stripSlash = (path: string) => path.replace(/\/+$/, "") || "/";

export function Nav({ items }: { items: NavItem[] }) {
  const pathname = stripSlash(usePathname());
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label="Main navigation">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded lg:hidden"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      <ul
        id="nav-links"
        className={`${
          open ? "flex" : "hidden"
        } absolute inset-x-0 top-full flex-col gap-4 border-b border-white/10 bg-surface p-4 lg:static lg:flex lg:flex-row lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:text-sm`}
      >
        {items.map(({ label, href }) => {
          const active = stripSlash(href) === pathname;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                // Also covers in-page links such as /#about, where the path stays the same.
                onClick={() => setOpen(false)}
                className={`block underline-offset-8 transition-colors hover:text-accent ${
                  active ? "underline decoration-accent decoration-2" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
