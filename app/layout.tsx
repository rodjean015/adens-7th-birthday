import type { Metadata } from "next";
import { Lilita_One, Nunito } from "next/font/google";
import { party, ordinal } from "./_lib/party";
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
  title: `You're Invited! ${party.celebrant}'s ${ordinal(party.age)} Birthday`,
  description: `Join ${party.celebrant}'s block-building birthday party on ${party.dateLabel} at ${party.venue}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lilita.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
