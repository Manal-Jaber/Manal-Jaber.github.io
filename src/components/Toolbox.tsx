import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { Star } from "@/components/Star";
import { skills } from "@/content/about";
import { icons } from "@/content/icons";

/**
 * Skills as small "instrument" tiles: the logo sits in a tinted well of its
 * brand colour, and the tile picks up that colour on hover.
 */
export function Toolbox() {
  return (
    <dl className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      {skills.map(({ category, list }) => (
        <div key={category}>
          <dt className="label mb-3">{category}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {list.map(({ label, icon }) => {
                const color = icon ? icons[icon].color : "rgb(242 210 155)";
                return (
                  <li
                    key={label}
                    style={{ "--c": color } as CSSProperties}
                    className="tool group/tool inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-raised/70 py-1.5 pl-1.5 pr-3.5 text-sm text-muted transition duration-200 hover:-translate-y-0.5 hover:text-ink motion-reduce:transform-none"
                  >
                    <span className="tool__well flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
                      {icon ? (
                        <Icon name={icon} className="h-[18px] w-[18px]" />
                      ) : (
                        <Star className="h-3.5 w-3.5 text-star" />
                      )}
                    </span>
                    {label}
                  </li>
                );
              })}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
