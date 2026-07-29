import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { orgJsonLd, softwareJsonLd, websiteJsonLd } from "@/lib/seo";
import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { JsonLd } from "./_components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.founder }],
  creator: SITE.founder,
  publisher: SITE.name,
  keywords: ["social media optimizer", "AI social media", "post score", "caption generator", "Buffer alternative"],
  openGraph: { type: "website", locale: SITE.locale, url: SITE.url, siteName: SITE.name, title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description },
  twitter: { card: "summary_large_image", creator: SITE.twitter, title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description },
  icons: { icon: "/logo.svg", shortcut: "/logo.svg", apple: "/logo.svg" },
};

export const viewport: Viewport = { themeColor: SITE.themeColor, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-body antialiased">
        <JsonLd data={orgJsonLd()} /><JsonLd data={websiteJsonLd()} /><JsonLd data={softwareJsonLd()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
