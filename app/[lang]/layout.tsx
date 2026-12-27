import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { site } from "@/content/site";
import {
  languageAlternates,
  locales,
  localizePath,
  openGraphLocales,
} from "@/lib/i18n";
import { getLocale, getT } from "@/lib/i18n-server";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getT();
  const title = t(site.seo.defaultTitle);
  const description = t(site.seo.defaultDescription);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: title,
      template: site.seo.titleTemplate,
    },
    description,
    alternates: {
      canonical: localizePath("/", locale),
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      url: site.url + localizePath("/", locale),
      siteName: site.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: [
        { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={await getLocale()}>
      <body
        className={`${fraunces.variable} ${dmSans.variable} flex min-h-screen flex-col`}
        style={{ background: "#fff", color: "#0B2545", fontSize: 17 }}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
