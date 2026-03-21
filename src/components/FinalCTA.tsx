"use client";

import { useRef, useState, useMemo, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════
   CONFETTI PARTICLE
   ═══════════════════════════════════════════ */

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotation: number;
  color: string;
  size: number;
}

function ConfettiEffect() {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 500,
      y: (Math.random() - 0.5) * 400 - 200,
      rotation: Math.random() * 720 - 360,
      color: Math.random() > 0.5 ? "#CDFF00" : "#00FFB2",
      size: Math.random() * 8 + 4,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "0%" : "50%",
          }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            rotate: p.rotation,
            scale: 0.5,
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   TITLE WORD ANIMATION
   ═══════════════════════════════════════════ */

const titleContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const titleWordVariant = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) return;

      // Trigger ripple from button center
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setRipple({
          x: rect.width / 2,
          y: rect.height / 2,
        });
        setTimeout(() => setRipple(null), 600);
      }

      setTimeout(() => {
        setSubmitted(true);
      }, 300);
    },
    [email]
  );

  const titleWords = ["Pret", "a", "rencontrer", "ton", "coach", "?"];

  return (
    <section
      id="rejoindre"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      {/* Ambient gradient orbs */}
      <motion.div
        className="absolute pointer-events-none z-0"
        style={{
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(205,255,0,0.1) 0%, transparent 70%)",
          top: "20%",
          left: "10%",
        }}
        animate={{
          x: [0, 30, -20, 10, 0],
          y: [0, -20, 15, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute pointer-events-none z-0"
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,255,178,0.08) 0%, transparent 70%)",
          bottom: "15%",
          right: "15%",
        }}
        animate={{
          x: [0, -25, 15, -5, 0],
          y: [0, 15, -25, 10, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute pointer-events-none z-0"
        style={{
          width: 250,
          height: 250,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(205,255,0,0.06) 0%, transparent 70%)",
          top: "50%",
          right: "5%",
        }}
        animate={{
          x: [0, 20, -15, 5, 0],
          y: [0, -10, 20, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Title with word-by-word reveal */}
          <motion.h2
            className="font-display text-4xl md:text-5xl font-extrabold text-foreground"
            variants={titleContainerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {titleWords.map((word, i) => (
              <motion.span
                key={`title-${i}`}
                variants={titleWordVariant}
                className={`inline-block mr-[0.3em] ${
                  word === "coach" ? "gradient-text" : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-muted text-lg mt-6"
          >
            Rejoins les fondateurs et transforme ton entrainement.
          </motion.p>

          {/* Form / Success state */}
          <div className="mt-10 relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.6, delay: 1 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ton@email.com"
                    required
                    className="bg-surface border border-surface-lighter rounded-xl px-6 py-4 text-foreground font-body flex-1 placeholder:text-muted outline-none transition-all duration-300 focus:border-volt focus:shadow-[0_0_20px_rgba(205,255,0,0.15),0_0_40px_rgba(205,255,0,0.05)]"
                  />
                  <button
                    ref={buttonRef}
                    type="submit"
                    className="relative overflow-hidden bg-volt text-black font-display font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(205,255,0,0.4),0_0_60px_rgba(205,255,0,0.15)] active:scale-[0.98]"
                  >
                    <span className="relative z-10">Rejoindre</span>
                    {/* Ripple effect */}
                    {ripple && (
                      <span
                        className="absolute rounded-full bg-white/30 pointer-events-none"
                        style={{
                          left: ripple.x,
                          top: ripple.y,
                          width: 20,
                          height: 20,
                          marginLeft: -10,
                          marginTop: -10,
                          animation: "ripple 0.6s ease-out forwards",
                        }}
                      />
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative flex flex-col items-center gap-4"
                >
                  {/* Confetti */}
                  <ConfettiEffect />

                  {/* Success message */}
                  <div className="w-16 h-16 rounded-full bg-volt/10 flex items-center justify-center">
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
                  <p className="font-display text-2xl font-bold text-foreground">
                    Bienvenue parmi les fondateurs
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
