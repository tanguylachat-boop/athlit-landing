"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const advantages = [
  "Body Scan IA illimité",
  "Coach adaptatif 24/7",
  "Correction posture temps réel",
  "Plan nutrition personnalisé",
  "Programmes générés sur mesure",
  "Gamification complète",
  "Accès prioritaire à tout",
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="tarif" ref={ref} className="py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono font-medium text-[#CDFF00] tracking-widest uppercase mb-4 block">
            OFFRE FONDATEURS
          </span>
          <h2 className="font-display font-[800] text-3xl md:text-5xl">
            <span className="text-[#F2F2FA]">9.90 CHF/mois. </span>
            <span className="text-[#CDFF00]">Ton coach ne prend jamais de pause.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[480px] mx-auto"
        >
          <div className="relative rounded-2xl border border-[#1E1E32] bg-[#0A0A14] p-8 overflow-hidden">
            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex px-4 py-1.5 rounded-full bg-[rgba(205,255,0,0.08)] border border-[rgba(205,255,0,0.2)] text-[#CDFF00] text-xs font-mono font-medium">
                FOUNDERS BETA
              </span>
            </div>

            {/* Compteur de places */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-6 rounded-full ${i < 7 ? "bg-[#CDFF00]" : "bg-[#1E1E32]"}`}
                  />
                ))}
              </div>
              <span className="text-[#CDFF00] text-xs font-mono">27 / 100 places</span>
            </div>

            {/* Prix */}
            <div className="text-center mb-2">
              <div className="flex items-baseline justify-center gap-3">
                <span className="text-[#6B6B8A] text-lg line-through font-body">
                  19.90
                </span>
                <span className="font-display font-[800] text-5xl text-[#F2F2FA]">
                  9.90
                </span>
                <span className="text-[#8E8EA0] text-sm font-body">
                  CHF/mois
                </span>
              </div>
            </div>

            <p className="text-center text-[#6B6B8A] text-xs font-mono mb-8">
              Prix bloqué à vie. Quand on ferme, c&apos;est fini.
            </p>

            {/* Avantages */}
            <ul className="flex flex-col gap-3 mb-8">
              {advantages.map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[rgba(205,255,0,0.1)] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#CDFF00]" />
                  </div>
                  <span className="text-[#F2F2FA] text-sm font-body">
                    {a}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document
                  .getElementById("rejoindre")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="w-full py-4 bg-[#CDFF00] text-[#04040A] font-body font-semibold text-sm rounded-xl glow-volt"
            >
              Rejoindre les 100 fondateurs
            </motion.button>

            <p className="text-center text-[#6B6B8A] text-xs font-mono mt-4">
              73 places restantes. Après, c&apos;est 19.90.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
