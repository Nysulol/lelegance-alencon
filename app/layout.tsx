import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Élégance — Salon de coiffure | Alençon",
  description:
    "Salon de coiffure mixte à Alençon. Coupes, colorations, balayages et coiffures mariage. Réservation en ligne.",
  keywords: [
    "coiffeur Alençon",
    "salon coiffure Orne",
    "balayage Alençon",
    "barbier Alençon",
  ],
  authors: [{ name: "Geoffrey Web" }],
  openGraph: {
    title: "L'Élégance — Salon de coiffure | Alençon",
    description:
      "Salon de coiffure mixte à Alençon. Coupes, colorations, balayages et coiffures mariage.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
