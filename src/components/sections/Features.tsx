"use client";

import { motion, useInView, type PanInfo } from "framer-motion";
import { useRef, useState } from "react";
import {
  Scan,
  Eye,
  Brain,
  Apple,
  Trophy,
  Target,
  Moon,
  ShoppingBag,
} from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const features = [
  {
    icon: Scan,
    title: "Body Scan IA",
    desc: "En 30 secondes, l'IA cartographie ton corps. Desequilibres, points faibles, potentiel cache — tout ce qu'un miroir ne te dira jamais.",
  },
  {
    icon: Eye,
    title: "Correction Posture",
    desc: "L'IA observe chaque rep en temps reel. Mauvais angle ? Elle te corrige avant que tu te blesses. Comme un coach qui ne regarde jamais son telephone.",
  },
  {
    icon: Brain,
    title: "Coach Adaptatif",
    desc: "Mal dormi ? L'IA le sait et adapte ta seance. En forme ? Elle te pousse. Chaque workout est unique parce que tu changes chaque jour.",
  },
  {
    icon: Apple,
    title: "Nutrition IA",
    desc: "Photographie ton repas. L'IA calcule les macros et te dit ce qui manque. Plus de spreadsheets, plus de calculs — juste mange et progresse.",
  },
  {
    icon: Trophy,
    title: "Gamification",
    desc: "Streaks, XP, badges, classements. Chaque seance rapporte des points. Tu ne rates plus un entrainement parce que rater, ca fait mal.",
  },
  {
    icon: Target,
    title: "Calibration J0",
    desc: "Pas de questionnaire a la con. Des ta premiere seance, l'IA mesure tes capacites reelles. Ton programme est calibre sur toi, pas sur une moyenne.",
  },
  {
    icon: Moon,
    title: "Suivi Sommeil & Recuperation",
    desc: "Connecte a Apple Health. L'IA analyse ton HRV et ton sommeil pour calculer un Recovery Score. Tu sais exactement quand pousser.",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace",
    desc: "Vetements, accessoires, complements — selectionnes par ton coach IA selon tes objectifs. Pas de pub. Que des recommandations pertinentes.",
  },
];

/* ── Mobile swipeable card stack ── */
function MobileCardStack() {
  const [current, setCurrent] = useState(0);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x < -60 && velocity.x < -30 && current < features.length - 1) {
      setCurrent((i) => i + 1);
    } else if (offset.x > 60 && velocity.x > 30 && current > 0) {
      setCurrent((i) => i - 1);
    }
  };

  // Render up to 3 cards: back → mid → top
  const stackIndices = [current + 2, current + 1, current].filter(
    (i) => i >= 0 && i < features.length
  );

  return (
    <div className="flex flex-col items-center">
      {/* Card stack area */}
      <div className="relative w-full max-w-[340px] mx-auto" style={{ height: 300 }}>
        {stackIndices.map((idx) => {
          const depth = idx - current; // 0 = top, 1 = mid, 2 = back
          const isTop = depth === 0;
          const feature = features[idx];

          return (
            <motion.div
              key={idx}
              className="absolute inset-0 rounded-2xl bg-[#0A0A14] p-6 overflow-hidden"
              style={{
                border: isTop
                  ? "1px solid rgba(205,255,0,0.3)"
                  : "1px solid rgba(30,30,50,0.9)",
                zIndex: 20 - depth,
                boxShadow: isTop
                  ? "0 0 40px rgba(205,255,0,0.07), 0 8px 32px rgba(0,0,0,0.5)"
                  : "none",
                cursor: isTop ? "grab" : "default",
              }}
              animate={{
                scale: 1 - depth * 0.048,
                y: depth * 14,
                opacity: depth === 2 ? 0.38 : depth === 1 ? 0.68 : 1,
              }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              {...(isTop
                ? {
                    drag: "x",
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.18,
                    onDragEnd: handleDragEnd,
                    whileDrag: {
                      scale: 1.02,
                      boxShadow: "0 0 60px rgba(205,255,0,0.15), 0 12px 48px rgba(0,0,0,0.6)",
                      cursor: "grabbing",
                    },
                  }
                : {})}
            >
              {isTop && (
                <GlowingEffect
                  spread={40}
                  glow
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={2}
                />
              )}
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-[rgba(205,255,0,0.08)] flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-[#CDFF00]" />
                </div>
                <h3 className="font-display font-[800] text-lg text-[#F2F2FA] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#8E8EA0] text-sm leading-relaxed font-body">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Counter */}
      <p className="font-mono text-[11px] text-[#6B6B8A] tracking-widest mt-5 mb-3">
        {current + 1} / {features.length}
      </p>

      {/* Pill pagination dots */}
      <div className="flex gap-1.5 items-center">
        {features.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setCurrent(i)}
            animate={{
              width: i === current ? 20 : 6,
              background:
                i === current
                  ? "rgba(205,255,0,1)"
                  : "rgba(205,255,0,0.2)",
            }}
            transition={{ duration: 0.25 }}
            className="rounded-full"
            style={{ height: 6 }}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>

      {/* Swipe hint — only on first render */}
      {current === 0 && (
        <motion.p
          initial={{ opacity: 0.6 }}
          animate={{ opacity: [0.6, 0, 0] }}
          transition={{ delay: 1.5, duration: 1.2 }}
          className="font-mono text-[10px] text-[#6B6B8A] tracking-widest mt-3"
        >
          ← SWIPE →
        </motion.p>
      )}
    </div>
  );
}

/* ── Features section ── */
export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="features" ref={ref} className="py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-medium text-[#CDFF00] tracking-widest uppercase mb-4 block">
            CE QUI CHANGE TOUT
          </span>
          <h2 className="font-display font-[800] text-3xl md:text-5xl">
            <span className="text-[#F2F2FA]">8 modules. </span>
            <span className="text-[#CDFF00]">Zero bullshit.</span>
          </h2>
        </motion.div>

        {/* Mobile: swipeable card stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="xl:hidden"
        >
          <MobileCardStack />
        </motion.div>

        {/* Desktop: 4-column grid */}
        <div className="hidden xl:grid xl:grid-cols-4 xl:gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-2xl border border-[#1E1E32] bg-[#0A0A14] p-6 overflow-hidden"
            >
              <GlowingEffect
                spread={40}
                glow
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
              />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-[rgba(205,255,0,0.08)] flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-[#CDFF00]" />
                </div>
                <h3 className="font-display font-[800] text-lg text-[#F2F2FA] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#8E8EA0] text-sm leading-relaxed font-body">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
