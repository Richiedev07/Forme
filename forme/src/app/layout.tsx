import type { Metadata, Viewport } from "next";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "./globals.css";
import { SiteEffects } from "@/components/effects/SiteEffects";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { company } from "@/lib/site-config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${company.name}: ${company.tagline}`, template: `%s | ${company.name}` },
  description:
    "FORME is a connected business technology ecosystem: AutomateHQ for automation, MarketLoop for commerce and RouteX for logistics.",
  applicationName: company.name,
  authors: [{ name: "Olanrewaju Israel Richman" }],
  openGraph: {
    type: "website",
    siteName: company.name,
    title: `${company.name}: ${company.tagline}`,
    description: company.philosophy,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the page as script-enabled before first paint, so reveal animations never hide content from visitors without JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-white px-4 py-2 text-sm text-black transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
