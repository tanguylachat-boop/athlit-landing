"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  "Coach IA personnel 24/7",
  "Body scan et calibration",
  "Programmes sur mesure",
  "Correction posture temps reel",
  "Nutrition IA personnalisee",
  "Suivi sommeil et recuperation",
  "Defis et gamification",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const checkVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="tarif" ref={sectionRef}>
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text">
            Tarif fondateur
          </h2>
          <p className="text-muted text-lg mt-4">
            Un prix exclusif pour les premiers membres.
          </p>
        </div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-lg mx-auto"
        >
          {/* Animated border wrapper */}
          <div className="relative rounded-3xl p-[2px] overflow-hidden">
            {/* Rotating gradient border */}
            <div
              className="absolute inset-[-50%] z-0"
              style={{
                background:
                  "conic-gradient(from 0deg, #CDFF00, #00FFB2, #CDFF00, #00FFB2, #CDFF00)",
                animation: "gradient-rotate 4s linear infinite",
              }}
            />

            {/* Card content */}
            <div className="relative z-10 glass rounded-3xl p-8 md:p-10">
              {/* Badge */}
              <div className="text-center mb-8">
                <span className="font-mono text-xs uppercase bg-volt/10 text-volt px-4 py-1.5 rounded-full tracking-wider inline-block">
                  OFFRE FONDATEUR
                </span>
              </div>

              {/* Price */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 mb-1">
                  <span className="text-muted/50 text-lg line-through font-body">
                    19.90 CHF
                  </span>
                  <span className="bg-volt text-black font-mono font-bold text-xs rounded-full px-3 py-1">
                    -50%
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="font-display text-5xl md:text-6xl font-extrabold text-foreground">
                    9.90 CHF
                  </span>
                </div>
                <span className="text-muted text-xl">/mois</span>
              </div>

              {/* Feature list */}
              <motion.ul
                className="mt-8 space-y-4"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                {features.map((feature) => (
                  <motion.li
                    key={feature}
                    variants={checkVariants}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-volt/10 flex items-center justify-center shrink-0">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#CDFF00"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline
                          points="4,12 10,18 20,6"
                          className="animate-check"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground text-sm font-body">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* CTA Button */}
              <div className="mt-10">
                <button
                  className="relative w-full py-4 rounded-xl bg-volt text-black font-display font-bold text-lg tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    animation: "pulse-glow 2s ease-in-out infinite",
                  }}
                >
                  Rejoindre les fondateurs
                </button>
                <style jsx>{`
                  @keyframes pulse-glow {
                    0%,
                    100% {
                      box-shadow: 0 0 20px rgba(205, 255, 0, 0.3),
                        0 0 40px rgba(205, 255, 0, 0.1);
                    }
                    50% {
                      box-shadow: 0 0 30px rgba(205, 255, 0, 0.5),
                        0 0 60px rgba(205, 255, 0, 0.2);
                    }
                  }
                  button:hover {
                    box-shadow: 0 0 40px rgba(205, 255, 0, 0.6),
                      0 0 80px rgba(205, 255, 0, 0.25) !important;
                  }
                `}</style>
              </div>

              {/* Counter */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="font-mono text-sm text-muted mt-4 text-center"
              >
                <span className="text-volt font-semibold">73</span> places
                restantes sur 100
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
