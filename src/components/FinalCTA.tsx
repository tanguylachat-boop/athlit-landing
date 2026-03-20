"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      ref={ref}
      className="relative py-32 md:py-44 overflow-hidden"
    >
      {/* Pulsing ambient glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(205,255,0,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,255,178,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative max-w-[600px] mx-auto px-6 md:px-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[11px] font-mono text-volt/50 uppercase tracking-[0.25em] mb-6"
        >
          Pret a commencer
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6"
        >
          Pret a rencontrer
          <br />
          <span className="text-volt text-glow-volt">ton coach ?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted/50 mb-14 font-body max-w-md mx-auto"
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
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="ton@email.com"
                    required
                    className="w-full px-6 py-4 rounded-full bg-surface border text-foreground font-body text-sm placeholder:text-muted/25 focus:outline-none transition-all duration-500"
                    style={{
                      borderColor: focused ? "rgba(205,255,0,0.3)" : "rgba(255,255,255,0.06)",
                      boxShadow: focused ? "0 0 30px rgba(205,255,0,0.1), 0 0 0 1px rgba(205,255,0,0.15)" : "none",
                    }}
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative px-8 py-4 bg-volt text-background font-semibold rounded-full overflow-hidden font-body text-sm whitespace-nowrap"
                  style={{
                    boxShadow: "0 0 20px rgba(205,255,0,0.2)",
                  }}
                >
                  <span className="relative z-10">Rejoindre la Beta</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-col items-center gap-5"
              >
                <motion.div
                  className="w-16 h-16 rounded-full bg-volt/[0.1] border border-volt/20 flex items-center justify-center"
                  animate={{ boxShadow: ["0 0 0px rgba(205,255,0,0)", "0 0 30px rgba(205,255,0,0.2)", "0 0 0px rgba(205,255,0,0)"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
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
                </motion.div>

                <div>
                  <p className="font-display font-bold text-xl text-foreground mb-1">
                    Bienvenue dans la Beta
                  </p>
                  <p className="text-sm text-muted/50 font-body">
                    On te contacte tres vite a{" "}
                    <span className="text-volt/70">{email}</span>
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
