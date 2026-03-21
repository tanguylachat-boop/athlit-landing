"use client";

import { useRef, useState, useCallback, type MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Scan,
  Eye,
  Brain,
  Apple,
  Trophy,
  Target,
  Moon,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  category: string;
  title: string;
  description: string;
  accent: string;
  Icon: LucideIcon;
}

const features: Feature[] = [
  {
    category: "VISION",
    title: "Body Scan IA",
    accent: "#00FFB2",
    Icon: Scan,
    description:
      "Analyse morphologique compl\u00e8te en 30 secondes. D\u00e9tection des d\u00e9s\u00e9quilibres, points faibles et potentiel de progression.",
  },
  {
    category: "TEMPS R\u00c9EL",
    title: "Correction Posture",
    accent: "#4DA6FF",
    Icon: Eye,
    description:
      "Vision par ordinateur en temps r\u00e9el. Chaque r\u00e9p\u00e9tition est analys\u00e9e et corrig\u00e9e instantan\u00e9ment.",
  },
  {
    category: "ADAPTATIF",
    title: "Coach Adaptatif",
    accent: "#CDFF00",
    Icon: Brain,
    description:
      "L\u2019IA ajuste charge, volume et intensit\u00e9 en fonction de ta fatigue, ton sommeil et ta progression.",
  },
  {
    category: "QUOTIDIEN",
    title: "Nutrition IA",
    accent: "#CDFF00",
    Icon: Apple,
    description:
      "Plan nutritionnel g\u00e9n\u00e9r\u00e9 selon tes objectifs, pr\u00e9f\u00e9rences et m\u00e9tabolisme. Ajust\u00e9 quotidiennement.",
  },
  {
    category: "SOCIAL",
    title: "Gamification",
    accent: "#FF4466",
    Icon: Trophy,
    description:
      "Syst\u00e8me de niveaux, d\u00e9fis hebdomadaires et classements. Transforme chaque s\u00e9ance en progression tangible.",
  },
  {
    category: "INSTANTAN\u00c9",
    title: "Calibration J0",
    accent: "#00FFB2",
    Icon: Target,
    description:
      "D\u00e8s la premi\u00e8re session, l\u2019IA construit ton profil complet. Pas de questionnaire. Que de la donn\u00e9e r\u00e9elle.",
  },
  {
    category: "R\u00c9CUP\u00c9RATION",
    title: "Suivi Sommeil",
    accent: "#4DA6FF",
    Icon: Moon,
    description:
      "Analyse ton sommeil et ta HRV. Le coach adapte ton programme selon ta r\u00e9cup\u00e9ration r\u00e9elle. Connect\u00e9 \u00e0 Apple Health.",
  },
  {
    category: "MARKETPLACE",
    title: "Boutique",
    accent: "#FFB800",
    Icon: ShoppingBag,
    description:
      "V\u00eatements, accessoires et compl\u00e9ments s\u00e9lectionn\u00e9s par ton coach IA selon tes objectifs.",
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(800px) rotateX(0deg) rotateY(0deg)");
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTransform(`perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`);
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTransform("perspective(800px) rotateX(0deg) rotateY(0deg)");
    setHovered(false);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="bg-[#0A0A14] rounded-[20px] p-7 min-h-[240px] relative overflow-hidden"
      style={{
        border: `1px solid ${hovered ? feature.accent + "4D" : "#1E1E32"}`,
        transform,
        transition: "transform 0.1s ease, border-color 0.3s ease",
      }}
    >
      {/* Category pill */}
      <span
        className="font-mono text-[10px] uppercase tracking-[0.1em] font-medium"
        style={{ color: feature.accent }}
      >
        {feature.category}
      </span>

      {/* Icon */}
      <div
        className="w-11 h-11 rounded-[14px] flex items-center justify-center mt-4 mb-5"
        style={{
          background: feature.accent + "1A",
          border: `1px solid ${feature.accent}33`,
        }}
      >
        <feature.Icon size={22} style={{ color: feature.accent }} />
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-[17px] text-[#F2F2FA] mb-2">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="font-body text-[13px] text-[#8E8EA0] leading-[1.6]">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="fonctionnalites" className="section-container">
      <p className="font-mono text-[12px] text-[#CDFF00] tracking-[0.15em] text-center">
        FONCTIONNALIT\u00c9S
      </p>
      <h2
        className="font-display font-extrabold text-center mt-4"
        style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
      >
        <span className="text-[#F2F2FA]">Huit modules. </span>
        <span className="text-[#CDFF00]">Un seul coach.</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
        {features.map((feature, i) => (
          <FeatureCard key={feature.title} feature={feature} index={i} />
        ))}
      </div>
    </section>
  );
}
