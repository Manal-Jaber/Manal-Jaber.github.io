import Image from "next/image";
import { site } from "@/content/site";

export function Intro() {
  return (
    <div className="intro relative flex max-w-2xl flex-row">
      <div className="p-2">
        <div className="group relative inline-block">
          {/* Glow behind the avatar; it drifts while the avatar is hovered. */}
          <div className="absolute -inset-2 rounded-full bg-[#763CAC] opacity-75 blur-2xl group-hover:animate-wobble motion-reduce:animate-none" />
          <div className="absolute -inset-2 rounded-full bg-[#320F85] opacity-50 blur-3xl group-hover:animate-wobble motion-reduce:animate-none" />
          <Image
            src="/avatars/with-laptop.png"
            alt={`Cartoon avatar of ${site.fullName} thinking behind a laptop`}
            width={300}
            height={300}
            priority
            className="relative z-10 rounded-lg"
          />
        </div>
      </div>
      <div className="absolute right-0 top-0 z-10 flex translate-x-[-10%] translate-y-1/4 flex-row items-start gap-2">
        <Image
          src="/vectors/arrow.svg"
          className="mt-3"
          alt=""
          width={78.34}
          height={47.82}
        />
        <div className="flex max-w-xs flex-col gap-1 font-Preahvihear text-white">
          <h1 className="text-sm">
            Hello I am <span className="text-purple">{site.fullName}</span>
          </h1>
          <p className="text-sm">Curious Child</p>
          <p className="text-xl">
            Astonished by the{" "}
            <span className="bg-[url('/vectors/Ellipse.svg')] bg-contain bg-center bg-no-repeat px-4 text-purple">
              World
            </span>
            ...
          </p>
          <p className="text-sm">Because i have not yet become world-weary</p>
          <p className="text-center text-[10px] font-light italic text-purple">
            inspired by Sophie&apos;s World - Jostein Gaarder
          </p>
        </div>
      </div>
    </div>
  );
}
