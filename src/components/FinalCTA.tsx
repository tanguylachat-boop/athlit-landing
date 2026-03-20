"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      ref={ref}
      className="relative py-24 md:py-40 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-volt/[0.04] rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-teal/[0.03] rounded-full blur-[150px] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-[600px] mx-auto px-6 md:px-12 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[11px] font-mono text-volt/60 uppercase tracking-[0.2em] mb-6"
        >
          Pret a commencer
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-5"
        >
          Pret a rencontrer
          <br />
          <span className="text-volt text-glow-volt">ton coach ?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted/60 mb-12 font-body max-w-md mx-auto"
        >
          Laisse ton email et sois parmi les premiers a acceder a Athlit.
          Places limitees.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ton@email.com"
                  required
                  className="flex-1 px-6 py-4 rounded-full bg-surface border border-white/[0.06] text-foreground font-body text-sm placeholder:text-muted/30 focus:outline-none focus:border-volt/30 focus:ring-1 focus:ring-volt/20 transition-all duration-300"
                />
                <button
                  type="submit"
                  className="group relative px-8 py-4 bg-volt text-background font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(205,255,0,0.35)] overflow-hidden font-body text-sm whitespace-nowrap"
                >
                  <span className="relative z-10">Rejoindre la Beta</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-col items-center gap-4"
              >
                {/* Success checkmark */}
                <div className="w-16 h-16 rounded-full bg-volt/[0.1] border border-volt/20 flex items-center justify-center">
                  <motion.svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: 0.2,
                    }}
                  >
                    <motion.path
                      d="M7 14l5 5L21 9"
                      stroke="#CDFF00"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                    />
                  </motion.svg>
                </div>

                <div>
                  <p className="font-display font-bold text-xl text-foreground mb-1">
                    Bienvenue dans la Beta
                  </p>
                  <p className="text-sm text-muted/60 font-body">
                    On te contacte tres vite a{" "}
                    <span className="text-volt/80">{email}</span>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
