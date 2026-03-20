"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";

const gymFeatures = [
  {
    title: "Abonnement digital",
    description:
      "Tes adherents souscrivent, renouvellent et gerent leur abonnement depuis l'app. Badge QR dans Apple Wallet.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="#00FFB2" strokeWidth="1.2" opacity="0.4" />
        <path d="M7 9h4M7 12h2" stroke="#00FFB2" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <rect x="14" y="9" width="4" height="5" rx="1" stroke="#00FFB2" strokeWidth="1" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Coach IA ou physique",
    description:
      "Tes adherents choisissent entre le coach IA integre ou les coachs de ta salle avec reservation de seances.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="8" cy="8" r="3" stroke="#00FFB2" strokeWidth="1.2" opacity="0.4" />
        <circle cx="16" cy="8" r="3" stroke="#00FFB2" strokeWidth="1.2" opacity="0.4" />
        <path d="M4 18c0-2.2 1.8-4 4-4s4 1.8 4 4M12 18c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#00FFB2" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Communaute & Defis",
    description:
      "Espace communautaire prive pour ta salle. Cree des defis semaine/mois. Tes adherents partagent avec ton branding.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z" stroke="#00FFB2" strokeWidth="1.2" opacity="0.4" fill="none" />
        <circle cx="12" cy="13" r="2" fill="#00FFB2" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Espace admin",
    description:
      "Gere tes adherents, ta comptabilite, tes coachs et ta communication depuis un dashboard dedie.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#00FFB2" strokeWidth="1.2" opacity="0.3" />
        <path d="M3 9h18M9 9v12" stroke="#00FFB2" strokeWidth="1.2" opacity="0.4" />
        <circle cx="15" cy="15" r="2" fill="#00FFB2" opacity="0.5" />
      </svg>
    ),
  },
];

function GymCard({
  feature,
  index,
  isInView,
}: {
  feature: (typeof gymFeatures)[0];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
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
        x: ((y - cy) / cy) * -6,
        y: ((x - cx) / cx) * 6,
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.2 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="group relative p-7 rounded-2xl bg-surface/50 border border-white/[0.04] hover:border-teal/[0.15] transition-all duration-500 min-h-[200px]"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: "inset 0 0 30px rgba(0,255,178,0.03), 0 0 40px rgba(0,255,178,0.04)" }}
      />
      <div className="w-11 h-11 rounded-xl bg-teal/[0.06] border border-teal/[0.08] flex items-center justify-center mb-5 group-hover:bg-teal/[0.1] transition-colors duration-500">
        {feature.icon}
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

export default function GymSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gym" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-teal/[0.03] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-teal/50 uppercase tracking-[0.25em] mb-5"
          >
            Offre B2B
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-6"
          >
            Athlit pour les{" "}
            <span className="text-teal">salles de sport</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted/50 font-body max-w-xl mx-auto text-base"
          >
            Transforme ta salle en salle connectee. Tes adherents gerent tout
            depuis l&apos;app.
          </motion.p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
          {gymFeatures.map((feature, i) => (
            <GymCard key={feature.title} feature={feature} index={i} isInView={isInView} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted/40 font-body mb-6">
            Vous etes une salle ?
          </p>
          <motion.a
            href="mailto:hello@athlit.ch"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-10 py-4 bg-teal text-background font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,178,0.25)] font-body text-[15px]"
          >
            Contactez-nous
          </motion.a>
          <p className="text-xs text-muted/30 font-body mt-6">
            Deploiement en Suisse romande &middot; Geneve &amp; Lausanne
          </p>
        </motion.div>
      </div>
    </section>
  );
}
