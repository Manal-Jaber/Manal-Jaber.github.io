import { Icon } from "@/components/Icon";
import { about } from "@/content/about";

export function AboutMe() {
  return (
    <ul className="about-me flex flex-col gap-12 font-Preahvihear text-white">
      {about.map(({ title, description, details, skills }) => (
        <li key={title} className="flex flex-row gap-2">
          <div className="flex max-w-xl flex-col gap-12 2xl:max-w-2xl">
            <div className="group">
              <h2 className="text-2xl">
                {title}{" "}
                {/* Typing cursor that blinks while the heading is hovered. */}
                <span
                  aria-hidden="true"
                  className="invisible animate-ticker group-hover:visible motion-reduce:animate-none"
                >
                  |
                </span>
              </h2>
              <p>{description}</p>
            </div>
            <p>{details}</p>
          </div>
          {skills && (
            <div className="flex w-full flex-col gap-2">
              {skills.map(({ category, list }) => (
                <ul
                  key={category}
                  aria-label={`${category} skills`}
                  className="flex flex-row flex-wrap justify-evenly"
                >
                  {list.map(({ label, icon }) => (
                    <li
                      key={label}
                      className="flex h-fit w-1/5 flex-col items-center gap-2"
                    >
                      <Icon name={icon} className="h-12 w-12" />
                      <span className="text-xs">{label}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
