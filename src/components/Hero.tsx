"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, animate } from "framer-motion"

/* ── Floating particles background ── */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 50 }).map((_, i) => {
        const size = Math.random() * 3 + 1
        const x = Math.random() * 100
        const y = Math.random() * 100
        const duration = Math.random() * 20 + 15
        const delay = Math.random() * -20
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${x}%`,
              top: `${y}%`,
              backgroundColor: i % 5 === 0 ? "rgba(205,255,0,0.4)" : "rgba(255,255,255,0.08)",
            }}
            animate={{
              y: [0, -30, 10, -20, 0],
              x: [0, 15, -10, 20, 0],
              opacity: [0.2, 0.6, 0.3, 0.7, 0.2],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )
      })}
    </div>
  )
}

/* ── Animated counter ── */
function Counter({ target, suffix = "", inView }: { target: number; suffix?: string; inView: boolean }) {
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const controls = animate(0, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, target])

  return <>{value}{suffix}</>
}

/* ── Recovery Ring SVG ── */
function RecoveryRing({ percent }: { percent: number }) {
  const circumference = 2 * Math.PI * 38
  const offset = circumference - (percent / 100) * circumference
  return (
    <svg width="100" height="100" viewBox="0 0 100 100" className="mx-auto">
      <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(205,255,0,0.08)" strokeWidth="6" />
      <motion.circle
        cx="50"
        cy="50"
        r="38"
        fill="none"
        stroke="#CDFF00"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
      />
      <text x="50" y="46" textAnchor="middle" fill="#CDFF00" fontSize="20" fontWeight="800" fontFamily="var(--font-syne)">
        {percent}%
      </text>
      <text x="50" y="62" textAnchor="middle" fill="rgba(232,232,237,0.4)" fontSize="7" fontFamily="var(--font-ibm-plex-mono)" letterSpacing="0.1em">
        RECOVERY
      </text>
    </svg>
  )
}

/* ── Word Reveal ── */
const titleLine1 = ["Ton", "corps."]
const titleLine2 = ["Pilote\u0301", "par", "l'IA."]

function WordReveal({ words, color, startDelay = 0 }: { words: string[]; color: string; startDelay?: number }) {
  return (
    <span className="block">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            delay: startDelay + i * 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.25em]"
          style={{ color }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

/* ── Hero Section ── */
export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (phoneRef.current) {
        phoneRef.current.style.transform = `translateY(${v * 80}px) scale(${1 - v * 0.1})`
        phoneRef.current.style.opacity = `${1 - v * 1.5}`
      }
    })
    return () => unsub()
  }, [scrollYProgress])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "#04040A" }}
    >
      <FloatingParticles />

      {/* Gradient fade bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#04040A]" />

      {/* Ambient glow top-left */}
      <motion.div
        className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(205,255,0,0.12) 0%, transparent 70%)", filter: "blur(80px)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ambient glow bottom-right */}
      <motion.div
        className="absolute -bottom-32 -right-20 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(205,255,0,0.08) 0%, transparent 70%)", filter: "blur(100px)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 pt-32 pb-16 flex flex-col min-h-screen">
        <div className="flex flex-col lg:flex-row flex-1 items-center justify-center gap-16 lg:gap-20">
          {/* Left column — 55% */}
          <div className="w-full lg:w-[55%] text-left space-y-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border"
              style={{
                borderColor: "rgba(205,255,0,0.3)",
                backgroundColor: "rgba(205,255,0,0.06)",
              }}
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#CDFF00" }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span
                className="text-[11px] font-mono uppercase tracking-[0.12em]"
                style={{ color: "#CDFF00" }}
              >
                Founders Beta — 73 places
              </span>
            </motion.div>

            {/* Headline */}
            <h1
              className="font-display font-extrabold leading-[0.92] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              <WordReveal words={titleLine1} color="#FFFFFF" startDelay={0.4} />
              <span className="mt-2">
                <WordReveal words={titleLine2} color="#CDFF00" startDelay={0.4 + titleLine1.length * 0.15} />
              </span>
            </h1>

            {/* Tagline */}
            <motion.p
              className="text-base md:text-lg max-w-lg font-body leading-relaxed"
              style={{ color: "#888" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2, duration: 0.7 }}
            >
              Athlit scanne ton corps, corrige ta posture en temps reel et adapte
              chaque entrainement a ta recuperation.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.5, duration: 0.7 }}
            >
              <motion.a
                href="#cta"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold font-body text-[15px] overflow-hidden"
                style={{ backgroundColor: "#CDFF00", color: "#04040A" }}
              >
                <span className="relative z-10">Rejoindre la Beta</span>
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                />
              </motion.a>

              <motion.a
                href="#features"
                whileHover={{ scale: 1.04, borderColor: "rgba(205,255,0,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold font-body text-[15px] border transition-colors duration-300"
                style={{
                  borderColor: "rgba(205,255,0,0.2)",
                  color: "#CDFF00",
                  backgroundColor: "transparent",
                }}
              >
                Voir la demo
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex items-center gap-8 sm:gap-10 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.8, duration: 0.7 }}
            >
              {[
                { value: 100, label: "Fondateurs" },
                { label: "Coach IA", text: "24/7" },
                { label: "Made", text: "Swiss" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-8 sm:gap-10">
                  {i > 0 && <div className="w-px h-10" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />}
                  <div>
                    <div className="text-2xl md:text-3xl font-display font-bold" style={{ color: "#CDFF00" }}>
                      {stat.value ? (
                        <Counter target={stat.value} inView={isLoaded} />
                      ) : (
                        stat.text
                      )}
                    </div>
                    <div className="text-xs font-body mt-0.5" style={{ color: "#555" }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column — 45% Phone Mockup */}
          <div className="w-full lg:w-[45%] relative flex justify-center">
            {/* Glow orb behind phone */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(205,255,0,0.12) 0%, transparent 70%)",
                filter: "blur(80px)",
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              ref={phoneRef}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  transform: "rotateY(-8deg) rotateX(3deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Phone frame */}
                <div
                  className="relative mx-auto w-[280px] h-[580px] rounded-[44px] overflow-hidden"
                  style={{
                    border: "2px solid rgba(255,255,255,0.08)",
                    backgroundColor: "#0a0a0a",
                    boxShadow: "0 0 80px rgba(205,255,0,0.1), 0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  {/* Dynamic Island */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80px] h-[22px] rounded-full z-20 bg-black" />

                  {/* Screen content */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A14] to-[#04040A] p-5 pt-14 flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <p className="text-[7px] font-mono uppercase tracking-[0.15em]" style={{ color: "#444" }}>
                          Bienvenue
                        </p>
                        <p className="text-[14px] font-display font-bold" style={{ color: "#CDFF00" }}>
                          ATHLIT
                        </p>
                      </div>
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "rgba(205,255,0,0.06)", border: "1px solid rgba(205,255,0,0.12)" }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-volt" />
                      </div>
                    </div>

                    {/* Recovery Ring */}
                    <div className="mb-4">
                      <RecoveryRing percent={82} />
                    </div>

                    {/* CTA Button */}
                    <motion.div
                      className="rounded-2xl py-3 px-4 text-center mb-4 font-body font-semibold text-[11px] tracking-wide"
                      style={{
                        backgroundColor: "#CDFF00",
                        color: "#04040A",
                      }}
                      animate={{ boxShadow: ["0 0 0px rgba(205,255,0,0)", "0 0 20px rgba(205,255,0,0.3)", "0 0 0px rgba(205,255,0,0)"] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      COMMENCER LA SEANCE
                    </motion.div>

                    {/* Mini cards */}
                    <div className="grid grid-cols-2 gap-2">
                      <div
                        className="rounded-xl p-3"
                        style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}
                      >
                        <p className="text-[7px] font-mono uppercase tracking-wider mb-1" style={{ color: "#555" }}>
                          Proteines
                        </p>
                        <p className="font-display font-bold text-sm leading-none">
                          <span style={{ color: "#CDFF00" }}>124</span>
                          <span className="text-[8px] font-body font-normal ml-0.5" style={{ color: "#555" }}>g</span>
                        </p>
                      </div>
                      <div
                        className="rounded-xl p-3"
                        style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}
                      >
                        <p className="text-[7px] font-mono uppercase tracking-wider mb-1" style={{ color: "#555" }}>
                          Streak
                        </p>
                        <p className="font-display font-bold text-sm leading-none">
                          <span style={{ color: "#00FFB2" }}>12</span>
                          <span className="text-[8px] font-body font-normal ml-0.5" style={{ color: "#555" }}>j</span>
                        </p>
                      </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="mt-auto pt-4 flex justify-center">
                      <div className="w-24 h-1 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: "#444" }}>
            Defiler
          </span>
          <motion.div
            className="w-px rounded-full"
            style={{ backgroundColor: "#CDFF00" }}
            animate={{ height: ["24px", "40px", "24px"], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  )
}
