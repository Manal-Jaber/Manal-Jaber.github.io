import type { Metadata } from "next";
import Link from "next/link";

// /work/ was renamed to /projects/. GitHub Pages cannot send real redirects,
// so this page forwards old links and tells search engines where to look.
export const metadata: Metadata = {
  title: "Projects",
  robots: { index: false },
  alternates: { canonical: "/projects/" },
};

export default function Page() {
  return (
    <div className="container-page py-24 text-center">
      {/* React places this tag in the document head. */}
      <meta httpEquiv="refresh" content="0; url=/projects/" />
      <p className="text-muted">
        This page moved to{" "}
        <Link href="/projects/" className="text-accent underline">
          Projects
        </Link>
        .
      </p>
    </div>
  );
}
