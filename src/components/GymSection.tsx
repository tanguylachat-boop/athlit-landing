"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const gymFeatures = [
  {
    title: "Abonnement digital",
    description:
      "Tes adherents souscrivent, renouvellent et gerent leur abonnement depuis l'app. Badge QR dans Apple Wallet.",
  },
  {
    title: "Coach IA ou physique",
    description:
      "Tes adherents choisissent entre le coach IA integre ou les coachs de ta salle avec reservation de seances.",
  },
  {
    title: "Communaute & Defis",
    description:
      "Espace communautaire prive pour ta salle. Cree des defis semaine/mois. Tes adherents partagent avec ton branding.",
  },
  {
    title: "Espace admin",
    description:
      "Gere tes adherents, ta comptabilite, tes coachs et ta communication depuis un dashboard dedie.",
  },
];

export default function GymSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gym" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-teal/[0.03] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-teal/60 uppercase tracking-[0.2em] mb-4"
          >
            Offre B2B
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-5"
          >
            Athlit pour les{" "}
            <span className="text-teal">salles de sport</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted/60 font-body max-w-xl mx-auto"
          >
            Transforme ta salle en salle connectee. Tes adherents gerent tout
            depuis l&apos;app.
          </motion.p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
          {gymFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative p-7 rounded-2xl bg-surface/50 border border-white/[0.04] hover:border-teal/[0.15] transition-colors duration-500 min-h-[180px]"
            >
              <div className="absolute inset-0 rounded-2xl bg-teal/[0.02] opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <h3 className="font-display font-bold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted/70 leading-relaxed font-body">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted/50 font-body mb-5">
            Vous etes une salle ?
          </p>
          <a
            href="mailto:hello@athlit.ch"
            className="inline-flex items-center justify-center px-8 py-4 bg-teal text-background font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,178,0.3)] font-body text-[15px]"
          >
            Contactez-nous
          </a>
          <p className="text-xs text-muted/40 font-body mt-5">
            Deploiement en Suisse romande &middot; Geneve &amp; Lausanne
          </p>
        </motion.div>
      </div>
    </section>
  );
}
