"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ======= Step Data ======= */

const steps = [
  {
    number: "01",
    accent: "#00FFB2",
    title: "Calibration instantanee",
    description:
      "Ton premier entrainement suffit. L'IA analyse ta morphologie, ta mobilite et tes performances pour creer ton profil.",
  },
  {
    number: "02",
    accent: "#CDFF00",
    title: "Programme sur mesure",
    description:
      "Chaque seance est generee specifiquement pour toi. Charge, volume, repos — tout est calcule.",
  },
  {
    number: "03",
    accent: "#4DA6FF",
    title: "Coaching en temps reel",
    description:
      "Pendant ta seance, l'IA corrige ta posture et t'encourage. Comme un coach a cote de toi.",
  },
  {
    number: "04",
    accent: "#00FFB2",
    title: "Evolution continue",
    description:
      "Semaine apres semaine, le coach apprend et s'adapte. Ton programme evolue avec toi.",
  },
];

/* ======= Phone Screen: Calibration ======= */

function CalibrationScreen({ accent }: { accent: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-3 py-4">
      {/* Label */}
      <span
        className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] mb-4"
        style={{ color: accent }}
      >
        Body Scan
      </span>

      {/* Silhouette outline */}
      <div className="relative w-[60px] h-[140px] mb-4">
        <svg
          viewBox="0 0 60 140"
          fill="none"
          className="w-full h-full"
        >
          {/* Head */}
          <ellipse cx="30" cy="16" rx="10" ry="12" stroke={accent} strokeWidth="1.5" opacity="0.7" />
          {/* Neck */}
          <line x1="30" y1="28" x2="30" y2="36" stroke={accent} strokeWidth="1.5" opacity="0.5" />
          {/* Torso */}
          <path d="M18 36 L42 36 L40 80 L20 80 Z" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.6" />
          {/* Left arm */}
          <path d="M18 36 L6 65 L10 66" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Right arm */}
          <path d="M42 36 L54 65 L50 66" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Left leg */}
          <path d="M22 80 L18 120 L16 135" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Right leg */}
          <path d="M38 80 L42 120 L44 135" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Scan points */}
          <circle cx="30" cy="16" r="2" fill={accent} opacity="0.9" />
          <circle cx="30" cy="55" r="2" fill={accent} opacity="0.9" />
          <circle cx="18" cy="36" r="2" fill={accent} opacity="0.9" />
          <circle cx="42" cy="36" r="2" fill={accent} opacity="0.9" />
        </svg>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-[140px] mb-2">
        <div className="flex justify-between mb-1">
          <span className="font-mono text-[9px] text-[#8E8EA0]">Analyse</span>
          <span className="font-mono text-[9px]" style={{ color: accent }}>
            73%
          </span>
        </div>
        <div className="w-full h-[4px] rounded-full bg-[#181828]">
          <div
            className="h-full rounded-full"
            style={{ width: "73%", background: accent }}
          />
        </div>
      </div>

      {/* Stat pills */}
      <div className="flex gap-2 mt-3 w-full max-w-[160px]">
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[10px] font-semibold" style={{ color: accent }}>
            182cm
          </div>
          <div className="font-body text-[8px] text-[#8E8EA0]">Taille</div>
        </div>
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[10px] font-semibold" style={{ color: accent }}>
            78kg
          </div>
          <div className="font-body text-[8px] text-[#8E8EA0]">Poids</div>
        </div>
      </div>
    </div>
  );
}

/* ======= Phone Screen: Programme ======= */

