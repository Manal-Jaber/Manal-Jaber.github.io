import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Hero } from "@/components/Hero";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedWork />
      <Contact />
    </>
  );
}
