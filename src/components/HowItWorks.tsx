"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Calibration instantanee",
    description:
      "L'IA analyse ton corps via la camera de ton telephone. Morphologie, mobilite, desequilibres — tout est detecte en 30 secondes.",
    screen: "scan",
  },
  {
    num: "02",
    title: "Programme sur mesure",
    description:
      "Un programme complet est genere : exercices, series, repos, progression. Adapte a ton niveau exact, pas a une moyenne.",
    screen: "program",
  },
  {
    num: "03",
    title: "Coaching en temps reel",
    description:
      "Pendant ta seance, l'IA observe chaque rep. Correction de posture instantanee, ajustement de charge, motivation contextuelle.",
    screen: "coaching",
  },
  {
    num: "04",
    title: "Evolution continue",
    description:
      "Apres chaque seance, l'algorithme evolue. Il apprend tes patterns, anticipe ta fatigue et optimise ta progression.",
    screen: "evolution",
  },
];

function MiniScreen({ type }: { type: string }) {
  return (
    <div className="w-[180px] h-[320px] rounded-[28px] border border-white/[0.06] bg-surface overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex-shrink-0">
      <div className="w-full h-full bg-gradient-to-b from-surface-light/50 to-background p-4 pt-8">
        {type === "scan" && (
          <>
            <div className="w-full h-24 rounded-xl bg-volt/[0.05] border border-volt/[0.08] mb-3 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="10" r="4" stroke="#CDFF00" strokeWidth="1" opacity="0.6" />
                <path d="M16 15v8M12 23h8M10 18h12" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                <path d="M6 6h4M22 6h4M6 26h4M22 26h4" stroke="#CDFF00" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
              </svg>
            </div>
            <div className="h-2 w-3/4 bg-volt/10 rounded-full mb-2" />
            <div className="h-2 w-1/2 bg-white/[0.04] rounded-full mb-4" />
            <div className="flex gap-2">
              <div className="flex-1 h-12 rounded-lg bg-volt/[0.06] border border-volt/[0.06]" />
              <div className="flex-1 h-12 rounded-lg bg-white/[0.03] border border-white/[0.03]" />
            </div>
          </>
        )}
        {type === "program" && (
          <>
            <div className="text-[8px] font-mono text-volt/60 uppercase tracking-wider mb-2">Programme</div>
            <div className="space-y-2">
              {["Push A", "Pull B", "Legs C", "Rest"].map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${i < 3 ? "bg-volt/50" : "bg-muted/20"}`} />
                  <div className="flex-1 h-6 rounded bg-white/[0.03]" />
                  <span className="text-[7px] text-muted/30 font-mono">{["45m", "50m", "55m", "--"][i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 h-16 rounded-xl bg-volt/[0.04] border border-volt/[0.06]" />
          </>
        )}
        {type === "coaching" && (
          <>
            <div className="w-full h-20 rounded-xl bg-teal/[0.05] border border-teal/[0.08] mb-3 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 4v16M8 8l4-4 4 4" stroke="#00FFB2" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="bg-volt/[0.06] rounded-lg p-2 mb-2 border border-volt/[0.06]">
              <div className="h-1.5 w-full bg-volt/20 rounded-full" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full bg-white/[0.03] rounded" />
              <div className="h-2 w-3/4 bg-white/[0.03] rounded" />
            </div>
          </>
        )}
        {type === "evolution" && (
          <>
            <div className="text-[8px] font-mono text-teal/60 uppercase tracking-wider mb-2">Progression</div>
            <div className="flex items-end gap-1 h-20 mb-3">
              {[30, 45, 40, 55, 50, 65, 60, 75, 72, 85].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-volt/20 to-volt/5"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[7px] font-mono text-muted/30">
              <span>S1</span>
              <span>S10</span>
            </div>
            <div className="mt-3 h-2 w-full bg-volt/10 rounded-full">
              <div className="h-full w-[85%] bg-volt/40 rounded-full" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StepItem({
  step,
  isLeft,
}: {
  step: (typeof steps)[0];
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-3 z-10">
        <div className="w-3 h-3 rounded-full bg-background border-2 border-volt/50">
          <div className="absolute inset-0 rounded-full bg-volt/30 animate-pulse" />
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 items-center">
        {/* Text */}
        <div
          className={`pl-16 md:pl-0 ${
            isLeft
              ? "md:text-right md:pr-16 md:order-1"
              : "md:text-left md:pl-16 md:order-2"
          }`}
        >
          <span className="font-mono text-3xl md:text-4xl font-semibold text-volt/20 block mb-3">
            {step.num}
          </span>
          <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-3">
            {step.title}
          </h3>
          <p className="text-sm text-muted/70 leading-relaxed max-w-md font-body">
            {step.description}
          </p>
        </div>

        {/* Screen */}
        <div
          className={`hidden md:flex ${
            isLeft
              ? "md:order-2 md:pl-16 justify-start"
              : "md:order-1 md:pr-16 justify-end"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <MiniScreen type={step.screen} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-teal/[0.02] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-teal/60 uppercase tracking-[0.2em] mb-4"
          >
            Methode
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight"
          >
            Comment{" "}
            <span className="text-teal">ca</span>{" "}
            marche
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-[30px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-white/[0.04]">
            <motion.div
              className="w-full bg-gradient-to-b from-volt/40 via-teal/30 to-transparent origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-20 md:space-y-28">
            {steps.map((step, i) => (
              <StepItem
                key={step.num}
                step={step}
                index={i}
                isLeft={i % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
