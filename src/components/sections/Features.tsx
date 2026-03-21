"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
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
import { MorphingCardStack } from "@/components/ui/morphing-card-stack";

const features = [
  {
    icon: Scan,
    title: "Body Scan IA",
    desc: "En 30 secondes, l'IA cartographie ton corps. Déséquilibres, points faibles, potentiel caché — tout ce qu'un miroir ne te dira jamais.",
  },
  {
    icon: Eye,
    title: "Correction Posture",
    desc: "L'IA observe chaque rep en temps réel. Mauvais angle ? Elle te corrige avant que tu te blesses. Comme un coach qui ne regarde jamais son téléphone.",
  },
  {
    icon: Brain,
    title: "Coach Adaptatif",
    desc: "Mal dormi ? L'IA le sait et adapte ta séance. En forme ? Elle te pousse. Chaque workout est unique parce que tu changes chaque jour.",
  },
  {
    icon: Apple,
    title: "Nutrition IA",
    desc: "Photographie ton repas. L'IA calcule les macros et te dit ce qui manque. Plus de spreadsheets, plus de calculs — juste mange et progresse.",
  },
  {
    icon: Trophy,
    title: "Gamification",
    desc: "Streaks, XP, badges, classements. Chaque séance rapporte des points. Tu ne rates plus un entraînement parce que rater, ça fait mal.",
  },
  {
    icon: Target,
    title: "Calibration J0",
    desc: "Pas de questionnaire à la con. Dès ta première séance, l'IA mesure tes capacités réelles. Ton programme est calibré sur toi, pas sur une moyenne.",
  },
  {
    icon: Moon,
    title: "Suivi Sommeil & Récupération",
    desc: "Connecte a Apple Health. L'IA analyse ton HRV et ton sommeil pour calculer un Recovery Score. Tu sais exactement quand pousser.",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace",
    desc: "Vêtements, accessoires, compléments — sélectionnés par ton coach IA selon tes objectifs. Pas de pub. Que des recommandations pertinentes.",
  },
];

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

        {/* Mobile: morphing card stack */}
        <motion.div
          className="xl:hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <MorphingCardStack cards={features} />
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
