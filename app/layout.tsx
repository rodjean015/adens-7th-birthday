import type { Metadata, Viewport } from "next";
import { Lilita_One, Nunito } from "next/font/google";
import { party } from "./_lib/party";
import { share, siteUrl } from "./_lib/site";
import "./globals.css";

const lilita = Lilita_One({
  variable: "--font-lilita",
  weight: "400",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: share.title,
  description: share.description,
  applicationName: `${party.celebrant}'s Birthday Invitation`,
  keywords: [`${party.celebrant} birthday`, "birthday invitation", "birthday party", "kids party", party.address],
  alternates: { canonical: "/" },
  robots: party.allowSearchIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${party.celebrant}'s Birthday`,
    title: share.title,
    description: share.description,
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title: share.title,
    description: share.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#2f9bff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lilita.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
