import type { Metadata } from "next";
import { spaceGrotesk, plusJakarta, ibmPlexMono } from "@/lib/fonts";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import fr from "@/lib/i18n/fr.json";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oscaraksanti.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: fr.meta.title,
  description: fr.meta.description,
  alternates: {
    languages: {
      fr: "/",
      en: "/",
    },
  },
  openGraph: {
    title: fr.meta.title,
    description: fr.meta.description,
    url: siteUrl,
    siteName: "Oscar Aksanti",
    locale: "fr_FR",
    alternateLocale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/oscar-hero.png",
        width: 1200,
        height: 1200,
        alt: fr.meta.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: fr.meta.title,
    description: fr.meta.description,
    images: ["/images/oscar-hero.png"],
  },
  // Favicon / apple touch icon are picked up automatically from
  // src/app/icon.png and src/app/apple-icon.png (Next.js file convention).
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-papier text-encre antialiased font-body">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
