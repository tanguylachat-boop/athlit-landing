"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ═══════════════════════════════════════════
   3D SCENE — Glowing orb + rotating rings
   ═══════════════════════════════════════════ */

function GlowingSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const springY = useSpring(useMotionValue(4), {
    stiffness: 80,
    damping: 14,
    mass: 1,
  });

  useEffect(() => {
    springY.set(0);
  }, [springY]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.y = springY.get();
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color="#CDFF00"
        emissive="#CDFF00"
        emissiveIntensity={0.6}
        roughness={0.3}
        metalness={0.1}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function RotatingRing({
  color,
  speed,
  axis,
  radius,
}: {
  color: string;
  speed: number;
  axis: [number, number, number];
  radius: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * speed * axis[0];
      meshRef.current.rotation.y += delta * speed * axis[1];
      meshRef.current.rotation.z += delta * speed * axis[2];
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[radius, 0.03, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function OrbScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#CDFF00" />
      <pointLight position={[-5, -3, 3]} intensity={0.5} color="#00FFB2" />
      <GlowingSphere />
      <RotatingRing
        color="#CDFF00"
        speed={0.6}
        axis={[1, 0.5, 0]}
        radius={1.8}
      />
      <RotatingRing
        color="#00FFB2"
        speed={0.4}
        axis={[0, 1, 0.5]}
        radius={2.2}
      />
    </>
  );
}

/* ═══════════════════════════════════════════
   FLOATING PARTICLES
   ═══════════════════════════════════════════ */

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

function FloatingParticles() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      color: Math.random() > 0.5 ? "#CDFF00" : "#00FFB2",
      duration: Math.random() * 8 + 10,
      delay: Math.random() * 5,
      driftX: (Math.random() - 0.5) * 60,
      driftY: (Math.random() - 0.5) * 60,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: 0,
          }}
          animate={{
            x: [0, p.driftX, -p.driftX / 2, p.driftX / 3, 0],
            y: [0, p.driftY, -p.driftY / 2, p.driftY / 3, 0],
            opacity: [0, 0.15, 0.25, 0.15, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   ANIMATED COUNTER
   ═══════════════════════════════════════════ */

function AnimatedCounter({
  target,
  suffix,
  label,
  inView,
}: {
  target: number;
  suffix: string;
  label: string;
  inView: boolean;
}) {
  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    stiffness: 50,
    damping: 20,
    mass: 1,
  });
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (inView) {
      motionVal.set(target);
    }
  }, [inView, motionVal, target]);

  useEffect(() => {
    const unsubscribe = springVal.on("change", (v) => {
      setDisplayed(Math.round(v));
    });
    return unsubscribe;
  }, [springVal]);

  return (
    <div className="flex items-center gap-1.5">
      <span className="font-display font-bold text-volt text-lg md:text-xl">
        {displayed}
        {suffix}
      </span>
      <span className="text-muted text-sm">{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PHONE MOCKUP (CSS 3D)
   ═══════════════════════════════════════════ */

function PhoneMockup() {
  const circumference = 2 * Math.PI * 54;
  const progress = 82;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="animate-phone-float"
      style={{ perspective: "1200px" }}
    >
      <div
        className="relative w-[280px] h-[560px] md:w-[300px] md:h-[600px] rounded-[40px] bg-surface border border-white/[0.08] shadow-2xl overflow-hidden"
        style={{
          transform: "rotateY(-8deg) rotateX(5deg)",
          boxShadow:
            "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(205,255,0,0.05), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-background rounded-b-2xl z-10" />

        {/* Inner screen */}
        <div className="absolute inset-[3px] rounded-[37px] bg-background overflow-hidden flex flex-col">
          {/* Status bar */}
          <div className="flex justify-between items-center px-6 pt-10 pb-2 text-[10px] text-muted">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 rounded-sm border border-muted/50 relative">
                <div className="absolute inset-[1px] right-[2px] bg-volt rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="px-5 pt-2 pb-4">
            <div className="flex justify-between items-center">
              <span className="font-display font-bold text-lg tracking-widest text-foreground">
                ATHLIT
              </span>
              <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-volt/30 border border-volt/50" />
              </div>
            </div>
          </div>

          {/* Recovery Ring */}
          <div className="flex-1 flex flex-col items-center justify-center px-5 -mt-2">
            <p className="text-muted text-[10px] uppercase tracking-[0.2em] mb-3">
              Récupération
            </p>
            <div className="relative w-[130px] h-[130px] mb-4">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#10101C"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#ringGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient
                    id="ringGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#CDFF00" />
                    <stop offset="100%" stopColor="#00FFB2" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold text-foreground">
                  82%
                </span>
                <span className="text-[9px] text-muted uppercase tracking-wider">
                  Optimal
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full max-w-[200px] py-2.5 rounded-full bg-volt text-background text-xs font-display font-bold tracking-wider uppercase mb-5">
              Commencer la séance
            </button>

            {/* Stat cards */}
            <div className="flex gap-2.5 w-full">
              <div className="flex-1 bg-surface-light rounded-xl p-3 border border-white/[0.04]">
                <p className="text-[9px] text-muted uppercase tracking-wider mb-1">
                  Protéines
                </p>
                <p className="font-display font-bold text-sm text-foreground">
                  124g
                </p>
                <div className="mt-1.5 w-full h-1 rounded-full bg-background overflow-hidden">
                  <div
                    className="h-full rounded-full bg-volt"
                    style={{ width: "68%" }}
                  />
                </div>
              </div>
              <div className="flex-1 bg-surface-light rounded-xl p-3 border border-white/[0.04]">
                <p className="text-[9px] text-muted uppercase tracking-wider mb-1">
                  Streak
                </p>
                <p className="font-display font-bold text-sm text-foreground">
                  12j
                </p>
                <div className="mt-1.5 flex gap-[2px]">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-1 rounded-full ${
                        i < 5 ? "bg-teal" : "bg-surface"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom nav */}
          <div className="flex justify-around items-center py-3 px-5 border-t border-white/[0.04]">
            {["Accueil", "Séance", "Nutrition", "Profil"].map((tab, i) => (
              <div key={tab} className="flex flex-col items-center gap-0.5">
                <div
                  className={`w-5 h-5 rounded-md ${
                    i === 0 ? "bg-volt/20" : "bg-surface-light"
                  }`}
                />
                <span
                  className={`text-[8px] ${
                    i === 0 ? "text-volt" : "text-muted"
                  }`}
                >
                  {tab}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   HERO MAIN COMPONENT
   ═══════════════════════════════════════════ */

const headlineVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const wordVariant = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
} as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [headlinePhase, setHeadlinePhase] = useState<1 | 2>(1);

  // Alternate headline after 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlinePhase((prev) => (prev === 1 ? 2 : 1));
    }, 4000);
    // Initial switch after 3s
    const timeout = setTimeout(() => {
      setHeadlinePhase(2);
    }, 3000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const headline1Line1 = "Ton coach personnel IA";
  const headline1Line2 = "est enfin là.";
  const headline2Line1 = "Ton corps.";
  const headline2Line2 = "Piloté par l'IA.";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: "#04040A" }}
    >
      {/* 3D Canvas — hidden on mobile */}
      <div className="absolute inset-0 pointer-events-none z-[1] hidden lg:block">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 6], fov: 50 }}
            style={{ pointerEvents: "none" }}
            gl={{ alpha: true, antialias: true }}
          >
            <OrbScene />
          </Canvas>
        </Suspense>
      </div>

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Radial gradient background accents */}
      <div
        className="absolute top-1/4 -left-[20%] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(205,255,0,0.04) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 -right-[10%] w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,178,0.03) 0%, transparent 70%)",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 section-container min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          {/* ═══ LEFT SIDE ═══ */}
          <div className="flex flex-col gap-6 md:gap-8 order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface border border-white/[0.06]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-volt opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-volt" />
                </span>
                <span className="text-xs font-body tracking-widest uppercase text-muted">
                  Founders Beta{" "}
                  <span className="text-foreground font-semibold">
                    — 73 places
                  </span>
                </span>
              </div>
            </motion.div>

            {/* Headline with text transition */}
            <div className="min-h-[160px] md:min-h-[200px] lg:min-h-[220px]">
              <AnimatePresence mode="wait">
                {headlinePhase === 1 ? (
                  <motion.h1
                    key="headline-1"
                    className="font-display font-bold text-foreground text-[40px] leading-[1.05] md:text-[56px] lg:text-[72px] tracking-tight"
                    variants={headlineVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{
                      opacity: 0,
                      y: -20,
                      filter: "blur(8px)",
                      transition: { duration: 0.4 },
                    }}
                  >
                    <span className="block">
                      {headline1Line1.split(" ").map((word, i) => (
                        <motion.span
                          key={`h1l1-${i}`}
                          variants={wordVariant}
                          className="inline-block mr-[0.3em]"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                    <span className="block">
                      {headline1Line2.split(" ").map((word, i) => (
                        <motion.span
                          key={`h1l2-${i}`}
                          variants={wordVariant}
                          className={`inline-block mr-[0.3em] ${
                            word === "là."
                              ? "gradient-text"
                              : ""
                          }`}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                  </motion.h1>
                ) : (
                  <motion.h1
                    key="headline-2"
                    className="font-display font-bold text-foreground text-[40px] leading-[1.05] md:text-[56px] lg:text-[72px] tracking-tight"
                    variants={headlineVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{
                      opacity: 0,
                      y: -20,
                      filter: "blur(8px)",
                      transition: { duration: 0.4 },
                    }}
                  >
                    <span className="block">
                      {headline2Line1.split(" ").map((word, i) => (
                        <motion.span
                          key={`h2l1-${i}`}
                          variants={wordVariant}
                          className="inline-block mr-[0.3em]"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                    <span className="block">
                      {headline2Line2.split(" ").map((word, i) => (
                        <motion.span
                          key={`h2l2-${i}`}
                          variants={wordVariant}
                          className={`inline-block mr-[0.3em] ${
                            word === "l'IA."
                              ? "gradient-text text-glow-volt"
                              : ""
                          }`}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                  </motion.h1>
                )}
              </AnimatePresence>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="font-body text-muted text-base md:text-lg max-w-[520px] leading-relaxed"
            >
              Body scan, correction posture, nutrition — tout est piloté par
              l&apos;intelligence artificielle.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              {/* Primary CTA */}
              <button
                className="group relative px-8 py-4 rounded-full bg-volt text-background font-display font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(205,255,0,0.4),0_0_60px_rgba(205,255,0,0.15)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10">Rejoindre la bêta</span>
                <div className="absolute inset-0 rounded-full bg-volt opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              </button>

              {/* Secondary CTA */}
              <button className="px-8 py-4 rounded-full border border-volt/40 text-volt font-display font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:border-volt hover:bg-volt/[0.06] hover:shadow-[0_0_20px_rgba(205,255,0,0.1)] active:scale-[0.98]">
                Découvrir les fonctionnalités
              </button>
            </motion.div>

            {/* Stat counters */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-wrap items-center gap-4 md:gap-6 pt-4"
            >
              <AnimatedCounter
                target={100}
                suffix=""
                label="Fondateurs"
                inView={isInView}
              />
              <span className="text-muted/30 text-lg select-none">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-volt text-lg md:text-xl">
                  24/7
                </span>
                <span className="text-muted text-sm">Coach IA</span>
              </div>
              <span className="text-muted/30 text-lg select-none">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-teal text-lg md:text-xl">
                  Swiss
                </span>
                <span className="text-muted text-sm">Made</span>
              </div>
            </motion.div>
          </div>

          {/* ═══ RIGHT SIDE — Phone Mockup ═══ */}
          <motion.div
            className="flex justify-center lg:justify-end order-2"
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={
              isInView ? { opacity: 1, x: 0, scale: 1 } : {}
            }
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </section>
  );
}
