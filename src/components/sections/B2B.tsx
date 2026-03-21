"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CreditCard, Users, Trophy, LayoutDashboard } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const cards = [
  {
    icon: CreditCard,
    title: "Abonnement digital",
    desc: "Tes adherents souscrivent depuis l'app. Badge QR dans Apple Wallet pour scanner a l'entree. Fini les cartes en plastique.",
  },
  {
    icon: Users,
    title: "Coach IA ou physique",
    desc: "Tes adherents choisissent : le coach IA integre ou tes coachs avec reservation. Tu gardes le controle.",
  },
  {
    icon: Trophy,
    title: "Communaute & Defis",
    desc: "Espace prive pour ta salle. Defis semaine/mois. Classements. Tes adherents partagent leurs resultats avec TON branding.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard admin",
    desc: "Adherents, revenus, coachs, communication — tout dans un dashboard. Analytics en temps reel.",
  },
];

export default function B2B() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-32 px-6 md:px-12 bg-[#0A0A14]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-medium text-[#00FFB2] tracking-widest uppercase mb-4 block">
            POUR LES SALLES
          </span>
          <h2 className="font-display font-[800] text-3xl md:text-5xl mb-4">
            <span className="text-[#F2F2FA]">Tes adherents meritent </span>
            <span className="text-[#00FFB2]">mieux qu&apos;un PDF.</span>
          </h2>
          <p className="text-[#8E8EA0] text-base md:text-lg max-w-2xl leading-relaxed font-body">
            Transforme ta salle en salle connectee. Abonnements, coaching,
            communaute — tout dans une app a ton branding.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl border border-[#1E1E32] bg-[#04040A] p-6 overflow-hidden"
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
                <div className="w-10 h-10 rounded-lg bg-[rgba(0,255,178,0.08)] flex items-center justify-center mb-4">
                  <card.icon className="w-5 h-5 text-[#00FFB2]" />
                </div>
                <h3 className="font-display font-[800] text-lg text-[#F2F2FA] mb-2">
                  {card.title}
                </h3>
                <p className="text-[#8E8EA0] text-sm leading-relaxed font-body">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <span className="text-[#F2F2FA] text-sm font-body">
            Vous gerez une salle ?
          </span>
          <a
            href="mailto:hello@athlit.ch"
            className="px-6 py-2.5 rounded-full border border-[#00FFB2] text-[#00FFB2] text-sm font-body font-semibold hover:bg-[rgba(0,255,178,0.08)] transition-colors"
          >
            Contactez-nous
          </a>
        </motion.div>

        <p className="text-[#6B6B8A] text-xs font-mono mt-6">
          Deploiement en Suisse romande - Geneve &amp; Lausanne - CHF 490/mois
        </p>
      </div>
    </section>
  );
}
