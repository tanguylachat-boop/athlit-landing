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

/* ── Video Splash ── */
function VideoSplash({ onComplete }: { onComplete: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fading, setFading] = useState(false);

  const handleEnd = () => {
    if (fading) return;
    setFading(true);
    setTimeout(onComplete, 600);
  };

  useEffect(() => {
    // Fallback: trigger after 4 s regardless of video playback
    const fallback = setTimeout(handleEnd, 4000);
    return () => clearTimeout(fallback);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#04040A] overflow-hidden"
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <video
        ref={videoRef}
        src="/athlit-intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleEnd}
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: "cover" }}
      />
      {/* Subtle vignette for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(4,4,10,0.55) 100%)",
        }}
      />
    </motion.div>
  );
}

/* ── Hero Main ── */
export default function Hero() {
  const [introComplete, setIntroComplete] = useState(false);

  const titleWords1 = ["Ton", "corps."];
  const titleWords2 = ["Piloté", "par", "l\u2019IA."];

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

      {/* Video splash */}
      {!introComplete && (
        <VideoSplash onComplete={() => setIntroComplete(true)} />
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

          {/* Mobile-only gradient visual (replaces Spline on small screens) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none lg:hidden">
            <motion.div
              className="absolute rounded-full"
              animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                top: "12%",
                right: "-15%",
                width: 300,
                height: 300,
                background:
                  "radial-gradient(circle, rgba(205,255,0,0.16) 0%, rgba(0,255,178,0.07) 50%, transparent 70%)",
                filter: "blur(55px)",
              }}
            />
            <motion.div
              className="absolute rounded-full"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2.5,
              }}
              style={{
                bottom: "22%",
                right: "8%",
                width: 180,
                height: 180,
                background:
                  "radial-gradient(circle, rgba(0,255,178,0.12) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            {/* Thin diagonal accent line */}
            <div
              className="absolute"
              style={{
                top: "15%",
                right: "10%",
                width: "1px",
                height: "30vh",
                background:
                  "linear-gradient(to bottom, transparent, rgba(205,255,0,0.25), transparent)",
                transform: "rotate(15deg)",
              }}
            />
          </div>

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
                Athlit scanne ton corps, corrige ta posture en temps réel
                et adapte chaque entraînement à ta
                récupération. Pas un chatbot &mdash; un vrai coach
                IA.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={introComplete ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mt-8"
              >
                <a
                  href="#rejoindre"
                  className="font-display font-bold text-[15px] bg-[#CDFF00] text-[#04040A] rounded-full px-9 py-4 transition-all duration-200 hover:-translate-y-0.5 text-center"
                  style={{
                    boxShadow: "0 0 30px rgba(205,255,0,0.2)",
                  }}
                >
                  Rejoindre la Beta &rarr;
                </a>
                <a
                  href="#methode"
                  className="font-display font-semibold text-[15px] text-[#D0D0E0] rounded-full px-9 py-4 transition-all duration-200 hover:border-[rgba(255,255,255,0.25)] text-center"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  Voir la démo
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={introComplete ? { opacity: 1 } : {}}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="flex gap-6 sm:gap-12 mt-12"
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

            {/* Right content — 45% Spline 3D (desktop only) */}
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
            DÉFILER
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
