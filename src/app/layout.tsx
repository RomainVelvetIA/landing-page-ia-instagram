import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Velvet IG Agent - Automatisez 100% de vos conversations Instagram",
  description: "Transformez votre Instagram en machine à convertir avec notre IA conversationnelle ultra-personnalisée. Réponses automatiques 24/7, qualification intelligente, garantie de performances.",
  keywords: "Velvet IG Agent, automatisation DM, conversation IA, qualification prospects, Instagram business",
  authors: [{ name: "Romain Auroux" }],
  openGraph: {
    title: "Velvet IG Agent - Automatisez 100% de vos conversations Instagram",
    description: "Transformez votre Instagram en machine à convertir avec notre IA conversationnelle ultra-personnalisée.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet IG Agent",
    description: "Automatisez 100% de vos conversations Instagram",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
