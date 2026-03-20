"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const advantages = [
  "Body Scan IA complet",
  "Coach adaptatif illimite",
  "Correction posture temps reel",
  "Plan nutrition personnalise",
  "Programmes sur mesure",
  "Gamification et classements",
  "Acces prioritaire aux nouveautes",
];

function AnimatedCounter({ target, inView }: { target: number; inView: boolean }) {
  const [count, setCount] = useState(target);
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView) return;
    const start = target + 14;
    const controls = animate(start, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return <span ref={nodeRef}>{count}</span>;
}

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-volt/[0.025] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[480px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-volt/60 uppercase tracking-[0.2em] mb-4"
          >
            Tarif fondateurs
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight"
          >
            Un prix.{" "}
            <span className="text-volt text-glow-volt">Tout inclus.</span>
          </motion.h2>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-volt/[0.12] bg-surface/60 backdrop-blur-sm overflow-hidden"
        >
          {/* Glow top border */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-volt/50 to-transparent" />

          <div className="p-8 md:p-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-volt/[0.06] border border-volt/[0.1] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-volt animate-pulse-dot" />
              <span className="text-[10px] font-mono text-volt/80 uppercase tracking-[0.1em]">
                Founders Beta
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display font-extrabold text-5xl md:text-6xl text-foreground">
                  9.90
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-muted font-body">CHF/mois</span>
                  <span className="text-sm text-muted/40 line-through font-body">
                    19.90 CHF
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted/60 font-body">
                Prix bloque a vie pour les fondateurs.
              </p>
            </div>

            {/* Advantages */}
            <div className="space-y-4 mb-10">
              {advantages.map((adv, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center gap-3"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="flex-shrink-0"
                  >
                    <circle
                      cx="9"
                      cy="9"
                      r="8"
                      stroke="#CDFF00"
                      strokeWidth="1"
                      opacity="0.2"
                    />
                    <path
                      d="M5.5 9l2.5 2.5L12.5 7"
                      stroke="#CDFF00"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-sm text-foreground/70 font-body">
                    {adv}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#cta"
              className="group relative flex items-center justify-center w-full py-4 bg-volt text-background font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(205,255,0,0.35)] overflow-hidden font-body text-[15px]"
            >
              <span className="relative z-10">Rejoindre la Beta</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </a>

            {/* Counter */}
            <div className="mt-6 text-center">
              <p className="text-xs text-muted/50 font-body">
                <span className="text-volt font-mono font-semibold">
                  <AnimatedCounter target={73} inView={isInView} />
                </span>{" "}
                places restantes sur 200
              </p>
              {/* Mini progress bar */}
              <div className="mt-2 mx-auto w-40 h-1 rounded-full bg-white/[0.04] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "63.5%" } : {}}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-volt/60 to-volt/30"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
