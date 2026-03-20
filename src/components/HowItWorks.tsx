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
    <div
      className="w-[200px] h-[360px] rounded-[32px] overflow-hidden flex-shrink-0"
      style={{
        border: "1.5px solid rgba(255,255,255,0.06)",
        backgroundColor: "#0A0A14",
        boxShadow: "0 20px 60px -15px rgba(0,0,0,0.5), 0 0 40px rgba(205,255,0,0.03)",
      }}
    >
      <div className="w-full h-full bg-gradient-to-b from-surface-light/30 to-background p-4 pt-10">
        {type === "scan" && (
          <>
            <div className="w-full h-28 rounded-xl bg-volt/[0.05] border border-volt/[0.08] mb-3 flex items-center justify-center">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="12" r="4" stroke="#CDFF00" strokeWidth="1" opacity="0.6" />
                <path d="M18 17v9M14 26h8M12 20h12" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                <path d="M6 6h4M26 6h4M6 30h4M26 30h4" stroke="#CDFF00" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
              </svg>
            </div>
            <div className="h-2.5 w-3/4 bg-volt/10 rounded-full mb-2" />
            <div className="h-2.5 w-1/2 bg-white/[0.04] rounded-full mb-5" />
            <div className="flex gap-2">
              <div className="flex-1 h-14 rounded-lg bg-volt/[0.06] border border-volt/[0.06]" />
              <div className="flex-1 h-14 rounded-lg bg-white/[0.03] border border-white/[0.03]" />
            </div>
          </>
        )}
        {type === "program" && (
          <>
            <div className="text-[8px] font-mono text-volt/60 uppercase tracking-wider mb-3">Programme</div>
            <div className="space-y-2.5">
              {["Push A", "Pull B", "Legs C", "Rest"].map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${i < 3 ? "bg-volt/50" : "bg-muted/20"}`} />
                  <div className="flex-1 h-7 rounded bg-white/[0.03]" />
                  <span className="text-[7px] text-muted/30 font-mono">{["45m", "50m", "55m", "--"][i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 h-20 rounded-xl bg-volt/[0.04] border border-volt/[0.06]" />
          </>
        )}
        {type === "coaching" && (
          <>
            <div className="w-full h-24 rounded-xl bg-teal/[0.05] border border-teal/[0.08] mb-3 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 4v20M10 8l4-4 4 4" stroke="#00FFB2" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="bg-volt/[0.06] rounded-lg p-2.5 mb-3 border border-volt/[0.06]">
              <div className="h-2 w-full bg-volt/20 rounded-full" />
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-full bg-white/[0.03] rounded" />
              <div className="h-2.5 w-3/4 bg-white/[0.03] rounded" />
            </div>
          </>
        )}
        {type === "evolution" && (
          <>
            <div className="text-[8px] font-mono text-teal/60 uppercase tracking-wider mb-3">Progression</div>
            <div className="flex items-end gap-1 h-24 mb-3">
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
            <div className="mt-4 h-2.5 w-full bg-volt/10 rounded-full">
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
        <motion.div
          className="w-4 h-4 rounded-full border-2 border-volt/50 flex items-center justify-center"
          style={{ backgroundColor: "#04040A" }}
          animate={isInView ? { boxShadow: ["0 0 0px rgba(205,255,0,0)", "0 0 20px rgba(205,255,0,0.4)", "0 0 0px rgba(205,255,0,0)"] } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-volt/60" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 items-center">
        {/* Text */}
        <div
          className={`pl-16 md:pl-0 ${
            isLeft
              ? "md:text-right md:pr-20 md:order-1"
              : "md:text-left md:pl-20 md:order-2"
          }`}
        >
          <span className="font-mono text-3xl md:text-4xl font-semibold text-volt/15 block mb-3">
            {step.num}
          </span>
          <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-4">
            {step.title}
          </h3>
          <p className="text-sm text-muted/60 leading-relaxed max-w-md font-body">
            {step.description}
          </p>
        </div>

        {/* Screen */}
        <div
          className={`hidden md:flex ${
            isLeft
              ? "md:order-2 md:pl-20 justify-start"
              : "md:order-1 md:pr-20 justify-end"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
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
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-teal/[0.02] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-teal/50 uppercase tracking-[0.25em] mb-5"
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
              className="w-full bg-gradient-to-b from-volt/50 via-teal/30 to-transparent origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-24 md:space-y-32">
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
