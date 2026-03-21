"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, X } from "lucide-react";

const rows = [
  { feature: "Body Scan IA", athlit: true, apps: false, coach: false },
  {
    feature: "Correction Posture temps réel",
    athlit: true,
    apps: false,
    coach: "partiel",
  },
  {
    feature: "Adaptation quotidienne auto",
    athlit: true,
    apps: false,
    coach: false,
  },
  {
    feature: "Nutrition IA intégrée",
    athlit: true,
    apps: false,
    coach: false,
  },
  {
    feature: "Disponible 24h/24, 7j/7",
    athlit: true,
    apps: true,
    coach: false,
  },
  {
    feature: "Moins de 10 CHF/mois",
    athlit: true,
    apps: true,
    coach: false,
  },
];

function CellIcon({
  value,
  inView,
  delay,
}: {
  value: boolean | string;
  inView: boolean;
  delay: number;
}) {
  if (value === true) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay }}
      >
        <Check className="w-5 h-5 text-[#CDFF00]" />
      </motion.div>
    );
  }
  if (value === "partiel") {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay }}
      >
        <span className="text-[#8E8EA0] text-xs font-mono">Partiel</span>
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={inView ? { scale: 1 } : {}}
      transition={{ duration: 0.3, delay }}
    >
      <X className="w-5 h-5 text-[#6B6B8A]" />
    </motion.div>
  );
}

export default function Comparison() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-medium text-[#CDFF00] tracking-widest uppercase mb-4 block">
            LA VÉRITÉ
          </span>
          <h2 className="font-display font-[800] text-3xl md:text-5xl">
            <span className="text-[#F2F2FA]">Athlit vs </span>
            <span className="text-[#CDFF00]">tout le reste</span>
          </h2>
        </motion.div>

        <div className="overflow-x-auto max-w-[800px] mx-auto">
          <table className="w-full min-w-[520px]">
            <thead>
              <tr className="border-b border-[#1E1E32]">
                <th className="text-left py-4 pr-4 text-[#8E8EA0] font-mono text-xs font-medium uppercase tracking-wider sticky left-0 bg-[#04040A] z-10 min-w-[130px]">
                  Fonctionnalité
                </th>
                <th className="py-4 px-4 text-center bg-[rgba(205,255,0,0.03)] rounded-t-xl">
                  <span className="text-[#CDFF00] font-display font-[800] text-sm">
                    Athlit
                  </span>
                </th>
                <th className="py-4 px-4 text-center text-[#8E8EA0] font-mono text-xs font-medium whitespace-nowrap">
                  Apps classiques
                </th>
                <th className="py-4 px-4 text-center text-[#8E8EA0] font-mono text-xs font-medium whitespace-nowrap">
                  Coach perso
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature} className="border-b border-[#1E1E32]/50">
                  <td className="py-4 pr-4 text-[#F2F2FA] text-sm font-body sticky left-0 bg-[#04040A] z-10">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 bg-[rgba(205,255,0,0.03)]">
                    <div className="flex justify-center">
                      <CellIcon
                        value={row.athlit}
                        inView={inView}
                        delay={0.1 + i * 0.08}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex justify-center">
                      <CellIcon
                        value={row.apps}
                        inView={inView}
                        delay={0.15 + i * 0.08}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex justify-center">
                      <CellIcon
                        value={row.coach}
                        inView={inView}
                        delay={0.2 + i * 0.08}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
