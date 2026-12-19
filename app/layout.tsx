import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Toaster } from "react-hot-toast";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";

import { inter, nunito } from "@/app/ui/fonts";
import Navbar from "@/components/navbar";
import Providers from "@/components/Providers";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE_TEMPLATE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  TWITTER_HANDLE,
  absoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: SITE_TITLE,
    template: DEFAULT_TITLE_TEMPLATE,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "movies",
    "tv shows",
    "streaming",
    "watchlist",
    "film",
    "cinema",
    "search movies",
    "movie ratings",
    "trailers",
    "playlists",
  ],
  authors: [{ name: "MovieMania" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "entertainment",
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: absoluteUrl("/"),
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icon.png"),
  sameAs: ["https://github.com/rabbi6272"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${inter.variable}`}>
      <body
        className="font-sans antialiased bg-[#f5f5f7] text-[#1d1d1f]"
      >
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={organizationJsonLd} />
        <Providers>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 2000,
            }}
          />
          <Analytics />
          <Navbar />
          <main className="min-h-[calc(100vh-70px-32px)]">
            {children}
          </main>

          <footer className="bg-[#f5f5f7] border-t border-[#e0e0e0] mt-12 py-6">
            <p className="text-xs tracking-[-0.12px] text-[#7a7a7a] text-center">
              Developed with ❤️ by{" "}
              <Link
                href={"https://github.com/rabbi6272"}
                target="_blank"
                className="text-[#0066cc] hover:underline"
              >
                Rabbi
              </Link>
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
