import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import Testimonials from "@/components/sections/Testimonials";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import AppShowcase from "@/components/sections/AppShowcase";
import Comparison from "@/components/sections/Comparison";
import Pricing from "@/components/sections/Pricing";
import B2B from "@/components/sections/B2B";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://athlit-landing.vercel.app/#app",
      name: "Athlit",
      description:
        "Application de coaching fitness propulsée par l'intelligence artificielle. Body scan IA, correction de posture en temps réel, nutrition personnalisée et programmes sur mesure. Swiss Made.",
      url: "https://athlit-landing.vercel.app",
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, Android",
      inLanguage: "fr",
      offers: {
        "@type": "Offer",
        price: "9.90",
        priceCurrency: "CHF",
        priceValidUntil: "2026-12-31",
        availability: "https://schema.org/LimitedAvailability",
        description: "Offre fondateurs — 100 places uniquement",
      },
      featureList: [
        "Body Scan IA",
        "Correction posture temps réel",
        "Coach adaptatif 24/7",
        "Nutrition IA",
        "Gamification",
        "Suivi sommeil & récupération",
        "Programmes générés sur mesure",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://athlit-landing.vercel.app/#org",
      name: "Athlit",
      url: "https://athlit-landing.vercel.app",
      description:
        "Startup suisse spécialisée dans le coaching fitness par intelligence artificielle, basée à Genève.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Genève",
        addressCountry: "CH",
      },
      areaServed: {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 46.2044,
          longitude: 6.1432,
        },
        geoRadius: "200000",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@athlit.ch",
        contactType: "customer service",
        availableLanguage: ["French"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://athlit-landing.vercel.app/#website",
      url: "https://athlit-landing.vercel.app",
      name: "Athlit",
      inLanguage: "fr",
      publisher: { "@id": "https://athlit-landing.vercel.app/#org" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <SocialProof />
        <Testimonials />
        <Features />
        <HowItWorks />
        <AppShowcase />
        <Comparison />
        <Pricing />
        <B2B />
        <FinalCTA />
      </main>
      <Footer />
      <div className="noise-overlay" />
    </>
  );
}
