"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const brands = [
  "TechCrunch",
  "ProductHunt",
  "Swiss Startup Awards",
  "Forbes",
  "Web Summit",
  "Wired",
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-16 overflow-hidden relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Gradient fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#04040A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#04040A] to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-16 shrink-0">
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={i}
                className="text-[#6B6B8A] text-sm font-mono font-medium whitespace-nowrap tracking-widest uppercase"
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="animate-marquee flex items-center gap-16 shrink-0" aria-hidden>
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={i}
                className="text-[#6B6B8A] text-sm font-mono font-medium whitespace-nowrap tracking-widest uppercase"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
