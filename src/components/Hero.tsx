"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ChevronDown } from "lucide-react";

/* ═══════════════════════════════════════════
   ANIMATED COUNTER
   Uses useMotionValue + useSpring for 2s count
   ═══════════════════════════════════════════ */

function AnimatedCounter({
  target,
  label,
  inView,
}: {
  target: number | string;
  label: string;
  inView: boolean;
}) {
  const isNumeric = typeof target === "number";
  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    stiffness: 40,
    damping: 25,
    mass: 1,
  });
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (inView && isNumeric) {
      motionVal.set(target as number);
    }
  }, [inView, motionVal, target, isNumeric]);

  useEffect(() => {
    const unsubscribe = springVal.on("change", (v) => {
      setDisplayed(Math.round(v));
    });
    return unsubscribe;
  }, [springVal]);

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span
        style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: "28px",
          color: "#CDFF00",
          lineHeight: 1.2,
        }}
      >
        {isNumeric ? displayed : target}
      </span>
      <span
        style={{
          fontFamily: "var(--font-outfit)",
          fontWeight: 400,
          fontSize: "13px",
          color: "#6B6B8A",
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   BRAIN / NEURAL NETWORK SVG ICON
   ═══════════════════════════════════════════ */

function BrainIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a4 4 0 0 1 4 4c0 .6-.1 1.2-.4 1.7A4 4 0 0 1 18 11.5c0 1-.4 2-1 2.8.4.8.6 1.7.6 2.7a4.5 4.5 0 0 1-4.5 4.5c-.8 0-1.5-.2-2.1-.5" />
      <path d="M12 2a4 4 0 0 0-4 4c0 .6.1 1.2.4 1.7A4 4 0 0 0 6 11.5c0 1 .4 2 1 2.8-.4.8-.6 1.7-.6 2.7a4.5 4.5 0 0 0 4.5 4.5c.8 0 1.5-.2 2.1-.5" />
      <path d="M12 2v19.5" />
      <path d="M8 8.5h8" />
      <path d="M7.5 12h9" />
      <path d="M8 15.5h8" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   PHONE MOCKUP
   ═══════════════════════════════════════════ */

function PhoneMockup() {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = 82;
  const dashArray = (progress / 100) * circumference;
  const dashGap = circumference - dashArray;

  return (
    <div style={{ position: "relative" }}>
      {/* Glow behind phone */}
      <div
        style={{
          position: "absolute",
          zIndex: -1,
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(205,255,0,0.1), transparent 70%)",
          filter: "blur(60px)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Phone with float animation */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ perspective: "1200px" }}
      >
        <div
          style={{
            width: "280px",
            height: "560px",
            borderRadius: "44px",
            background: "#0A0A14",
            border: "1.5px solid rgba(255,255,255,0.06)",
            boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
            transform: "perspective(1200px) rotateY(-6deg) rotateX(2deg)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Notch */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "120px",
              height: "28px",
              borderRadius: "0 0 16px 16px",
              background: "#04040A",
              zIndex: 10,
            }}
          />

          {/* Phone content */}
          <div style={{ padding: "16px", paddingTop: "44px" }}>
            {/* Header */}
            <div
              style={{
                fontFamily: "var(--font-syne)",
                fontWeight: 800,
                fontSize: "13px",
                color: "#CDFF00",
                letterSpacing: "0.06em",
              }}
            >
              ATHLIT
            </div>

            {/* Briefing card */}
            <div
              style={{
                marginTop: "48px",
                background: "#12121C",
                borderRadius: "16px",
                padding: "14px",
                border: "1px solid #1E1E32",
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "center",
              }}
            >
              {/* Gradient circle with icon */}
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #CDFF00, #00FFB2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontWeight: 500,
                    fontSize: "12px",
                    color: "#D0D0E0",
                    lineHeight: 1.4,
                  }}
                >
                  Recovery 82%. Pret a performer.
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "10px",
                    color: "#6B6B8A",
                    marginTop: "2px",
                  }}
                >
                  Briefing du matin
                </div>
              </div>
            </div>

            {/* Recovery ring */}
            <div
              style={{
                marginTop: "56px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "90px",
                  height: "90px",
                }}
              >
                <svg
                  width="90"
                  height="90"
                  viewBox="0 0 90 90"
                  style={{ transform: "rotate(-90deg)" }}
                >
                  <circle
                    cx="45"
                    cy="45"
                    r={radius}
                    fill="none"
                    stroke="#1E1E32"
                    strokeWidth="5"
                  />
                  <circle
                    cx="45"
                    cy="45"
                    r={radius}
                    fill="none"
                    stroke="#00FFB2"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${dashArray} ${dashGap}`}
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontWeight: 800,
                      fontSize: "24px",
                      color: "#00FFB2",
                      lineHeight: 1,
                    }}
                  >
                    82
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      fontSize: "8px",
                      color: "#6B6B8A",
                      letterSpacing: "0.05em",
                      marginTop: "2px",
                    }}
                  >
                    RECOVERY
                  </span>
                </div>
              </div>
            </div>

            {/* CTA button */}
            <div
              style={{
                marginTop: "48px",
                background: "#CDFF00",
                borderRadius: "12px",
                padding: "10px 0",
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 700,
                  fontSize: "11px",
                  color: "#04040A",
                  letterSpacing: "0.04em",
                }}
              >
                COMMENCER LA SEANCE
              </span>
            </div>

            {/* 2 mini cards */}
            <div
              style={{
                marginTop: "40px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "6px",
              }}
            >
              <div
                style={{
                  background: "#12121C",
                  borderRadius: "12px",
                  padding: "10px",
                }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    color: "#6B6B8A",
                    marginBottom: "4px",
                  }}
                >
                  Proteines
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 700,
                    fontSize: "15px",
                    color: "#CDFF00",
                  }}
                >
                  124g
                </div>
              </div>
              <div
                style={{
                  background: "#12121C",
                  borderRadius: "12px",
                  padding: "10px",
                }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    color: "#6B6B8A",
                    marginBottom: "4px",
                  }}
                >
                  Streak
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 700,
                    fontSize: "15px",
                    color: "#00FFB2",
                  }}
                >
                  12j
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   HERO MAIN COMPONENT
   ═══════════════════════════════════════════ */

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  // After 2.5s, set introComplete to true
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIntroComplete(true);
    }, 2500);
    return () => clearTimeout(timeout);
  }, []);

  /* Title words with stagger */
  const line1Words = ["Ton", "corps."];
  const line2Words = ["Pilote", "par", "l\u2019IA."];

  /* Stats visibility */
  const statsInView = introComplete;

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#04040A",
        minHeight: "100vh",
        paddingTop: "128px",
        paddingBottom: "128px",
      }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Perspective grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage: `
            repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0px, transparent 1px, transparent 60px),
            repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0px, transparent 1px, transparent 60px)
          `,
          backgroundSize: "60px 60px",
          perspectiveOrigin: "50% 40%",
          transform: "perspective(600px) rotateX(45deg)",
          transformOrigin: "center 40%",
        }}
      />

      {/* ═══ INTRO ANIMATION ═══ */}
      <AnimatePresence>
        {!introComplete && (
          <motion.div
            className="absolute inset-0 z-30"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
            exit={{ opacity: 0, y: -60, scale: 0.85 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {/* Gradient circle with brain icon */}
            <motion.div
              style={{ position: "relative" }}
              initial={{ y: -200, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 14,
                mass: 1,
                delay: 0,
              }}
            >
              {/* Pulsing radial glow behind the circle */}
              <motion.div
                style={{
                  position: "absolute",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(205,255,0,0.15), rgba(0,255,178,0.05), transparent 70%)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  filter: "blur(30px)",
                }}
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [0.9, 1.1, 0.9],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* The gradient circle */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #CDFF00, #00FFB2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <BrainIcon />
              </div>
            </motion.div>

            {/* Intro text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              style={{
                fontFamily: "var(--font-syne)",
                fontWeight: 500,
                fontSize: "18px",
                color: "#A8A8C0",
                marginTop: "24px",
                textAlign: "center",
              }}
            >
              Ton coach personnel IA est enfin la.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO CONTENT (after intro) ═══ */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 48px",
              position: "relative",
              zIndex: 10,
              minHeight: "calc(100vh - 256px)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div className="flex flex-col lg:flex-row w-full" style={{ gap: "64px", alignItems: "center" }}>
              {/* ═══ LEFT COLUMN (55%) ═══ */}
              <div
                className="w-full lg:w-[55%]"
                style={{ display: "flex", flexDirection: "column" }}
              >
                {/* Badge pill */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ marginBottom: "24px" }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 20px",
                      borderRadius: "999px",
                      background: "rgba(205,255,0,0.05)",
                      border: "1px solid rgba(205,255,0,0.15)",
                    }}
                  >
                    {/* Pulsing green dot */}
                    <span
                      style={{
                        position: "relative",
                        width: "8px",
                        height: "8px",
                      }}
                    >
                      <span
                        className="animate-pulse-dot"
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "50%",
                          background: "#00FFB2",
                        }}
                      />
                      <span
                        style={{
                          position: "relative",
                          display: "block",
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "#00FFB2",
                        }}
                      />
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-ibm-plex-mono)",
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#CDFF00",
                        letterSpacing: "0.05em",
                      }}
                    >
                      FOUNDERS BETA — 73 PLACES
                    </span>
                  </div>
                </motion.div>

                {/* Title */}
                <div style={{ marginBottom: "24px" }}>
                  <h1
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontWeight: 800,
                      fontSize: "clamp(44px, 7vw, 80px)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    <span style={{ display: "block" }}>
                      {line1Words.map((word, i) => (
                        <motion.span
                          key={`l1-${i}`}
                          initial={{
                            opacity: 0,
                            y: 25,
                            filter: "blur(8px)",
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                          }}
                          transition={{
                            duration: 0.5,
                            delay: 0.3 + i * 0.12,
                            ease: "easeOut",
                          }}
                          style={{
                            display: "inline-block",
                            marginRight: "0.25em",
                            color: "#F2F2FA",
                          }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                    <span style={{ display: "block" }}>
                      {line2Words.map((word, i) => (
                        <motion.span
                          key={`l2-${i}`}
                          initial={{
                            opacity: 0,
                            y: 25,
                            filter: "blur(8px)",
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                          }}
                          transition={{
                            duration: 0.5,
                            delay:
                              0.3 + (line1Words.length + i) * 0.12,
                            ease: "easeOut",
                          }}
                          style={{
                            display: "inline-block",
                            marginRight: "0.25em",
                            color: "#CDFF00",
                          }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                  </h1>
                </div>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontWeight: 400,
                    fontSize: "18px",
                    color: "#8E8EA0",
                    lineHeight: 1.7,
                    maxWidth: "500px",
                    marginBottom: "32px",
                  }}
                >
                  Athlit scanne ton corps, corrige ta posture en temps reel et
                  adapte chaque entrainement a ta recuperation. Pas un chatbot —
                  un vrai coach IA.
                </motion.p>

                {/* 2 Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  style={{
                    display: "flex",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  {/* Primary button */}
                  <button
                    style={{
                      background: "#CDFF00",
                      color: "#04040A",
                      fontFamily: "var(--font-syne)",
                      fontWeight: 700,
                      fontSize: "15px",
                      padding: "16px 36px",
                      borderRadius: "999px",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 0 30px rgba(205,255,0,0.2)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 0 50px rgba(205,255,0,0.35)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 0 30px rgba(205,255,0,0.2)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    Rejoindre la Beta →
                  </button>

                  {/* Secondary button */}
                  <button
                    style={{
                      background: "transparent",
                      color: "#D0D0E0",
                      fontFamily: "var(--font-syne)",
                      fontWeight: 600,
                      fontSize: "15px",
                      padding: "16px 36px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(255,255,255,0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(255,255,255,0.1)";
                    }}
                  >
                    Voir la demo
                  </button>
                </motion.div>

                {/* Stats row */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  style={{
                    marginTop: "48px",
                    display: "flex",
                    gap: "48px",
                    flexWrap: "wrap",
                  }}
                >
                  <AnimatedCounter
                    target={100}
                    label="Fondateurs"
                    inView={statsInView}
                  />
                  <AnimatedCounter
                    target="24/7"
                    label="Coach IA"
                    inView={statsInView}
                  />
                  <AnimatedCounter
                    target="Swiss"
                    label="Made"
                    inView={statsInView}
                  />
                </motion.div>
              </div>

              {/* ═══ RIGHT COLUMN (45%) ═══ */}
              <motion.div
                className="w-full lg:w-[45%]"
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PhoneMockup />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ BOTTOM: DEFILER + ARROW ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 20,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-ibm-plex-mono)",
            fontSize: "11px",
            fontWeight: 500,
            color: "#6B6B8A",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          DEFILER
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={18} color="#6B6B8A" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
