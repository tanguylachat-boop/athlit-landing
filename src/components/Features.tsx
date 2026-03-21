"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    title: "Body Scan IA",
    color: "#A855F7",
    pill: "ANALYSE",
    description:
      "Analyse complete de ta morphologie et de tes capacites en quelques secondes.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
      </svg>
    ),
  },
  {
    title: "Correction Posture",
    color: "#3B82F6",
    pill: "TEMPS REEL",
    description:
      "Detection et correction de ta posture pendant chaque exercice.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <polyline points="4,8 12,2 20,8" />
        <line x1="4" y1="14" x2="20" y2="14" />
      </svg>
    ),
  },
  {
    title: "Coach Adaptatif",
    color: "#CDFF00",
    pill: "IA",
    description:
      "Un programme qui evolue avec toi, seance apres seance.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CDFF00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" />
      </svg>
    ),
  },
  {
    title: "Nutrition IA",
    color: "#CDFF00",
    pill: "NUTRITION",
    description:
      "Plans nutritionnels personnalises selon tes objectifs et preferences.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CDFF00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="6" x2="12" y2="12" />
        <line x1="12" y1="12" x2="16" y2="16" />
      </svg>
    ),
  },
  {
    title: "Gamification",
    color: "#FF3B5C",
    pill: "MOTIVATION",
    description:
      "Defis, streaks et recompenses pour rester motive au quotidien.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF3B5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ),
  },
  {
    title: "Calibration J0",
    color: "#A855F7",
    pill: "ONBOARDING",
    description:
      "Evaluation complete des le premier jour pour un programme sur mesure.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="12" y1="8" x2="12" y2="16" />
      </svg>
    ),
  },
  {
    title: "Suivi Sommeil",
    color: "#3B82F6",
    pill: "RECOVERY",
    description:
      "Analyse de ton sommeil pour optimiser ta recuperation.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
  },
  {
    title: "Marketplace",
    color: "#F59E0B",
    pill: "MARKETPLACE",
    description:
      "Acces a du contenu premium et des programmes specialises.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <polyline points="6,7 12,2 18,7" />
        <line x1="12" y1="11" x2="12" y2="17" />
        <line x1="9" y1="14" x2="15" y2="14" />
      </svg>
    ),
  },
];

function FeatureCard({
  feature,
}: {
  feature: (typeof features)[number];
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 3;
    const rotateX = ((centerY - y) / centerY) * 3;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
    card.style.borderColor = "";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => {
        handleMouseMove(e);
        e.currentTarget.style.borderColor = `${feature.color}4D`;
      }}
      onMouseLeave={handleMouseLeave}
      className="bg-surface border border-surface-lighter rounded-2xl p-6 transition-all duration-200 ease-out"
      style={{ willChange: "transform" }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: `${feature.color}1A` }}
      >
        {feature.icon}
      </div>

      {/* Category pill */}
      <span
        className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full inline-block"
        style={{
          backgroundColor: `${feature.color}1A`,
          color: feature.color,
        }}
      >
        {feature.pill}
      </span>

      {/* Title */}
      <h3 className="font-display font-bold text-lg text-foreground mt-3">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="text-muted text-sm mt-2 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.1 });

  return (
    <section id="fonctionnalites">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="gradient-text font-display text-4xl md:text-5xl font-bold">
            Tout ce qu&apos;il te faut
          </h2>
          <p className="text-muted text-lg mt-4">
            Un ecosysteme complet pour transformer ton entrainement.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={cardVariants}>
              <FeatureCard feature={feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
