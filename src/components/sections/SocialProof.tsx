"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const profiles = [
  "Tu t'entraînes mais tu stagnes depuis des mois",
  "Tu veux un vrai coach sans payer 150 CHF/h",
  "Tu veux progresser intelligemment, pas juste transpirer",
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 px-6 md:px-12">
      <div className="max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-xs font-mono font-medium text-[#CDFF00] tracking-widest uppercase">
            FAIT POUR TOI SI...
          </span>
        </motion.div>

        <div className="flex flex-col gap-4">
          {profiles.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="flex items-start gap-4 justify-center"
            >
              <div className="flex items-center gap-3 max-w-xl w-full">
                <span className="text-[#CDFF00] text-lg shrink-0">✓</span>
                <p className="text-[#E8E8ED] text-base md:text-lg font-body leading-relaxed">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
