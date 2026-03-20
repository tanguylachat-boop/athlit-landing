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
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Marquee band */}
      <div className="border-y border-white/[0.04] py-6 overflow-hidden">
        <div className="flex animate-marquee">
          {brands.map((brand, i) => (
            <span
              key={i}
              className="flex-shrink-0 mx-12 text-sm font-mono text-muted/20 uppercase tracking-[0.25em] whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 mt-24">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-mono text-muted/40 uppercase tracking-[0.25em] mb-16"
        >
          Ce que disent nos beta testeurs
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.15 + i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group relative p-7 rounded-2xl bg-surface/40 border border-white/[0.04] hover:border-volt/[0.15] transition-all duration-500 min-w-[280px]"
              style={{
                boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "0 8px 40px rgba(205,255,0,0.06), 0 0 0 1px rgba(205,255,0,0.08)" }}
              />

              {/* Stat badge */}
              <div className="absolute top-6 right-6">
                <span className="px-3 py-1 text-[10px] font-mono text-volt/70 bg-volt/[0.06] rounded-full border border-volt/[0.08]">
                  {t.stat}
                </span>
              </div>

              {/* Quote */}
              <div className="text-volt/15 text-3xl font-display leading-none mb-4">
                &ldquo;
              </div>
              <p className="text-sm text-foreground/55 leading-relaxed mb-10 font-body pr-16">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-surface-light border border-white/[0.05] flex items-center justify-center">
                  <span className="text-xs font-display font-bold text-volt/80">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/80 font-body">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-muted/50 font-body">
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
