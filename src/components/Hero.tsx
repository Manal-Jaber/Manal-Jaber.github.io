import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-10 py-12 md:grid-cols-2 md:gap-6 md:py-24">
        <div className="flex justify-center md:justify-end md:pr-6">
          <div className="group relative inline-block">
            {/* Glow behind the avatar; it drifts while the avatar is hovered. */}
            <div className="absolute -inset-2 rounded-full bg-[#763CAC] opacity-75 blur-2xl group-hover:animate-wobble motion-reduce:animate-none" />
            <div className="absolute -inset-2 rounded-full bg-[#320F85] opacity-50 blur-3xl group-hover:animate-wobble motion-reduce:animate-none" />
            <Image
              src="/avatars/with-laptop.png"
              alt={`Cartoon avatar of ${site.fullName} thinking behind a laptop`}
              width={691}
              height={558}
              priority
              sizes="(min-width: 768px) 340px, 260px"
              className="relative z-10 h-auto w-[260px] md:w-[340px]"
            />
          </div>
        </div>

        <div className="flex flex-row items-start justify-center gap-3 md:justify-start">
          <Image
            src="/vectors/arrow.svg"
            className="mt-4 hidden lg:block"
            alt=""
            width={78}
            height={48}
          />
          <div className="flex max-w-md flex-col gap-2 text-center font-display md:text-left">
            <h1 className="flex flex-col gap-1">
              <span className="text-base text-muted">Hello, I am</span>
              <span className="text-4xl leading-tight text-accent md:text-5xl">
                {site.fullName}
              </span>
            </h1>
            <p className="text-lg">Curious Child</p>
            <p className="mt-2 text-2xl">
              Astonished by the{" "}
              <span className="bg-[url('/vectors/Ellipse.svg')] bg-contain bg-center bg-no-repeat px-4 text-accent">
                World
              </span>
              ...
            </p>
            <p className="text-base">
              Because i have not yet become world-weary
            </p>
            <p className="text-xs italic text-accent">
              inspired by Sophie&apos;s World - Jostein Gaarder
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 font-sans md:justify-start">
              <Link href="/#work" className="btn btn-primary">
                See my work
              </Link>
              <Link href="/#contact" className="btn btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
