import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/global.css";
import { Header } from "@/components/Header";
import { site } from "@/content/site";

const preahvihear = localFont({
  src: "./fonts/Preahvihear-Regular.ttf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-preahvihear",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.fullName,
  description: site.description,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  publisher: site.fullName,
  keywords: site.keywords,
  openGraph: {
    title: site.fullName,
    description: site.description,
    url: site.url,
    siteName: site.fullName,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: site.fullName,
    description: site.description,
    creator: site.twitter,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={preahvihear.variable}>
      <body className="bg-background text-white antialiased">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
