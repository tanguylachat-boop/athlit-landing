"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const brands = [
  "TechCrunch",
  "ProductHunt",
  "Swiss Startup Awards",
  "Forbes Next",
  "Web Summit",
  "Wired",
  "TechCrunch",
  "ProductHunt",
  "Swiss Startup Awards",
  "Forbes Next",
  "Web Summit",
  "Wired",
];

const testimonials = [
  {
    text: "Apres 3 semaines, ma posture de squat s'est completement transformee. L'IA detecte des choses qu'aucun coach en salle ne m'avait signalees.",
    name: "Julien M.",
    role: "Beta testeur · Geneve",
    stat: "+34% forme",
  },
  {
    text: "Je pensais que c'etait un gadget de plus. Apres le body scan initial, j'ai compris que c'etait un autre niveau. Completement bluffant.",
    name: "Sarah L.",
    role: "Beta testeuse · Lausanne",
    stat: "12 sem. streak",
  },
  {
    text: "Le coaching adaptatif est incroyable. Chaque seance est differente, calibree exactement sur ma progression et ma fatigue du jour.",
    name: "Marc D.",
    role: "Beta testeur · Zurich",
    stat: "+18kg squat",
  },
];

export default function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Marquee band */}
      <div className="border-y border-white/[0.04] py-5 overflow-hidden">
        <div className="flex animate-marquee">
          {brands.map((brand, i) => (
            <span
              key={i}
              className="flex-shrink-0 mx-10 text-sm font-mono text-muted/30 uppercase tracking-[0.2em] whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 mt-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-mono text-muted/50 uppercase tracking-[0.2em] mb-12"
        >
          Ce que disent nos beta testeurs
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative p-6 rounded-2xl bg-surface/40 border border-white/[0.04] hover:border-volt/[0.12] transition-all duration-500 min-w-[280px]"
            >
              {/* Stat badge */}
              <div className="absolute top-5 right-5">
                <span className="px-2.5 py-1 text-[10px] font-mono text-volt/70 bg-volt/[0.06] rounded-full border border-volt/[0.08]">
                  {t.stat}
                </span>
              </div>

              {/* Quote */}
              <div className="text-volt/20 text-2xl font-display leading-none mb-3">
                &ldquo;
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed mb-8 font-body pr-16">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-surface-light border border-white/[0.05] flex items-center justify-center">
                  <span className="text-xs font-display font-bold text-volt/80">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/80 font-body">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-muted/60 font-body">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
