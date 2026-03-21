"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type FeatureValue = "check" | "x" | "partial";

interface Feature {
  name: string;
  athlit: FeatureValue;
  apps: FeatureValue;
  coach: FeatureValue;
}

const features: Feature[] = [
  { name: "Body Scan IA", athlit: "check", apps: "x", coach: "x" },
  { name: "Correction Posture", athlit: "check", apps: "x", coach: "check" },
  { name: "Adaptation auto", athlit: "check", apps: "partial", coach: "x" },
  { name: "Nutrition IA", athlit: "check", apps: "partial", coach: "check" },
  { name: "Disponibilite 24/7", athlit: "check", apps: "check", coach: "x" },
  { name: "Prix accessible", athlit: "check", apps: "check", coach: "x" },
];

function CheckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="inline-block"
    >
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-volt animate-check"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <span className="text-red font-mono text-lg font-bold leading-none">
      —
    </span>
  );
}

function PartialIcon() {
  return (
    <span className="text-amber font-mono text-xl font-bold leading-none">
      ~
    </span>
  );
}

function ValueCell({ value }: { value: FeatureValue }) {
  switch (value) {
    case "check":
      return <CheckIcon />;
    case "x":
      return <XIcon />;
    case "partial":
      return <PartialIcon />;
  }
}

export default function Comparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(tableRef, { once: true, amount: 0.15 });

  return (
    <section id="comparaison" ref={sectionRef}>
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl gradient-text mb-4">
            Pourquoi Athlit
          </h2>
          <p className="text-muted text-lg">Compare par toi-meme.</p>
        </div>

        {/* Table container */}
        <div ref={tableRef} className="overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0">
          <div className="glass rounded-2xl overflow-hidden min-w-[560px]">
            {/* Header row */}
            <div className="grid grid-cols-4 gap-0">
              {/* Feature label header */}
              <div className="p-4 md:p-6" />

              {/* Athlit header — highlighted */}
              <div className="p-4 md:p-6 bg-volt/10 text-center relative">
                <span className="font-display font-bold text-volt text-sm md:text-base">
                  Athlit
                </span>
                {/* Subtle glow behind */}
                <div className="absolute inset-0 bg-volt/5 blur-xl pointer-events-none" />
              </div>

              {/* Apps header */}
              <div className="p-4 md:p-6 text-center">
                <span className="font-display text-muted text-sm md:text-base">
                  Apps classiques
                </span>
              </div>

              {/* Coach header */}
              <div className="p-4 md:p-6 text-center">
                <span className="font-display text-muted text-sm md:text-base">
                  Coach humain
                </span>
              </div>
            </div>

            {/* Feature rows */}
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                className="grid grid-cols-4 gap-0 border-t border-white/[0.04] transition-colors duration-200 hover:bg-surface-light"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
              >
                {/* Feature name */}
                <div className="p-4 md:p-6 flex items-center">
                  <span className="font-body text-foreground font-medium text-sm md:text-base">
                    {feature.name}
                  </span>
                </div>

                {/* Athlit value — highlighted column */}
                <div className="p-4 md:p-6 flex items-center justify-center bg-volt/[0.03]">
                  <ValueCell value={feature.athlit} />
                </div>

                {/* Apps value */}
                <div className="p-4 md:p-6 flex items-center justify-center">
                  <ValueCell value={feature.apps} />
                </div>

                {/* Coach value */}
                <div className="p-4 md:p-6 flex items-center justify-center">
                  <ValueCell value={feature.coach} />
                </div>
              </motion.div>
            ))}

            {/* Price footer */}
            <div className="border-t border-white/[0.04] py-5 text-center">
              <span className="text-volt font-display font-bold text-sm md:text-base">
                A partir de 9.90 CHF/mois
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
