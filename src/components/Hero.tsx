import Image from "next/image";
import Link from "next/link";
import { GalaxyCanvas } from "@/components/galaxy/GalaxyCanvas";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-10 py-12 md:grid-cols-2 md:gap-6 md:py-24">
        <div className="flex justify-center md:justify-end md:pr-6">
          <div className="group relative inline-block">
            {/* Glow behind the avatar; it drifts while the avatar is hovered.
                It is also what shows before the galaxy loads, or without WebGL. */}
            <div className="absolute -inset-2 rounded-full bg-[#763CAC] opacity-75 blur-2xl group-hover:animate-wobble motion-reduce:animate-none" />
            <div className="absolute -inset-2 rounded-full bg-[#320F85] opacity-50 blur-3xl group-hover:animate-wobble motion-reduce:animate-none" />
            {/* Spiral galaxy centred on the avatar. The mask fades its edges
                into the page; the section clips whatever overflows. */}
            <GalaxyCanvas className="absolute left-1/2 top-1/2 h-[460px] w-[620px] max-w-none -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,black_40%,transparent)] md:h-[600px] md:w-[1000px]" />
            <Image
              src="/avatars/with-laptop.webp"
              alt={`Cartoon avatar of ${site.fullName} thinking behind a laptop`}
              width={680}
              height={549}
              priority
              sizes="(min-width: 768px) 340px, 260px"
              className="relative z-10 h-auto w-[260px] md:w-[340px]"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-row items-start justify-center gap-3 md:justify-start">
          <Image
            src="/vectors/arrow.svg"
            className="mt-4 hidden lg:block"
            alt=""
            width={78}
            height={48}
          />
          <div className="flex max-w-md flex-col gap-2 text-center font-voice md:text-left">
            <h1 className="flex flex-col gap-1">
              <span className="text-base text-muted">Hello, I am</span>
              <span className="text-4xl leading-tight text-ink md:text-5xl">
                {site.fullName}
              </span>
            </h1>
            <p className="text-lg text-ink">Curious Child</p>
            <p className="mt-2 text-2xl text-ink">
              Astonished by the{" "}
              <span className="bg-[url('/vectors/Ellipse.svg')] bg-contain bg-center bg-no-repeat px-4 text-accent">
                World
              </span>
              ...
            </p>
            <p className="text-base text-muted">
              Because I have not yet become world-weary
            </p>
            <p className="text-xs italic text-faint">
              inspired by Sophie&apos;s World, Jostein Gaarder
            </p>

            <p className="mt-6 font-sans text-base leading-relaxed text-muted">
              {site.intro}
            </p>
            <p className="mt-3 inline-flex items-center justify-center gap-2 font-sans text-sm text-faint md:justify-start">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-star opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-star" />
              </span>
              <span>
                Now: {site.current.role} at{" "}
                <span className="text-ink">{site.current.company}</span>
              </span>
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 font-sans md:justify-start">
              <Link href="/projects/" className="btn btn-primary">
                See my projects
              </Link>
              <Link href="/contact/" className="btn btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
