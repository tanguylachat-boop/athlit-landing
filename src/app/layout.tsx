import type { Metadata } from "next";
import { Syne, Outfit, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Athlit — Ton coach fitness propulse par l'IA",
  description:
    "Athlit utilise l'intelligence artificielle pour creer ton programme d'entrainement sur mesure. Body scan, correction posture, nutrition IA. Rejoins la beta fondateurs.",
  keywords: ["fitness", "IA", "coach", "entrainement", "athlit", "body scan"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${syne.variable} ${outfit.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
