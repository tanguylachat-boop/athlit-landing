"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Comparison from "@/components/Comparison";
import Pricing from "@/components/Pricing";
import GymSection from "@/components/GymSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  return (
    <main>
      <CursorGlow />
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <FadeInSection>
        <SocialProof />
      </FadeInSection>
      <FadeInSection>
        <Features />
      </FadeInSection>
      <FadeInSection>
        <HowItWorks />
      </FadeInSection>
      <FadeInSection>
        <Comparison />
      </FadeInSection>
      <FadeInSection>
        <Pricing />
      </FadeInSection>
      <FadeInSection>
        <GymSection />
      </FadeInSection>
      <FadeInSection>
        <FinalCTA />
      </FadeInSection>
      <Footer />
    </main>
  );
}
