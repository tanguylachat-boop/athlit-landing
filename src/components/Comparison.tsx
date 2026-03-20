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
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        className="flex-shrink-0"
        initial={{ opacity: 0, scale: 0.3 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <circle cx="11" cy="11" r="10" stroke="#CDFF00" strokeWidth="1.5" opacity="0.3" />
        <motion.path
          d="M6.5 11l3 3 5.5-6.5"
          stroke="#CDFF00"
          strokeWidth="1.8"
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
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        className="flex-shrink-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
      >
        <circle cx="11" cy="11" r="10" stroke="#6B6B80" strokeWidth="1" opacity="0.15" />
        <path d="M7.5 11h7" stroke="#6B6B80" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      className="flex-shrink-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <circle cx="11" cy="11" r="10" stroke="#6B6B80" strokeWidth="1" opacity="0.08" />
      <path
        d="M8 8l6 6M14 8l-6 6"
        stroke="#6B6B80"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.15"
      />
    </motion.svg>
  );
}

export default function Comparison() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="relative max-w-[800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-volt/50 uppercase tracking-[0.25em] mb-5"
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
            <span className="text-muted/30">le reste</span>
          </motion.h2>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-x-auto -mx-6 px-6"
        >
          <table
            className="w-full min-w-[560px] border-collapse rounded-2xl overflow-hidden"
            style={{ backgroundColor: "rgba(10,10,20,0.3)" }}
          >
            <thead>
              <tr className="border-b border-white/[0.04]">
                <th className="p-5 md:p-6 text-left w-[40%]" />
                <th
                  className="p-5 md:p-6 text-center w-[20%] border-x border-white/[0.04]"
                  style={{ backgroundColor: "rgba(205,255,0,0.04)" }}
                >
                  <span className="font-display font-bold text-sm text-volt">Athlit</span>
                </th>
                <th className="p-5 md:p-6 text-center w-[20%]">
                  <span className="font-body text-xs text-muted/40">Apps classiques</span>
                </th>
                <th className="p-5 md:p-6 text-center w-[20%]">
                  <span className="font-body text-xs text-muted/40">Coach humain</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < rows.length - 1 ? "border-b border-white/[0.03]" : ""}
                >
                  <td className="p-5 md:p-6">
                    <span className="text-sm text-foreground/60 font-body whitespace-nowrap">
                      {row.label}
                    </span>
                  </td>
                  <td
                    className="p-5 md:p-6 border-x border-white/[0.04]"
                    style={{ backgroundColor: "rgba(205,255,0,0.02)" }}
                  >
                    <div className="flex justify-center">
                      <CheckIcon active={row.athlit} delay={0.3 + i * 0.1} />
                    </div>
                  </td>
                  <td className="p-5 md:p-6">
                    <div className="flex justify-center">
                      <CheckIcon active={row.classic} delay={0.35 + i * 0.1} />
                    </div>
                  </td>
                  <td className="p-5 md:p-6">
                    <div className="flex justify-center">
                      <CheckIcon active={row.coach} delay={0.4 + i * 0.1} />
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
