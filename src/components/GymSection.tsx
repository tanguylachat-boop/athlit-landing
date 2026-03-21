"use client";

import { motion } from "framer-motion";
import { CreditCard, Users, Trophy, LayoutDashboard } from "lucide-react";
import clsx from "clsx";

const cards = [
  {
    icon: CreditCard,
    title: "Abonnement digital",
    description:
      "Tes adherents souscrivent, renouvellent et gerent leur abonnement depuis l'app. Badge QR dans Apple Wallet pour scanner a l'entree.",
  },
  {
    icon: Users,
    title: "Coach IA ou physique",
    description:
      "Tes adherents choisissent entre le coach IA integre ou les coachs de ta salle. Reservation de seances et messagerie integrees.",
  },
  {
    icon: Trophy,
    title: "Communaute et Defis",
    description:
      "Espace communautaire prive pour ta salle. Cree des defis semaine/mois avec classements. Tes adherents partagent avec ton branding.",
  },
  {
    icon: LayoutDashboard,
    title: "Espace admin complet",
    description:
      "Gere tes adherents, ta comptabilite, tes coachs et ta communication. Dashboard dedie avec analytics en temps reel.",
  },
];

export default function GymSection() {
  return (
    <section
      id="salles-de-sport"
      style={{ background: "#0A0A14" }}
    >
      <div
        className={clsx(
          "mx-auto max-w-[1200px]",
          "px-5 py-20 md:px-12 md:py-32"
        )}
      >
        {/* Label */}
        <p
          className="font-mono text-center"
          style={{
            fontSize: 12,
            color: "#00FFB2",
            letterSpacing: "0.15em",
          }}
        >
          POUR LES PROFESSIONNELS
        </p>

        {/* Title */}
        <h2
          className="font-display text-center mt-4"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          <span style={{ color: "#F2F2FA" }}>Athlit pour les</span>{" "}
          <span style={{ color: "#00FFB2" }}>salles de sport.</span>
        </h2>

        {/* Subtitle */}
        <p
          className="font-body mx-auto text-center mt-4"
          style={{
            fontSize: 17,
            fontWeight: 400,
            color: "#8E8EA0",
            maxWidth: 560,
          }}
        >
          Transforme ta salle en salle connectee. Tes adherents gerent tout
          depuis l&apos;app.
        </p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.12,
                }}
                viewport={{ once: true, amount: 0.15 }}
                className="group"
                style={{
                  background: "#10101C",
                  border: "1px solid #1E1E32",
                  borderRadius: 24,
                  padding: 32,
                  transition: "border-color 0.3s, transform 0.3s",
                }}
                whileHover={{
                  borderColor: "rgba(0,255,178,0.2)",
                  y: -4,
                }}
              >
                {/* Icon container */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "rgba(0,255,178,0.08)",
                    border: "1px solid rgba(0,255,178,0.15)",
                  }}
                >
                  <Icon size={24} color="#00FFB2" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3
                  className="font-display mt-5"
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#F2F2FA",
                  }}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p
                  className="font-body mt-2"
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: "#8E8EA0",
                    lineHeight: 1.6,
                  }}
                >
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p
            className="font-body"
            style={{ fontSize: 16, fontWeight: 500, color: "#D0D0E0" }}
          >
            Vous etes une salle de sport ?
          </p>

          <a
            href="mailto:hello@athlit.ch"
            className="inline-block mt-4 font-display transition-colors duration-300 hover:bg-[rgba(0,255,178,0.08)]"
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "#00FFB2",
              border: "1px solid #00FFB2",
              borderRadius: 999,
              padding: "16px 36px",
              background: "transparent",
            }}
          >
            Contactez-nous &rarr;
          </a>

          <p
            className="font-mono mt-4"
            style={{ fontSize: 12, color: "#6B6B8A" }}
          >
            Deploiement en Suisse romande &middot; Geneve et Lausanne
          </p>
        </div>
      </div>
    </section>
  );
}
