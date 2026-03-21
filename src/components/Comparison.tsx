"use client";

import { motion } from "framer-motion";

const rows = [
  { label: "Body Scan IA", athlit: true, apps: false, coach: false },
  { label: "Correction Posture", athlit: true, apps: false, coach: true },
  { label: "Adaptation auto", athlit: true, apps: false, coach: false },
  { label: "Nutrition IA", athlit: true, apps: true, coach: false },
  { label: "Disponibilit\u00e9 24/7", athlit: true, apps: true, coach: false },
  { label: "Prix accessible", athlit: true, apps: true, coach: false },
];

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="12" fill="#CDFF00" />
      <path d="M7 12.5l3 3 7-7" stroke="#04040A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="12" fill="#1E1E32" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="#6B6B8A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Cell({ value, rowIdx, colIdx }: { value: boolean; rowIdx: number; colIdx: number }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: rowIdx * 0.1 + colIdx * 0.05,
      }}
      className="flex justify-center"
    >
      {value ? <CheckIcon /> : <XIcon />}
    </motion.div>
  );
}

export default function Comparison() {
  return (
    <section className="section-container">
      <p className="font-mono text-[12px] text-[#CDFF00] tracking-[0.15em] text-center">
        COMPARAISON
      </p>
      <h2
        className="font-display font-extrabold text-center mt-4"
        style={{ fontSize: "clamp(28px, 4vw, 40px)" }}
      >
        <span className="text-[#F2F2FA]">Athlit vs </span>
        <span className="text-[#CDFF00]">le reste</span>
      </h2>

      <div className="mt-16 max-w-[800px] mx-auto overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-left py-4 px-4 w-[40%]" />
              <th className="py-4 px-4 font-display font-bold text-[15px] text-[#CDFF00] bg-[rgba(205,255,0,0.03)] rounded-t-lg">
                Athlit
              </th>
              <th className="py-4 px-4 font-display font-bold text-[15px] text-[#8E8EA0]">
                Apps classiques
              </th>
              <th className="py-4 px-4 font-display font-bold text-[15px] text-[#8E8EA0]">
                Coach humain
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={row.label} className="border-b border-[#1E1E32]">
                <td className="py-[18px] px-4 font-body font-medium text-[14px] text-[#D0D0E0]">
                  {row.label}
                </td>
                <td className="py-[18px] px-4 bg-[rgba(205,255,0,0.03)]">
                  <Cell value={row.athlit} rowIdx={ri} colIdx={0} />
                </td>
                <td className="py-[18px] px-4">
                  <Cell value={row.apps} rowIdx={ri} colIdx={1} />
                </td>
                <td className="py-[18px] px-4">
                  <Cell value={row.coach} rowIdx={ri} colIdx={2} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
