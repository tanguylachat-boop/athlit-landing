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

export default function Home() {
  return (
    <>
      <Navbar />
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
      <Footer />
      <div className="noise-overlay" />
    </>
  );
}
