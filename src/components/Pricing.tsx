"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const advantages = [
  "Body Scan IA complet",
  "Coach adaptatif illimite",
  "Correction posture temps reel",
  "Plan nutrition personnalise",
  "Programmes sur mesure",
  "Gamification et classements",
  "Acces prioritaire aux nouveautes",
];

function PriceCounter({ inView }: { inView: boolean }) {
  const [price, setPrice] = useState(19.9);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const controls = animate(19.9, 9.9, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setPrice(Math.round(v * 100) / 100),
    });
    return () => controls.stop();
  }, [inView]);

  return <>{price.toFixed(2)}</>;
}

function SpotsCounter({ inView }: { inView: boolean }) {
  const [count, setCount] = useState(200);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const controls = animate(200, 73, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView]);

  return <>{count}</>;
}

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-volt/[0.025] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative max-w-[480px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono text-volt/50 uppercase tracking-[0.25em] mb-5"
          >
            Tarif fondateurs
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-4xl md:text-5xl tracking-tight"
          >
            Un prix.{" "}
            <span className="text-volt text-glow-volt">Tout inclus.</span>
          </motion.h2>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-volt/[0.12] bg-surface/60 backdrop-blur-sm overflow-hidden"
        >
          {/* Glow top border */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-volt/50 to-transparent" />

          <div className="p-8 md:p-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-volt/[0.06] border border-volt/[0.1] mb-8">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-volt"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="text-[10px] font-mono text-volt/80 uppercase tracking-[0.1em]">
                Founders Beta
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display font-extrabold text-5xl md:text-6xl text-foreground">
                  <PriceCounter inView={isInView} />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-muted font-body">CHF/mois</span>
                  <span className="text-sm text-muted/30 line-through font-body">
                    19.90 CHF
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted/50 font-body">
                Prix bloque a vie pour les fondateurs.
              </p>
            </div>

            {/* Advantages */}
            <div className="space-y-4 mb-10">
              {advantages.map((adv, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center gap-3"
                >
                  <motion.svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="flex-shrink-0"
                  >
                    <circle cx="9" cy="9" r="8" stroke="#CDFF00" strokeWidth="1" opacity="0.2" />
                    <motion.path
                      d="M5.5 9l2.5 2.5L12.5 7"
                      stroke="#CDFF00"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={isInView ? { pathLength: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                    />
                  </motion.svg>
                  <span className="text-sm text-foreground/60 font-body">
                    {adv}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center justify-center w-full py-4 bg-volt text-background font-semibold rounded-full overflow-hidden font-body text-[15px]"
              animate={{
                boxShadow: [
                  "0 0 0px rgba(205,255,0,0.2)",
                  "0 0 30px rgba(205,255,0,0.35)",
                  "0 0 0px rgba(205,255,0,0.2)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="relative z-10">Rejoindre la Beta</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </motion.a>

            {/* Counter */}
            <div className="mt-6 text-center">
              <p className="text-xs text-muted/40 font-body">
                <span className="text-volt font-mono font-semibold">
                  <SpotsCounter inView={isInView} />
                </span>{" "}
                places restantes sur 200
              </p>
              <div className="mt-2.5 mx-auto w-40 h-1 rounded-full bg-white/[0.04] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "63.5%" } : {}}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-volt/60 to-volt/30"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
