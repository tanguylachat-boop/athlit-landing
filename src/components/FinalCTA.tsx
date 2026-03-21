"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) return;
      setSubmitted(true);
    },
    [email]
  );

  return (
    <section
      id="rejoindre"
      ref={sectionRef}
      className="section-container relative overflow-hidden"
    >
      {/* Ambient glow orb — left, #CDFF00 */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#CDFF00",
          filter: "blur(80px)",
          opacity: 0.06,
          top: "30%",
          left: "5%",
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Ambient glow orb — right, #00FFB2 */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 250,
          height: 250,
          borderRadius: "50%",
          background: "#00FFB2",
          filter: "blur(80px)",
          opacity: 0.06,
          bottom: "20%",
          right: "8%",
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Label */}
        <motion.span
          className="font-mono text-[12px] tracking-[0.15em] text-[#CDFF00]"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          PRET A COMMENCER
        </motion.span>

        {/* Title */}
        <motion.h2
          className="font-display font-[800] mt-5"
          style={{ fontSize: "clamp(28px, 4vw, 40px)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className="text-[#F2F2FA]">Pret a rencontrer</span>{" "}
          <span className="text-[#CDFF00]">ton coach ?</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="font-body font-normal text-[16px] text-[#8E8EA0] mt-4 max-w-[480px]"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Laisse ton email et sois parmi les premiers a acceder a Athlit.
          Places limitees.
        </motion.p>

        {/* Form */}
        <div className="mt-10 w-full max-w-[480px]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                transition={{ duration: 0.6, delay: 0.45 }}
                onSubmit={handleSubmit}
                className={clsx(
                  "flex flex-col sm:flex-row gap-3"
                )}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ton@email.com"
                  required
                  className={clsx(
                    "flex-1 bg-[#0A0A14] border border-[#1E1E32] rounded-[14px]",
                    "px-5 py-4 text-[#F2F2FA] font-body font-normal text-[15px]",
                    "placeholder:text-[#6B6B8A] outline-none",
                    "transition-all duration-300",
                    "focus:border-[#CDFF00] focus:shadow-[0_0_20px_rgba(205,255,0,0.1)]"
                  )}
                />
                <motion.button
                  type="submit"
                  className={clsx(
                    "bg-[#CDFF00] rounded-[14px] px-8 py-4",
                    "font-display font-bold text-[15px] text-[#04040A]",
                    "whitespace-nowrap cursor-pointer"
                  )}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Rejoindre la Beta
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#CDFF00]/10 flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#CDFF00"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline
                      points="4,12 10,18 20,6"
                      className="animate-check"
                    />
                  </svg>
                </div>
                <p className="font-display text-2xl font-bold text-[#F2F2FA]">
                  Bienvenue parmi les premiers
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
