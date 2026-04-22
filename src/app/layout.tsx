import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GAM SARL | BTP & Infrastructures au Congo",
    template: "%s | GAM SARL",
  },
  description:
    "GAM SARL, entreprise de BTP en RD Congo. Marquage routier, signalisation, gestion de parkings, voiries, énergie et numérique.",
  keywords: [
    "BTP Congo",
    "marquage routier Kinshasa",
    "signalisation routière RDC",
    "gestion parkings",
    "voiries Congo",
    "énergie éclairage public",
    "numérique infrastructures",
    "GAM SARL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${barlowCondensed.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
