"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";

/* ── SVG Icons ── */
function BodyScanIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="2" width="20" height="24" rx="3" stroke="#CDFF00" strokeWidth="1.2" opacity="0.3" />
      <path d="M14 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" fill="#CDFF00" opacity="0.6" />
      <path d="M14 8v6M14 14l-3 5M14 14l3 5M11 10h6" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M4 9h2M22 9h2M4 19h2M22 19h2" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function PostureIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 4a2 2 0 100 4 2 2 0 000-4z" fill="#CDFF00" opacity="0.6" />
      <path d="M14 9v5l-2 6M14 14l2 6M10 12h8" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M8 14l-2 3M20 14l2 3" stroke="#00FFB2" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
      <circle cx="14" cy="14" r="11" stroke="#CDFF00" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}

function CoachIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="5" y="5" width="18" height="18" rx="4" stroke="#CDFF00" strokeWidth="1.2" opacity="0.3" />
      <path d="M10 14h8M14 10v8" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <circle cx="14" cy="14" r="3" stroke="#CDFF00" strokeWidth="1.2" />
      <path d="M14 4v2M14 22v2M4 14h2M22 14h2" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

function NutritionIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M7 22V10a7 7 0 0114 0v12" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
      <path d="M10 16h8M12 12h4M11 20h6" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="14" cy="8" r="1.5" fill="#CDFF00" opacity="0.5" />
    </svg>
  );
}

function GamificationIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <polygon points="14,3 17,10 25,11 19,17 21,25 14,21 7,25 9,17 3,11 11,10" stroke="#CDFF00" strokeWidth="1.2" fill="none" opacity="0.3" />
      <polygon points="14,8 15.5,12 20,12.5 17,15.5 18,20 14,17.5 10,20 11,15.5 8,12.5 12.5,12" fill="#CDFF00" opacity="0.15" />
      <circle cx="14" cy="14" r="2" fill="#CDFF00" opacity="0.6" />
    </svg>
  );
}

function CalibrationIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="#CDFF00" strokeWidth="0.8" opacity="0.2" />
      <circle cx="14" cy="14" r="6" stroke="#CDFF00" strokeWidth="1" opacity="0.35" />
      <circle cx="14" cy="14" r="2.5" fill="#CDFF00" opacity="0.6" />
      <path d="M14 2v4M14 22v4M2 14h4M22 14h4" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.25" />
      <path d="M7 7l2 2M19 19l2 2M7 21l2-2M19 7l2-2" stroke="#CDFF00" strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}

function SleepIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M20 14a8 8 0 01-12.9 6.3A8 8 0 0017.3 7.1 8 8 0 0020 14z" stroke="#CDFF00" strokeWidth="1.2" opacity="0.5" />
      <path d="M16 6l2 0 0 2M18 4l2 0 0 2M20 2l2 0 0 2" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <circle cx="12" cy="14" r="3" stroke="#CDFF00" strokeWidth="1" opacity="0.3" />
      <path d="M12 11v3l2 1" stroke="#CDFF00" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function MarketplaceIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M6 10h16v12a2 2 0 01-2 2H8a2 2 0 01-2-2V10z" stroke="#CDFF00" strokeWidth="1.2" opacity="0.3" />
      <path d="M6 10l2-6h12l2 6" stroke="#CDFF00" strokeWidth="1.2" opacity="0.5" />
      <path d="M10 10v2a4 4 0 008 0v-2" stroke="#CDFF00" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      <circle cx="14" cy="18" r="2" fill="#CDFF00" opacity="0.6" />
    </svg>
  );
}

const features = [
  {
    title: "Body Scan IA",
    description:
      "Analyse morphologique complete en 30 secondes. Detection des desequilibres, points faibles et potentiel de progression.",
    Icon: BodyScanIcon,
    tag: "Vision",
  },
  {
    title: "Correction Posture",
    description:
      "Vision par ordinateur en temps reel. Chaque repetition est analysee et corrigee instantanement.",
    Icon: PostureIcon,
    tag: "Temps reel",
  },
  {
    title: "Coach Adaptatif",
    description:
      "L'IA ajuste charge, volume et intensite en fonction de ta fatigue, ton sommeil et ta progression.",
    Icon: CoachIcon,
    tag: "Adaptatif",
  },
  {
    title: "Nutrition IA",
    description:
      "Plan nutritionnel genere selon tes objectifs, preferences et metabolisme. Ajuste quotidiennement.",
    Icon: NutritionIcon,
    tag: "Quotidien",
  },
  {
    title: "Gamification",
    description:
      "Systeme de niveaux, defis hebdomadaires et classements. Transforme chaque seance en progression tangible.",
    Icon: GamificationIcon,
    tag: "Social",
  },
  {
    title: "Calibration J0",
    description:
      "Des la premiere session, l'IA construit ton profil complet. Pas de questionnaire. Que de la donnee reelle.",
    Icon: CalibrationIcon,
    tag: "Instantane",
  },
  {
    title: "Suivi Sommeil",
    description:
      "Analyse ton sommeil et ta HRV. Le coach adapte ton programme selon ta recuperation reelle. Connecte a Apple Health.",
    Icon: SleepIcon,
    tag: "Recovery",
  },
  {
    title: "Marketplace",
    description:
      "Vetements, accessoires et complements selectionnes par ton coach IA. Recommandations personnalisees selon tes objectifs.",
    Icon: MarketplaceIcon,
    tag: "Shopping",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      setRotate({
        x: ((y - cy) / cy) * -8,
        y: ((x - cx) / cx) * 8,
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
  }, []);

  const { Icon } = feature;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="group relative p-7 rounded-2xl bg-surface/50 border border-white/[0.04] hover:border-volt/[0.15] transition-all duration-500 min-h-[220px] flex flex-col"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: "inset 0 0 30px rgba(205,255,0,0.03), 0 0 40px rgba(205,255,0,0.04)" }}
      />

      {/* Tag */}
      <div className="absolute top-6 right-6">
        <span className="text-[9px] font-mono text-muted/40 uppercase tracking-[0.15em]">
          {feature.tag}
        </span>
      </div>

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-volt/[0.06] border border-volt/[0.08] flex items-center justify-center mb-6 group-hover:bg-volt/[0.1] group-hover:border-volt/[0.15] transition-colors duration-500">
        <Icon />
      </div>

      <h3 className="font-display font-bold text-lg text-foreground mb-3">
        {feature.title}
      </h3>
      <p className="text-sm text-muted/60 leading-relaxed font-body">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-volt/[0.02] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-volt/50 uppercase tracking-[0.25em] mb-5"
          >
            Fonctionnalites
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight"
          >
            Huit modules.{" "}
            <span className="text-volt text-glow-volt">Un seul coach.</span>
          </motion.h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
