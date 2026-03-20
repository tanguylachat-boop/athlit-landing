"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const rows = [
  { label: "Body Scan IA", athlit: true, classic: false, coach: false },
  { label: "Correction Posture", athlit: true, classic: false, coach: "partial" as const },
  { label: "Adaptation auto", athlit: true, classic: false, coach: "partial" as const },
  { label: "Nutrition IA", athlit: true, classic: "partial" as const, coach: true },
  { label: "Disponibilite 24/7", athlit: true, classic: true, coach: false },
  { label: "Prix accessible", athlit: true, classic: true, coach: false },
];

function CheckIcon({ active, delay }: { active: boolean | "partial"; delay: number }) {
  if (active === true) {
    return (
      <motion.svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="flex-shrink-0"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
      >
        <circle cx="10" cy="10" r="9" stroke="#CDFF00" strokeWidth="1.5" opacity="0.3" />
        <motion.path
          d="M6 10l3 3 5-6"
          stroke="#CDFF00"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: delay + 0.2 }}
        />
      </motion.svg>
    );
  }

  if (active === "partial") {
    return (
      <motion.svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="flex-shrink-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay }}
      >
        <circle cx="10" cy="10" r="9" stroke="#6B6B80" strokeWidth="1" opacity="0.2" />
        <path d="M7 10h6" stroke="#6B6B80" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="flex-shrink-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
    >
      <circle cx="10" cy="10" r="9" stroke="#6B6B80" strokeWidth="1" opacity="0.1" />
      <path
        d="M7.5 7.5l5 5M12.5 7.5l-5 5"
        stroke="#6B6B80"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.2"
      />
    </motion.svg>
  );
}

export default function Comparison() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-[800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-volt/60 uppercase tracking-[0.2em] mb-4"
          >
            Comparaison
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight"
          >
            Athlit vs{" "}
            <span className="text-muted/40">le reste</span>
          </motion.h2>
        </div>

        {/* Table wrapper — scrollable on small screens */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-x-auto -mx-6 px-6"
        >
          <table className="w-full min-w-[560px] border-collapse rounded-2xl overflow-hidden" style={{ backgroundColor: "rgba(10,10,20,0.3)" }}>
            <thead>
              <tr className="border-b border-white/[0.04]">
                <th className="p-4 md:p-5 text-left w-[40%]" />
                <th className="p-4 md:p-5 text-center w-[20%] border-x border-white/[0.04]" style={{ backgroundColor: "rgba(205,255,0,0.03)" }}>
                  <span className="font-display font-bold text-sm text-volt">Athlit</span>
                </th>
                <th className="p-4 md:p-5 text-center w-[20%]">
                  <span className="font-body text-xs text-muted/50">Apps classiques</span>
                </th>
                <th className="p-4 md:p-5 text-center w-[20%]">
                  <span className="font-body text-xs text-muted/50">Coach humain</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < rows.length - 1 ? "border-b border-white/[0.03]" : ""}
                >
                  <td className="p-4 md:p-5">
                    <span className="text-sm text-foreground/70 font-body whitespace-nowrap">
                      {row.label}
                    </span>
                  </td>
                  <td className="p-4 md:p-5 border-x border-white/[0.04]" style={{ backgroundColor: "rgba(205,255,0,0.015)" }}>
                    <div className="flex justify-center">
                      <CheckIcon active={row.athlit} delay={i * 0.08} />
                    </div>
                  </td>
                  <td className="p-4 md:p-5">
                    <div className="flex justify-center">
                      <CheckIcon active={row.classic} delay={i * 0.08 + 0.05} />
                    </div>
                  </td>
                  <td className="p-4 md:p-5">
                    <div className="flex justify-center">
                      <CheckIcon active={row.coach} delay={i * 0.08 + 0.1} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
