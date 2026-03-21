import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const BASE_URL = "https://athlit-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Athlit — Coach Fitness IA | App Fitness Suisse · Genève",
  description:
    "Athlit, l'app de coaching fitness IA made in Switzerland. Body scan IA, correction posture en temps réel, nutrition personnalisée. 9.90 CHF/mois. Rejoins les 100 fondateurs à Genève.",
  keywords: [
    "coach fitness IA",
    "app fitness Suisse",
    "coaching personnalisé IA",
    "body scan IA",
    "application fitness Genève",
    "coach sportif intelligence artificielle",
    "programme entrainement personnalisé",
    "athlit",
  ],
  authors: [{ name: "Athlit", url: BASE_URL }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Athlit",
    title: "Athlit — Coach Fitness IA | App Fitness Suisse",
    description:
      "Body scan IA, correction posture en temps réel, nutrition personnalisée. Le coach à 150 CHF/h dans ta poche pour 9.90 CHF/mois. Swiss Made.",
    locale: "fr_CH",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Athlit — Coach Fitness IA, Swiss Made",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athlit — Coach Fitness IA | App Fitness Suisse",
    description:
      "Body scan IA, correction posture, nutrition personnalisée. 9.90 CHF/mois. Swiss Made.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://prod.spline.design" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
      </head>
      <body className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
