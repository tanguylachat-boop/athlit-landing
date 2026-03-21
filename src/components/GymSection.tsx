"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const gymCards = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00FFB2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <line x1="7" y1="10" x2="7" y2="14" />
        <line x1="17" y1="10" x2="17" y2="14" />
      </svg>
    ),
    title: "Abonnement digital",
    description:
      "QR code et Apple Wallet pour un acces sans friction a votre salle.",
    badge: "QR + Apple Wallet",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00FFB2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="7" r="4" />
        <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      </svg>
    ),
    title: "Coach IA ou physique",
    description:
      "Offrez a vos membres un coach IA ou connectez vos coachs physiques.",
    badge: null,
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00FFB2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="7" r="4" />
        <circle cx="17" cy="7" r="4" />
        <path d="M3 21a6 6 0 0 1 12 0" />
        <path d="M15 21a6 6 0 0 1 6-6" />
      </svg>
    ),
    title: "Communaute et Defis",
    description:
      "Creez des defis inter-membres et renforcez l'engagement communautaire.",
    badge: null,
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00FFB2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    ),
    title: "Espace admin",
    description:
      "Tableau de bord complet pour suivre vos membres et vos performances.",
    badge: null,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export default function GymSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section id="salles-de-sport">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-8">
          <h2
            className="font-display text-4xl md:text-5xl font-bold"
            style={{
              background: "linear-gradient(135deg, #00FFB2 0%, #3B82F6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Athlit pour les salles de sport
          </h2>
          <p className="text-muted text-lg mt-4">
            Une solution complete pour digitaliser votre salle.
          </p>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-16">
          <span className="font-mono text-xs bg-teal/10 text-teal px-4 py-1.5 rounded-full tracking-wider">
            Suisse romande · Geneve &amp; Lausanne
          </span>
        </div>

        {/* Cards Grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {gymCards.map((card) => (
            <motion.div key={card.title} variants={cardVariants}>
              <div className="bg-surface border border-surface-lighter rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_0_20px_rgba(0,255,178,0.15),0_0_60px_rgba(0,255,178,0.05)]">
                {/* Icon */}
                <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-foreground mt-4">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm mt-2 leading-relaxed">
                  {card.description}
                </p>

                {/* Optional badge */}
                {card.badge && (
                  <span className="inline-block font-mono text-xs bg-teal/10 text-teal px-2 py-0.5 rounded mt-3">
                    {card.badge}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="flex justify-center mt-12">
          <button className="border-2 border-teal text-teal hover:bg-teal hover:text-black font-display font-semibold px-8 py-3.5 rounded-xl transition-all duration-300">
            Contactez-nous
          </button>
        </div>
      </div>
    </section>
  );
}
