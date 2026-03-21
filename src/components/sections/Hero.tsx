"use client";

import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Button } from "@/components/ui/button";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 696 316" fill="none">
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="#CDFF00"
            strokeWidth={path.width}
            strokeOpacity={0.04 + path.id * 0.008}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#04040A] flex items-center">
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="#CDFF00"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-6 md:px-12 py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Gauche 55% */}
          <div className="w-full lg:w-[55%] flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1E1E32] bg-[rgba(10,10,20,0.6)] backdrop-blur-sm text-xs font-mono font-medium text-[#8E8EA0]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#00FFB2] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FFB2]" />
                </span>
                FOUNDERS BETA — 73 PLACES
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <VaporizeTextCycle
                texts={[
                  "Ton corps. Pilote par l'IA.",
                  "Ton coach IA est arrive.",
                ]}
                font={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(36px, 8vw, 72px)",
                  fontWeight: 800,
                }}
                color="rgb(205, 255, 0)"
                spread={5}
                density={5}
                animation={{
                  vaporizeDuration: 2,
                  fadeInDuration: 1,
                  waitDuration: 0.5,
                }}
                direction="left-to-right"
                alignment="left"
                tag={Tag.H1}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#8E8EA0] text-base md:text-lg leading-relaxed max-w-xl font-body"
            >
              Les apps de fitness te donnent un PDF. Athlit scanne ton corps,
              corrige tes mouvements en direct et adapte chaque seance a ta
              recuperation. C&apos;est comme avoir un coach a 150 CHF/h dans ta
              poche — pour 9.90.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <LiquidButton size="xl" className="text-[#CDFF00] font-semibold font-body">
                Commencer gratuitement
              </LiquidButton>
              <Button
                variant="ghost"
                className="text-[#8E8EA0] hover:text-[#F2F2FA] font-body"
              >
                Voir la demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-8 mt-4"
            >
              {[
                { value: "100", label: "Fondateurs" },
                { value: "24/7", label: "Coach IA" },
                { value: "Swiss", label: "Made" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-[#F2F2FA] font-display font-[800] text-xl">
                    {stat.value}
                  </span>
                  <span className="text-[#6B6B8A] text-xs font-mono">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Droite 45% — Visual animé */}
          <div className="w-full lg:w-[45%] h-[400px] lg:h-[500px] flex items-center justify-center">
            <div className="w-full h-full flex items-center justify-center relative">
              {/* Cercle principal animé */}
              <motion.div
                className="w-64 h-64 rounded-full border border-[#CDFF00]/20 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {/* Cercle intérieur */}
                <motion.div
                  className="w-48 h-48 rounded-full border border-[#00FFB2]/20 flex items-center justify-center"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  {/* Logo central */}
                  <div className="text-4xl font-display font-black text-[#CDFF00]">A</div>
                </motion.div>
              </motion.div>
              {/* Points orbitaux */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-[#CDFF00]/60"
                  style={{
                    top: `${50 + 42 * Math.sin((deg * Math.PI) / 180)}%`,
                    left: `${50 + 42 * Math.cos((deg * Math.PI) / 180)}%`,
                  }}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
