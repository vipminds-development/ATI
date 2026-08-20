import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/lib/content";

/* Fonts are self-hosted (variable woff2, latin subset) rather than pulled from
   Google Fonts at build time: no third-party request at runtime, no layout
   shift, and the build works offline / behind a proxy. */
const inter = localFont({
  src: [
    {
      path: "../fonts/inter-latin-variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

/* Editorial serif for display type — an export house with 30 years of
   history should not read like a SaaS startup. */
const newsreader = localFont({
  src: [
    {
      path: "../fonts/newsreader-latin-variable.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../fonts/newsreader-latin-variable-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.american-trading.com"),
  title: {
    default: `${company.short} — ${company.positioning}`,
    template: `%s — American Trading International`,
  },
  description: company.description,
  openGraph: {
    title: `${company.short} — ${company.positioning}`,
    description: company.description,
    type: "website",
    locale: "en_US",
    siteName: company.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-marine-900 focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
