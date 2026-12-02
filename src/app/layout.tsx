import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/app/global.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Spotlight } from "@/components/Spotlight";
import { contact, site } from "@/content/site";

const preahvihear = localFont({
  src: "./fonts/Preahvihear-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-preahvihear",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | ${site.jobTitle}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.fullName,
  keywords: site.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.fullName,
    description: site.description,
    url: site.url,
    siteName: site.fullName,
    locale: "en",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullName,
    description: site.description,
    creator: site.twitter,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0618",
  colorScheme: "dark",
};

// Structured data that tells search engines who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  jobTitle: site.jobTitle,
  image: new URL("/icons/icon-512.png", site.url).toString(),
  sameAs: contact.social.map(({ href }) => href),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={preahvihear.variable}
      // Lets Next turn off smooth scrolling during route changes.
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-screen flex-col bg-background text-white antialiased">
        <a
          href="#main"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Spotlight />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
