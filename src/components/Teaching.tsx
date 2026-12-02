import { Star } from "@/components/Star";
import { outreach } from "@/content/research";

/** Teaching and outreach as stars on a chart. */
export function Teaching() {
  return (
    <div className="container-page pb-24">
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {outreach.map(({ title, org, years, text }, i) => (
          <li key={title} className="reveal flex gap-5">
            {/* Staggered so the stars do not blink in unison. */}
            <span
              className="twinkle mt-1.5 shrink-0"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <Star className="h-5 w-5 text-star" />
            </span>
            <div>
              <p className="label">{years}</p>
              <h2 className="mt-2 font-display text-2xl text-ink">{title}</h2>
              <p className="text-muted">{org}</p>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
