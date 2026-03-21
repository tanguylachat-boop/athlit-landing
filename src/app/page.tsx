"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Comparison from "@/components/Comparison";
import Pricing from "@/components/Pricing";
import GymSection from "@/components/GymSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });

export default function Home() {
  return (
    <>
      <div className="noise-overlay" />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <Comparison />
        <Pricing />
        <GymSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
