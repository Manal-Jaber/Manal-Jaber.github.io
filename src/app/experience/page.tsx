import type { Metadata } from "next";
import { Experience } from "@/components/Experience";
import { PageHeader } from "@/components/PageHeader";
import { pages } from "@/content/pages";
import { PageTransition } from "@/components/PageTransition";

const page = pages.experience;

export const metadata: Metadata = {
  title: page.label,
  description: page.lead,
  alternates: { canonical: page.href },
};

export default function Page() {
  return (
    <PageTransition>
      <PageHeader page={page} />
      <Experience />
    </PageTransition>
  );
}
