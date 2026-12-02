import Image from "next/image";
import { Icon } from "@/components/Icon";
import { book, bookshop, writing } from "@/content/writing";

/** The book cover as a 3D object that turns toward the reader on hover. */
function Book3D() {
  const { cover, originalTitle } = book;
  return (
    <div className="group mx-auto w-[220px] [perspective:1200px] sm:w-[260px]">
      <div className="relative transition-transform duration-700 ease-out [transform-style:preserve-3d] [transform:rotateY(-28deg)_rotateX(4deg)] group-hover:[transform:rotateY(-8deg)] motion-reduce:transition-none">
        <Image
          src={cover.src}
          alt={`Cover of ${originalTitle}`}
          width={cover.width}
          height={cover.height}
          sizes="260px"
          className="relative z-10 rounded-l-sm rounded-r-md shadow-[20px_30px_60px_rgb(0_0_0_/_0.6)]"
        />
        {/* Page edges, so the book has depth. */}
        <div className="absolute inset-y-1 right-0 w-6 origin-right bg-gradient-to-r from-[#e8dfcf] to-[#f6f0e4] [transform:rotateY(90deg)_translateX(12px)]" />
        {/* Light sweep across the cover on hover. */}
        <div className="pointer-events-none absolute inset-0 z-20 rounded-r-md bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </div>
    </div>
  );
}

export function Writing() {
  return (
    <div className="container-page pb-24">
      <section
        aria-labelledby="book-title"
        className="card spotlight reveal grid items-center gap-10 overflow-hidden p-8 md:grid-cols-[auto_1fr] md:p-12"
      >
        <Book3D />
        <div>
          <p className="label">Published book</p>
          <h2
            id="book-title"
            lang={book.lang}
            dir="rtl"
            className="mt-4 w-fit font-arabic text-4xl font-semibold leading-snug text-ink md:text-5xl"
          >
            {book.originalTitle}
          </h2>
          <p className="mt-1 font-display text-2xl italic text-muted">
            {book.title}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {book.description}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="bookshop-title"
        className="card spotlight reveal mt-6 grid items-center gap-8 p-8 md:grid-cols-[auto_1fr] md:p-12"
      >
        <Image
          src={bookshop.logo.src}
          alt={bookshop.logo.alt}
          width={160}
          height={160}
          className="mx-auto h-32 w-32 rounded-full shadow-[0_0_60px_rgb(242_210_155_/_0.15)] md:h-40 md:w-40"
        />
        <div>
          <p className="label">My bookshop</p>
          <h2
            id="bookshop-title"
            className="mt-3 flex flex-wrap items-baseline gap-x-4 font-display text-4xl text-ink"
          >
            {bookshop.name}
            <span
              lang={bookshop.lang}
              dir="rtl"
              className="font-arabic text-3xl text-muted"
            >
              {bookshop.originalName}
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            {bookshop.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {bookshop.links.map(({ label, href, icon }, i) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}
                >
                  {icon && <Icon name={icon} className="h-4 w-4" />}
                  {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {writing.map(({ title, org, years, text }) => (
          <li key={title} className="card spotlight reveal p-6">
            <p className="label">{years}</p>
            <h2 className="mt-2 font-display text-xl text-ink">{title}</h2>
            <p className="text-sm text-muted">{org}</p>
            <p className="mt-3 leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
