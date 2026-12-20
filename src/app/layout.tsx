import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const greatVibes = Great_Vibes({ variable: "--font-great-vibes", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  // À COMPLÉTER : définir NEXT_PUBLIC_SITE_URL avec le vrai domaine en production
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Day to Day — Bistro Américain",
  description:
    "Day to Day, bistro américain à Yassa, Douala : petits déjeuners, poulet braisé, ndolè, grillades, poissons et cocktails. Découvrez la carte et réservez votre table.",
  icons: { icon: "/images/logo.png" },
  openGraph: {
    title: "Day to Day — Bistro Américain",
    description: "Le bistro de quartier de Yassa, à Douala : petits déjeuners, grillades, saveurs du pays et cocktails. Réservez votre table.",
    images: ["/images/lieu/bar-comptoir.jpg"],
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080706",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${cormorant.variable} ${montserrat.variable} ${greatVibes.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
