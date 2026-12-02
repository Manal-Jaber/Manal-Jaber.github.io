import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageHeader } from "@/components/PageHeader";
import { pages } from "@/content/pages";
import { PageTransition } from "@/components/PageTransition";

const page = pages.contact;

export const metadata: Metadata = {
  title: page.label,
  description: page.lead,
  alternates: { canonical: page.href },
};

export default function Page() {
  return (
    <PageTransition>
      <PageHeader page={page} />
      <Contact />
    </PageTransition>
  );
}