function ProgrammeScreen({ accent }: { accent: string }) {
  const exercises = [
    { name: "Squat", sets: "4x8", rest: "90s" },
    { name: "Dev. couche", sets: "4x10", rest: "75s" },
    { name: "Rowing barre", sets: "3x12", rest: "60s" },
    { name: "Presse epaules", sets: "3x10", rest: "60s" },
  ];

  return (
    <div className="flex flex-col h-full px-3 py-4">
      <span
        className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] mb-3"
        style={{ color: accent }}
      >
        Programme
      </span>
      <div className="font-display text-[13px] font-bold text-[#F2F2FA] mb-1">
        Jour 1 — Push
      </div>
      <div className="font-body text-[9px] text-[#8E8EA0] mb-3">4 exercices — 52 min</div>

      <div className="flex flex-col gap-2">
        {exercises.map((ex) => (
          <div
            key={ex.name}
            className="flex items-center justify-between rounded-lg bg-[#181828] px-3 py-2"
          >
            <div>
              <div className="font-body text-[11px] font-medium text-[#F2F2FA]">
                {ex.name}
              </div>
              <div className="font-body text-[8px] text-[#8E8EA0]">
                Repos {ex.rest}
              </div>
            </div>
            <div
              className="font-mono text-[10px] font-semibold"
              style={{ color: accent }}
            >
              {ex.sets}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======= Phone Screen: Coaching ======= */

function CoachingScreen({ accent }: { accent: string }) {
  return (
    <div className="flex flex-col h-full px-3 py-4">
      <span
        className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] mb-3"
        style={{ color: accent }}
      >
        Seance active
      </span>

      <div className="font-display text-[13px] font-bold text-[#F2F2FA] mb-1">
        Squat — Serie 3/4
      </div>

      {/* Timer */}
      <div className="flex items-center justify-center my-3">
        <div
          className="w-[72px] h-[72px] rounded-full border-[3px] flex items-center justify-center"
          style={{ borderColor: accent }}
        >
          <span className="font-mono text-[18px] font-bold text-[#F2F2FA]">
            1:32
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-2 mb-3">
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[14px] font-bold" style={{ color: accent }}>
            80kg
          </div>
          <div className="font-body text-[8px] text-[#8E8EA0]">Charge</div>
        </div>
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[14px] font-bold text-[#F2F2FA]">
            8
          </div>
          <div className="font-body text-[8px] text-[#8E8EA0]">Reps</div>
        </div>
      </div>

      {/* Coach bubble */}
      <div
        className="rounded-xl px-3 py-2 border"
        style={{
          background: `${accent}0A`,
          borderColor: `${accent}20`,
        }}
      >
        <div
          className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] mb-1"
          style={{ color: accent }}
        >
          Coach IA
        </div>
        <div className="font-body text-[10px] text-[#F2F2FA] leading-[1.5]">
          Descends plus bas pour activer les fessiers. Genoux bien alignes.
        </div>
      </div>
    </div>
  );
}

/* ======= Phone Screen: Evolution ======= */

function EvolutionScreen({ accent }: { accent: string }) {
  const bars = [35, 45, 42, 55, 52, 65, 72];
  const labels = ["S1", "S2", "S3", "S4", "S5", "S6", "S7"];

  return (
    <div className="flex flex-col h-full px-3 py-4">
      <span
        className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] mb-3"
        style={{ color: accent }}
      >
        Dashboard
      </span>

      {/* Recovery ring */}
      <div className="flex items-center justify-center mb-3">
        <div className="relative w-[64px] h-[64px]">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#181828"
              strokeWidth="5"
            />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke={accent}
              strokeWidth="5"
              strokeDasharray="163.36"
              strokeDashoffset="32.67"
              strokeLinecap="round"
              transform="rotate(-90 32 32)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[12px] font-bold" style={{ color: accent }}>
              80%
            </span>
            <span className="font-body text-[7px] text-[#8E8EA0]">Recovery</span>
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="font-body text-[9px] text-[#8E8EA0] mb-2">Volume total (kg)</div>
      <div className="flex items-end gap-[3px] h-[60px] mb-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-[2px]">
            <div
              className="w-full rounded-sm"
              style={{ height: `${h}%`, background: accent }}
            />
            <span className="font-mono text-[7px] text-[#8E8EA0]">{labels[i]}</span>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div className="flex gap-2">
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[12px] font-bold" style={{ color: accent }}>
            +18%
          </div>
          <div className="font-body text-[7px] text-[#8E8EA0]">Force</div>
        </div>
        <div className="flex-1 rounded-lg bg-[#181828] py-2 px-2 text-center">
          <div className="font-mono text-[12px] font-bold" style={{ color: accent }}>
            -3.2%
          </div>
          <div className="font-body text-[7px] text-[#8E8EA0]">Gras</div>
        </div>
      </div>
    </div>
  );
}

/* ======= Phone Screen Mapping ======= */

const phoneScreens = [CalibrationScreen, ProgrammeScreen, CoachingScreen, EvolutionScreen];

/* ======= Phone Mockup ======= */

function PhoneMockup({ stepIndex }: { stepIndex: number }) {
  const Screen = phoneScreens[stepIndex];
  const accent = steps[stepIndex].accent;

  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: 200, height: 400 }}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: 36,
          background: "#0A0A14",
          border: "1.5px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#04040A] rounded-b-xl z-10" />
        {/* Screen content */}
        <div className="absolute inset-0 pt-7 pb-5 overflow-hidden">
          <Screen accent={accent} />
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-14 h-[3px] bg-[#181828] rounded-full" />
      </div>
    </div>
  );
}

/* ======= Number Badge ======= */

