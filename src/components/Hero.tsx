"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

/* ── Counter hook ── */
function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {suffix === "/7" ? `${value}/7` : value}
      {suffix !== "/7" && suffix}
    </span>
  );
}

/* ── Intro Animation ── */
function IntroSequence({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04040A]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Pulsing glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 160,
          height: 160,
          background:
            "radial-gradient(circle, rgba(205,255,0,0.15), transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Circle */}
      <motion.div
        initial={{ y: -100, scale: 0 }}
        animate={{ y: 0, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
          duration: 0.8,
        }}
        className="w-20 h-20 rounded-full flex items-center justify-center relative z-10"
        style={{
          background: "linear-gradient(135deg, #CDFF00, #00FFB2)",
        }}
      >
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
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M16.36 16.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M16.36 7.64l1.42-1.42" />
          <circle cx="12" cy="12" r="8" opacity="0.3" />
        </svg>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="font-display font-medium text-[18px] text-[#A8A8C0] mt-6"
      >
        Ton coach personnel IA est enfin l&agrave;.
      </motion.p>
    </motion.div>
  );
}

/* ── Hero Main ── */
export default function Hero() {
  const [introComplete, setIntroComplete] = useState(false);

  const titleWords1 = ["Ton", "corps."];
  const titleWords2 = ["Pilot\u00e9", "par", "l\u2019IA."];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#04040A]">
      {/* Perspective grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 80px), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 80px)",
          transform: "perspective(600px) rotateX(30deg)",
          transformOrigin: "center top",
        }}
      />

      {/* Intro */}
      {!introComplete && (
        <IntroSequence onComplete={() => setIntroComplete(true)} />
      )}

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-24 lg:pt-0"
      >
        <Card className="w-full min-h-screen bg-[#04040A]/[0.96] border-0 shadow-none relative overflow-hidden rounded-none">
          {/* Spotlight */}
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="#CDFF00"
          />

          <div className="flex flex-col lg:flex-row h-full min-h-screen max-w-[1200px] mx-auto px-6 md:px-12">
            {/* Left content — 55% */}
            <div className="flex-[0_0_55%] relative z-10 flex flex-col justify-center py-20 lg:py-32">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={introComplete ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8 self-start"
                style={{
                  background: "rgba(205,255,0,0.05)",
                  border: "1px solid rgba(205,255,0,0.15)",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#00FFB2] animate-pulse-dot" />
                <span className="font-mono font-medium text-[12px] text-[#CDFF00] tracking-[0.05em]">
                  FOUNDERS BETA &mdash; 73 PLACES
                </span>
              </motion.div>

              {/* Title */}
              <h1
                style={{
                  fontSize: "clamp(44px, 7vw, 80px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                }}
              >
                <span className="block">
                  {titleWords1.map((word, i) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 20 }}
                      animate={introComplete ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        delay: 0.3 + i * 0.12,
                        duration: 0.5,
                      }}
                      className="inline-block font-display font-extrabold text-[#F2F2FA] mr-[0.25em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <span className="block">
                  {titleWords2.map((word, i) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 20 }}
                      animate={introComplete ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        delay: 0.3 + (titleWords1.length + i) * 0.12,
                        duration: 0.5,
                      }}
                      className="inline-block font-display font-extrabold text-[#CDFF00] mr-[0.25em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={introComplete ? { opacity: 1 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
                className="font-body text-[18px] text-[#8E8EA0] leading-[1.7] max-w-[500px] mt-6"
              >
                Athlit scanne ton corps, corrige ta posture en temps r&eacute;el
                et adapte chaque entra&icirc;nement &agrave; ta
                r&eacute;cup&eacute;ration. Pas un chatbot &mdash; un vrai coach
                IA.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={introComplete ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex flex-wrap gap-4 mt-8"
              >
                <a
                  href="#rejoindre"
                  className="font-display font-bold text-[15px] bg-[#CDFF00] text-[#04040A] rounded-full px-9 py-4 transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    boxShadow: "0 0 30px rgba(205,255,0,0.2)",
                  }}
                >
                  Rejoindre la Beta &rarr;
                </a>
                <a
                  href="#methode"
                  className="font-display font-semibold text-[15px] text-[#D0D0E0] rounded-full px-9 py-4 transition-all duration-200 hover:border-[rgba(255,255,255,0.25)]"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  Voir la d&eacute;mo
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={introComplete ? { opacity: 1 } : {}}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="flex gap-12 mt-12"
              >
                <div>
                  <p className="font-display font-extrabold text-[28px] text-[#CDFF00]">
                    <AnimatedCounter target={100} />
                  </p>
                  <p className="font-body text-[13px] text-[#6B6B8A]">
                    Fondateurs
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-[28px] text-[#CDFF00]">
                    <AnimatedCounter target={24} suffix="/7" />
                  </p>
                  <p className="font-body text-[13px] text-[#6B6B8A]">
                    Coach IA
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-[28px] text-[#CDFF00]">
                    Swiss
                  </p>
                  <p className="font-body text-[13px] text-[#6B6B8A]">Made</p>
                </div>
              </motion.div>
            </div>

            {/* Right content — 45% Spline 3D */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                introComplete ? { opacity: 1, scale: 1 } : {}
              }
              transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
              className="flex-[0_0_45%] relative hidden lg:block"
            >
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
              {/* Glow behind 3D */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full -z-10 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(205,255,0,0.08), transparent 70%)",
                  filter: "blur(80px)",
                }}
              />
            </motion.div>
          </div>
        </Card>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={introComplete ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
        >
          <span className="font-mono text-[11px] text-[#6B6B8A] tracking-[0.15em] mb-2">
            D&Eacute;FILER
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown size={20} className="text-[#6B6B8A]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
