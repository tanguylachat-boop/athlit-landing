"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useAnimation, useScroll } from "framer-motion"

/* ── Utility ── */
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}

/* ── Button ── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold font-body transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
    const variants = { default: "", outline: "border" }
    const sizes = { default: "h-10 px-4 py-2", sm: "h-9 px-3", lg: "h-12 px-8" }
    return (
      <button
        className={cn(base, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

/* ── Fluid Particles (from 21st.dev) ── */
interface FluidParticlesProps {
  particleDensity?: number
  particleSize?: number
  particleColor?: string
  activeColor?: string
  maxBlastRadius?: number
  hoverDelay?: number
  interactionDistance?: number
}

function FluidParticles({
  particleDensity = 100,
  particleSize = 1,
  particleColor = "#333333",
  activeColor = "#CDFF00",
  maxBlastRadius = 300,
  hoverDelay = 100,
  interactionDistance = 10,
}: FluidParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return
    ctx.globalCompositeOperation = "lighter"

    const mouse = { x: 0, y: 0, prevX: 0, prevY: 0 }
    const blast = { active: false, x: 0, y: 0, radius: 0, maxRadius: maxBlastRadius }
    let particles: Array<{
      x: number; y: number; size: number; baseX: number; baseY: number
      density: number; color: string; vx: number; vy: number; friction: number
    }> = []
    let animFrame = 0
    let hoverTimer: ReturnType<typeof setTimeout> | null = null

    function createParticle(px: number, py: number) {
      const density = Math.random() * 3 + 1
      return {
        x: px, y: py, baseX: px, baseY: py,
        size: Math.random() * particleSize + 0.5,
        density,
        color: particleColor,
        vx: 0, vy: 0,
        friction: 0.9 - 0.01 * density,
      }
    }

    function updateParticle(p: (typeof particles)[0]) {
      p.x += p.vx; p.y += p.vy
      p.vx *= p.friction; p.vy *= p.friction

      const dx = mouse.x - p.x
      const dy = mouse.y - p.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < interactionDistance) {
        const fx = dx / dist, fy = dy / dist
        const f = (interactionDistance - dist) / interactionDistance
        p.x -= fx * f * p.density * 0.6
        p.y -= fy * f * p.density * 0.6
        p.color = activeColor
      } else {
        p.x -= (p.x - p.baseX) / 20
        p.y -= (p.y - p.baseY) / 20
        p.color = particleColor
      }

      if (blast.active) {
        const bx = p.x - blast.x, by = p.y - blast.y
        const bd = Math.sqrt(bx * bx + by * by)
        if (bd < blast.radius) {
          const bf = (blast.radius - bd) / blast.radius
          p.vx += (bx / (bd || 1)) * bf * 15
          p.vy += (by / (bd || 1)) * bf * 15
          p.color = `rgba(205,255,0,${Math.min(1, (255 - bd) / 255)})`
        }
      }

      ctx!.fillStyle = p.color
      ctx!.beginPath()
      ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx!.closePath()
      ctx!.fill()
    }

    const initParticles = () => {
      particles = []
      const count = Math.floor(
        (window.innerWidth * window.innerHeight) / particleDensity
      )
      for (let i = 0; i < count; i++) {
        particles.push(
          createParticle(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight
          )
        )
      }
    }

    const triggerBlast = (x: number, y: number) => {
      blast.active = true
      blast.x = x; blast.y = y; blast.radius = 0
      const t0 = performance.now()
      const expand = (t: number) => {
        const p = Math.min((t - t0) / 300, 1)
        blast.radius = p * (2 - p) * blast.maxRadius
        if (p < 1) requestAnimationFrame(expand)
        else setTimeout(() => { blast.active = false }, 100)
      }
      requestAnimationFrame(expand)
      if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null }
    }

    const onResize = () => {
      const pr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * pr
      canvas.height = window.innerHeight * pr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(pr, 0, 0, pr, 0, 0)
      ctx.globalCompositeOperation = "lighter"
      initParticles()
    }

    let lastMove = 0
    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now()
      if (now - lastMove < 10) return
      lastMove = now
      mouse.prevX = mouse.x; mouse.prevY = mouse.y
      mouse.x = e.x; mouse.y = e.y
      const d = Math.hypot(mouse.x - mouse.prevX, mouse.y - mouse.prevY)
      if (d < 5) {
        if (!hoverTimer)
          hoverTimer = setTimeout(() => triggerBlast(e.x, e.y), hoverDelay)
      } else if (hoverTimer) {
        clearTimeout(hoverTimer); hoverTimer = null
      }
    }

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      particles.forEach(updateParticle)
      animFrame = requestAnimationFrame(loop)
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("mousemove", onMouseMove)
    onResize()
    loop()

    return () => {
      window.removeEventListener("resize", onResize)
      window.removeEventListener("mousemove", onMouseMove)
      if (hoverTimer) clearTimeout(hoverTimer)
      cancelAnimationFrame(animFrame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="absolute inset-0">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}

/* ── Hero Section ── */
const WORDS = ["Pilote\u0301", "Sculpte\u0301", "Transforme\u0301", "Optimise\u0301"]

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  useEffect(() => {
    controls
      .start({ opacity: 1, y: 0, transition: { duration: 0.6 } })
      .then(() => setIsLoaded(true))

    const interval = setInterval(() => {
      setCurrentWord((p) => (p + 1) % WORDS.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [controls])

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (phoneRef.current) {
        phoneRef.current.style.transform = `translateY(${v * 100}px) rotateX(${v * 10}deg)`
      }
    })
    return () => unsub()
  }, [scrollYProgress])

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "#04040A" }}
    >
      {/* Interactive particles */}
      <FluidParticles
        particleDensity={120}
        particleSize={1.5}
        particleColor="#333333"
        activeColor="#CDFF00"
        maxBlastRadius={250}
        hoverDelay={150}
        interactionDistance={120}
      />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#04040A]/80" />

      {/* Ambient glow — top-left */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 rounded-full blur-[100px]"
        style={{ backgroundColor: "#CDFF00" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Ambient glow — bottom-right */}
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-[120px]"
        style={{ backgroundColor: "#CDFF00" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 pt-28 pb-12 flex flex-col min-h-screen">
        <div className="flex flex-col lg:flex-row flex-1 items-center justify-center gap-12 lg:gap-[60px]">
          {/* ── Left column ── */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={controls}
            className="w-full lg:w-[60%] text-left space-y-8"
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border"
              style={{
                borderColor: "rgba(205,255,0,0.3)",
                backgroundColor: "rgba(205,255,0,0.06)",
              }}
              animate={{
                boxShadow: [
                  "0 0 0px rgba(205,255,0,0.2)",
                  "0 0 25px rgba(205,255,0,0.4)",
                  "0 0 0px rgba(205,255,0,0.2)",
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#CDFF00" }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span
                className="text-[11px] font-mono uppercase tracking-[0.1em]"
                style={{ color: "#CDFF00" }}
              >
                Founders Beta — 73 places
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-2">
              <h1
                className="font-display font-extrabold leading-[0.9] tracking-[-0.03em]"
                style={{ color: "#FFFFFF", fontSize: "clamp(40px, 6vw, 72px)" }}
              >
                <span className="block">Ton corps.</span>
                <span className="block mt-2">
                  <motion.span
                    key={currentWord}
                    initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                    style={{ color: "#CDFF00" }}
                  >
                    {WORDS[currentWord]}
                  </motion.span>{" "}
                  <span className="text-white/70">par l&apos;IA.</span>
                </span>
              </h1>
            </div>

            {/* Tagline */}
            <motion.p
              className="text-base md:text-lg max-w-lg font-body leading-relaxed"
              style={{ color: "#999999" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Athlit scanne ton corps, corrige ta posture en temps reel et adapte
              chaque entrainement a ta recuperation.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button
                  className="relative overflow-hidden group px-8 py-6 text-[15px]"
                  style={{
                    backgroundColor: "#CDFF00",
                    color: "#04040A",
                    border: "none",
                  }}
                >
                  <span className="relative z-10 font-semibold font-body">
                    Rejoindre la Beta
                  </span>
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button
                  variant="outline"
                  className="px-8 py-6 text-[15px]"
                  style={{
                    borderColor: "rgba(205,255,0,0.25)",
                    color: "#CDFF00",
                    backgroundColor: "transparent",
                  }}
                >
                  <span className="font-semibold font-body">Voir la demo</span>
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex items-center gap-8 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div>
                <div
                  className="text-2xl md:text-3xl font-display font-bold"
                  style={{ color: "#CDFF00" }}
                >
                  100
                </div>
                <div className="text-xs font-body" style={{ color: "#666666" }}>
                  Fondateurs
                </div>
              </div>
              <div className="w-px h-10" style={{ backgroundColor: "#222" }} />
              <div>
                <div
                  className="text-2xl md:text-3xl font-display font-bold"
                  style={{ color: "#CDFF00" }}
                >
                  24/7
                </div>
                <div className="text-xs font-body" style={{ color: "#666666" }}>
                  Coach IA
                </div>
              </div>
              <div className="w-px h-10" style={{ backgroundColor: "#222" }} />
              <div>
                <div
                  className="text-2xl md:text-3xl font-display font-bold"
                  style={{ color: "#CDFF00" }}
                >
                  Swiss
                </div>
                <div className="text-xs font-body" style={{ color: "#666666" }}>
                  Made
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right column: Phone Mockup ── */}
          <div className="w-full lg:w-[40%] relative flex justify-center">
            <motion.div
              ref={phoneRef}
              className="relative"
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{
                opacity: isLoaded ? 1 : 0,
                scale: isLoaded ? 1 : 0.8,
                rotateY: isLoaded ? 0 : -15,
              }}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
            >
              {/* Phone frame */}
              <div
                className="relative mx-auto w-[300px] h-[620px] rounded-[46px] border-[6px] shadow-2xl overflow-hidden"
                style={{
                  borderColor: "#1a1a1a",
                  backgroundColor: "#0a0a0a",
                  boxShadow:
                    "0 0 80px rgba(205,255,0,0.15), 0 25px 60px rgba(0,0,0,0.6)",
                }}
              >
                {/* Dynamic Island */}
                <div
                  className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[90px] h-[24px] rounded-full z-20"
                  style={{ backgroundColor: "#0a0a0a" }}
                />

                {/* Screen */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A14] to-[#04040A] p-5 pt-12 flex flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p
                        className="text-[8px] font-mono uppercase tracking-[0.15em]"
                        style={{ color: "#555" }}
                      >
                        Bienvenue
                      </p>
                      <p
                        className="text-[13px] font-display font-bold mt-0.5"
                        style={{ color: "#E8E8ED" }}
                      >
                        Thomas
                      </p>
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: "rgba(205,255,0,0.08)",
                        border: "1px solid rgba(205,255,0,0.15)",
                      }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#CDFF00" }}
                      />
                    </div>
                  </div>

                  {/* AI Coach Card */}
                  <div
                    className="rounded-2xl p-3.5 mb-3"
                    style={{
                      backgroundColor: "rgba(205,255,0,0.04)",
                      border: "1px solid rgba(205,255,0,0.1)",
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M6 1L8 4.5H4L6 1Z"
                          fill="#CDFF00"
                          opacity="0.7"
                        />
                        <path
                          d="M6 11L4 7.5H8L6 11Z"
                          fill="#CDFF00"
                          opacity="0.5"
                        />
                        <path
                          d="M1 6L4.5 4V8L1 6Z"
                          fill="#CDFF00"
                          opacity="0.6"
                        />
                        <path
                          d="M11 6L7.5 8V4L11 6Z"
                          fill="#CDFF00"
                          opacity="0.4"
                        />
                      </svg>
                      <span
                        className="text-[8px] font-mono uppercase tracking-[0.12em]"
                        style={{ color: "#CDFF00" }}
                      >
                        Coach IA actif
                      </span>
                    </div>
                    <p
                      className="text-[10px] font-body leading-relaxed"
                      style={{ color: "rgba(232,232,237,0.6)" }}
                    >
                      Seance haut du corps adaptee.
                      <br />
                      Focus correction squat bulgare.
                    </p>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div
                      className="rounded-xl p-2.5"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      <p
                        className="text-[7px] font-mono uppercase tracking-[0.12em] mb-0.5"
                        style={{ color: "#555" }}
                      >
                        Streak
                      </p>
                      <p className="font-display font-bold text-base leading-none">
                        <span style={{ color: "#CDFF00" }}>12</span>
                        <span
                          className="text-[9px] font-body font-normal ml-1"
                          style={{ color: "#555" }}
                        >
                          jours
                        </span>
                      </p>
                    </div>
                    <div
                      className="rounded-xl p-2.5"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      <p
                        className="text-[7px] font-mono uppercase tracking-[0.12em] mb-0.5"
                        style={{ color: "#555" }}
                      >
                        Score
                      </p>
                      <p className="font-display font-bold text-base leading-none">
                        <span style={{ color: "#00FFB2" }}>94</span>
                        <span
                          className="text-[9px] font-body font-normal ml-1"
                          style={{ color: "#555" }}
                        >
                          pts
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Next Workout */}
                  <div
                    className="rounded-2xl p-3.5 mb-3"
                    style={{
                      backgroundColor: "rgba(205,255,0,0.04)",
                      border: "1px solid rgba(205,255,0,0.08)",
                    }}
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span
                        className="text-[8px] font-mono uppercase tracking-[0.12em]"
                        style={{ color: "#CDFF00" }}
                      >
                        Prochaine seance
                      </span>
                      <span
                        className="text-[8px] font-mono"
                        style={{ color: "#555" }}
                      >
                        42 min
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {["Squat bulgare", "Dev. incline", "Rowing haltere"].map(
                        (ex, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div
                              className="w-1 h-1 rounded-full"
                              style={{ backgroundColor: "rgba(205,255,0,0.5)" }}
                            />
                            <span
                              className="text-[10px] font-body"
                              style={{ color: "rgba(232,232,237,0.5)" }}
                            >
                              {ex}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div
                    className="rounded-2xl p-3.5"
                    style={{
                      backgroundColor: "rgba(26,26,26,0.6)",
                      border: "1px solid rgba(205,255,0,0.06)",
                    }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className="text-[8px] font-mono uppercase tracking-[0.12em]"
                        style={{ color: "#CDFF00" }}
                      >
                        Progression
                      </span>
                      <span
                        className="text-[9px] font-mono font-semibold"
                        style={{ color: "#fff" }}
                      >
                        Semaine 8
                      </span>
                    </div>
                    <div
                      className="w-full h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: "#1a1a1a" }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: "#CDFF00" }}
                        initial={{ width: "0%" }}
                        animate={{ width: "72%" }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                      />
                    </div>
                  </div>

                  {/* Bottom bar hint */}
                  <div className="mt-auto pt-3 flex justify-center">
                    <div
                      className="w-28 h-1 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Glow under phone */}
              <motion.div
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 rounded-full blur-3xl"
                style={{ backgroundColor: "#CDFF00" }}
                animate={{
                  opacity: [0.15, 0.3, 0.15],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span
            className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2"
            style={{ color: "#555" }}
          >
            Defiler
          </span>
          <motion.div
            className="w-0.5 rounded-full"
            style={{ backgroundColor: "#CDFF00" }}
            animate={{
              height: ["2rem", "2.5rem", "2rem"],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}
