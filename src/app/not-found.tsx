import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-6 py-24 text-center">
      <p className="font-display text-6xl text-accent">404</p>
      <h1 className="font-display text-3xl">This page drifted out of orbit</h1>
      <p className="max-w-md text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/projects/" className="btn btn-secondary">
          See my projects
        </Link>
      </div>
    </div>
  );
}