function NumberBadge({ number, accent }: { number: string; accent: string }) {
  return (
    <div
      className="relative z-10 flex items-center justify-center flex-shrink-0"
      style={{
        width: 56,
        height: 56,
        borderRadius: 16,
        background: `${accent}14`,
        border: `1px solid ${accent}26`,
      }}
    >
      <span
        className="font-mono text-[18px] font-semibold"
        style={{ color: accent }}
      >
        {number}
      </span>
    </div>
  );
}

/* ======= Step Component ======= */

function Step({ index }: { index: number }) {
  const step = steps[index];
  const isOdd = index % 2 === 0; // 0, 2 = odd steps (1, 3) => slide from left
  const slideX = isOdd ? -50 : 50;

  return (
    <div className="relative" style={{ padding: "40px 0" }}>
      {/* Desktop layout */}
      <div className="hidden md:flex items-center gap-8">
        {isOdd ? (
          <>
            {/* Text + number on left */}
            <motion.div
              className="flex-1 flex items-start gap-5 justify-end"
              initial={{ opacity: 0, x: slideX }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="text-right max-w-[400px]">
                <h3
                  className="font-display text-[22px] font-bold text-[#F2F2FA]"
                  style={{ marginTop: 12 }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-[15px] font-normal text-[#8E8EA0] leading-[1.7] max-w-[400px] mt-1">
                  {step.description}
                </p>
              </div>
              <NumberBadge number={step.number} accent={step.accent} />
            </motion.div>

            {/* Phone on right */}
            <motion.div
              className="flex-1 flex justify-start"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <PhoneMockup stepIndex={index} />
            </motion.div>
          </>
        ) : (
          <>
            {/* Phone on left */}
            <motion.div
              className="flex-1 flex justify-end"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <PhoneMockup stepIndex={index} />
            </motion.div>

            {/* Number + text on right */}
            <motion.div
              className="flex-1 flex items-start gap-5 justify-start"
              initial={{ opacity: 0, x: slideX }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <NumberBadge number={step.number} accent={step.accent} />
              <div className="text-left max-w-[400px]">
                <h3
                  className="font-display text-[22px] font-bold text-[#F2F2FA]"
                  style={{ marginTop: 12 }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-[15px] font-normal text-[#8E8EA0] leading-[1.7] max-w-[400px] mt-1">
                  {step.description}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Mobile layout — always left-aligned */}
      <div className="flex md:hidden items-start gap-4">
        <NumberBadge number={step.number} accent={step.accent} />
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h3 className="font-display text-[22px] font-bold text-[#F2F2FA] mt-3">
            {step.title}
          </h3>
          <p className="font-body text-[15px] font-normal text-[#8E8EA0] leading-[1.7] max-w-[400px] mt-1">
            {step.description}
          </p>
          {/* Phone shown below text on mobile */}
          <div className="mt-5">
            <PhoneMockup stepIndex={index} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ======= Main Component ======= */

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);

  return (
    <section id="methode">
      <div className="section-container">
        {/* Header */}
        <div className="text-center">
          <span
            className="font-mono text-[12px] font-normal uppercase tracking-[0.15em] inline-block mb-4"
            style={{ color: "#CDFF00" }}
          >
            METHODE
          </span>
          <h2
            className="font-display font-[800] text-center"
            style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
          >
            <span style={{ color: "#F2F2FA" }}>Comment </span>
            <span style={{ color: "#CDFF00" }}>ca marche</span>
          </h2>
        </div>

        {/* Timeline */}
        <div
          ref={containerRef}
          className="relative mt-20 mx-auto"
          style={{ maxWidth: 900 }}
        >
          {/* Vertical line — desktop */}
          <div
            className="hidden md:block absolute top-0 bottom-0"
            style={{ left: 28, width: 2 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #CDFF00, #00FFB2, #CDFF00)",
                opacity: 0.15,
              }}
            />
            <motion.div
              className="absolute top-0 left-0 right-0 bottom-0 origin-top"
              style={{
                background:
                  "linear-gradient(180deg, #CDFF00, #00FFB2, #CDFF00)",
                scaleY: lineScaleY,
              }}
            />
          </div>

          {/* Vertical line — mobile */}
          <div
            className="block md:hidden absolute top-0 bottom-0"
            style={{ left: 20, width: 2 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #CDFF00, #00FFB2, #CDFF00)",
                opacity: 0.15,
              }}
            />
            <motion.div
              className="absolute top-0 left-0 right-0 bottom-0 origin-top"
              style={{
                background:
                  "linear-gradient(180deg, #CDFF00, #00FFB2, #CDFF00)",
                scaleY: lineScaleY,
              }}
            />
          </div>

          {/* Steps */}
          {steps.map((_, index) => (
            <Step key={index} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
