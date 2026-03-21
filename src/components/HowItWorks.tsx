"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Calibration instantanee",
    description:
      "Reponds a quelques questions et laisse l'IA analyser ton profil complet : morphologie, niveau, objectifs et contraintes.",
  },
  {
    number: "02",
    title: "Programme sur mesure",
    description:
      "Ton coach IA genere un programme d'entrainement et nutrition 100% adapte a ton profil unique.",
  },
  {
    number: "03",
    title: "Coaching en temps reel",
    description:
      "Pendant chaque seance, l'IA corrige ta posture, ajuste les charges et te guide en direct.",
  },
  {
    number: "04",
    title: "Evolution continue",
    description:
      "Ton programme s'adapte automatiquement selon tes progres, ta fatigue et tes retours.",
  },
];

/* ═══ Phone Screen Components ═══ */

function CalibrationScreen() {
  return (
    <div className="space-y-4">
      <div className="text-volt font-mono text-xs uppercase tracking-widest mb-4">
        Calibration
      </div>
      <div className="w-full bg-surface-lighter rounded-full h-2 mb-6">
        <div
          className="bg-gradient-to-r from-volt to-teal h-2 rounded-full"
          style={{ width: "65%" }}
        />
      </div>
      <div className="space-y-3">
        <div className="bg-surface-lighter rounded-lg p-3">
          <div className="text-muted text-xs mb-1">Objectif principal</div>
          <div className="text-foreground text-sm font-medium">
            Prise de masse
          </div>
        </div>
        <div className="bg-surface-lighter rounded-lg p-3">
          <div className="text-muted text-xs mb-1">Niveau</div>
          <div className="text-foreground text-sm font-medium">
            Intermediaire
          </div>
        </div>
        <div className="bg-surface-lighter rounded-lg p-3">
          <div className="text-muted text-xs mb-1">Frequence</div>
          <div className="text-foreground text-sm font-medium">
            4x / semaine
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgrammeScreen() {
  const exercises = [
    { name: "Squat", sets: "4x8", muscle: "Jambes" },
    { name: "Developpe couche", sets: "4x10", muscle: "Pectoraux" },
    { name: "Rowing barre", sets: "3x12", muscle: "Dos" },
    { name: "Presse epaules", sets: "3x10", muscle: "Epaules" },
  ];
  return (
    <div className="space-y-4">
      <div className="text-volt font-mono text-xs uppercase tracking-widest mb-4">
        Programme
      </div>
      <div className="text-foreground text-sm font-bold mb-3">
        Jour 1 — Upper Body
      </div>
      <div className="space-y-2">
        {exercises.map((ex) => (
          <div
            key={ex.name}
            className="flex items-center justify-between bg-surface-lighter rounded-lg p-3"
          >
            <div>
              <div className="text-foreground text-sm font-medium">
                {ex.name}
              </div>
              <div className="text-muted text-xs">{ex.muscle}</div>
            </div>
            <div className="text-volt font-mono text-xs">{ex.sets}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeanceScreen() {
  return (
    <div className="space-y-4">
      <div className="text-volt font-mono text-xs uppercase tracking-widest mb-4">
        Seance en cours
      </div>
      <div className="text-foreground text-lg font-bold mb-2">
        Squat — Serie 3/4
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1 bg-surface-lighter rounded-lg p-3 text-center">
          <div className="text-volt font-mono text-2xl font-bold">80kg</div>
          <div className="text-muted text-xs">Charge</div>
        </div>
        <div className="flex-1 bg-surface-lighter rounded-lg p-3 text-center">
          <div className="text-teal font-mono text-2xl font-bold">8</div>
          <div className="text-muted text-xs">Reps</div>
        </div>
      </div>
      <div className="bg-surface-lighter rounded-lg p-3">
        <div className="text-volt text-xs font-mono mb-1">IA FEEDBACK</div>
        <div className="text-foreground text-sm">
          Descends plus bas pour activer les fessiers. Genoux bien alignes.
        </div>
      </div>
    </div>
  );
}

function ProgresScreen() {
  const bars = [40, 55, 50, 65, 60, 75, 80];
  const labels = ["S1", "S2", "S3", "S4", "S5", "S6", "S7"];
  return (
    <div className="space-y-4">
      <div className="text-volt font-mono text-xs uppercase tracking-widest mb-4">
        Progres
      </div>
      <div className="text-foreground text-sm font-bold mb-2">
        Volume total (kg)
      </div>
      <div className="flex items-end gap-2 h-32">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-sm bg-gradient-to-t from-volt to-teal"
              style={{ height: `${h}%` }}
            />
            <span className="text-muted text-[10px] font-mono">
              {labels[i]}
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4">
        <div className="flex-1 bg-surface-lighter rounded-lg p-3 text-center">
          <div className="text-volt font-mono text-lg font-bold">+18%</div>
          <div className="text-muted text-xs">Force</div>
        </div>
        <div className="flex-1 bg-surface-lighter rounded-lg p-3 text-center">
          <div className="text-teal font-mono text-lg font-bold">-3.2%</div>
          <div className="text-muted text-xs">Masse grasse</div>
        </div>
      </div>
    </div>
  );
}

const phoneScreens = [
  CalibrationScreen,
  ProgrammeScreen,
  SeanceScreen,
  ProgresScreen,
];

/* ═══ Phone Mockup ═══ */

function PhoneMockup({ activeStep }: { activeStep: number }) {
  const ActiveScreen = phoneScreens[activeStep];
  return (
    <div className="relative w-[240px] h-[480px] mx-auto">
      <div className="absolute inset-0 rounded-[36px] border-2 border-surface-lighter bg-surface overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-background rounded-b-2xl z-10" />
        {/* Screen content */}
        <div className="absolute inset-0 pt-10 px-4 pb-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ActiveScreen />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-surface-lighter rounded-full" />
      </div>
    </div>
  );
}

/* ═══ Desktop Step Row ═══ */

function DesktopStepRow({
  step,
  index,
  activeStep,
}: {
  step: (typeof steps)[number];
  index: number;
  activeStep: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const isOdd = index % 2 === 0; // Steps 01, 03 => text left, phone right
  // Steps 02, 04 => text right, phone left

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr_80px_1fr] gap-0 min-h-[320px]">
      {/* Left column */}
      <div className={`flex items-center ${isOdd ? "justify-end pr-12" : "justify-start pl-12"}`}>
        {isOdd ? (
          /* Text content on left */
          <motion.div
            className="relative max-w-md text-right"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <div className="absolute -top-6 right-0 font-display text-7xl font-extrabold gradient-text opacity-20 select-none leading-none">
              {step.number}
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3 relative">
              {step.title}
            </h3>
            <p className="text-muted text-base leading-relaxed relative">
              {step.description}
            </p>
          </motion.div>
        ) : (
          /* Phone on left */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            <PhoneMockup activeStep={index} />
          </motion.div>
        )}
      </div>

      {/* Center timeline node */}
      <div className="flex justify-center relative">
        <motion.div
          className="w-16 h-16 rounded-full border-2 border-volt flex items-center justify-center bg-surface relative z-10 mt-[calc(50%-32px)]"
          animate={
            isInView
              ? {
                  boxShadow: [
                    "0 0 0px rgba(205,255,0,0)",
                    "0 0 24px rgba(205,255,0,0.4)",
                    "0 0 12px rgba(205,255,0,0.25)",
                  ],
                }
              : {}
          }
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="font-mono text-volt text-lg font-semibold">
            {step.number}
          </span>
        </motion.div>
      </div>

      {/* Right column */}
      <div className={`flex items-center ${isOdd ? "justify-start pl-12" : "justify-end pr-12"}`}>
        {isOdd ? (
          /* Phone on right */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            <PhoneMockup activeStep={index} />
          </motion.div>
        ) : (
          /* Text content on right */
          <motion.div
            className="relative max-w-md text-left"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <div className="absolute -top-6 left-0 font-display text-7xl font-extrabold gradient-text opacity-20 select-none leading-none">
              {step.number}
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3 relative">
              {step.title}
            </h3>
            <p className="text-muted text-base leading-relaxed relative">
              {step.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ═══ Mobile Step ═══ */

function MobileStep({
  step,
}: {
  step: (typeof steps)[number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className="relative flex items-start gap-5 pb-16">
      {/* Timeline node */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          className="w-14 h-14 rounded-full border-2 border-volt flex items-center justify-center bg-surface"
          animate={
            isInView
              ? {
                  boxShadow: [
                    "0 0 0px rgba(205,255,0,0)",
                    "0 0 24px rgba(205,255,0,0.4)",
                    "0 0 12px rgba(205,255,0,0.25)",
                  ],
                }
              : {}
          }
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="font-mono text-volt text-base font-semibold">
            {step.number}
          </span>
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        className="flex-1 pt-1"
        initial={{ opacity: 0, x: 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        <div className="font-display text-5xl font-extrabold gradient-text opacity-20 select-none leading-none mb-2">
          {step.number}
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground mb-3">
          {step.title}
        </h3>
        <p className="text-muted text-base leading-relaxed">
          {step.description}
        </p>
      </motion.div>
    </div>
  );
}

/* ═══ Main Component ═══ */

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  useEffect(() => {
    function handleScroll() {
      if (!sectionRef.current) return;
      const sectionRect = sectionRef.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      stepRefs.current.forEach((ref, index) => {
        if (!ref) return;
        const rect = ref.getBoundingClientRect();
        const stepCenter = rect.top + rect.height / 2;
        const distance = Math.abs(stepCenter - viewportCenter);
        if (distance < closestDistance && sectionRect.top < viewportCenter) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveStep(closestIndex);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="comment-ca-marche" ref={sectionRef}>
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl gradient-text mb-4">
            Comment ca marche
          </h2>
          <p className="text-muted text-lg">
            De zero a ton programme personnalise en quelques minutes.
          </p>
        </div>

        {/* ═══ Desktop Layout ═══ */}
        <div className="hidden md:block relative">
          {/* Vertical connecting line (center) */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5">
            <div className="absolute inset-0 bg-surface-lighter" />
            <motion.div
              className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-volt to-teal origin-top"
              style={{ scaleY: lineScaleY }}
            />
          </div>

          {/* Steps */}
          <div className="relative space-y-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
              >
                <DesktopStepRow
                  step={step}
                  index={index}
                  activeStep={activeStep}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ═══ Mobile Layout ═══ */}
        <div className="md:hidden relative">
          {/* Vertical connecting line (left) */}
          <div className="absolute left-7 top-0 bottom-0 w-0.5">
            <div className="absolute inset-0 bg-surface-lighter" />
            <motion.div
              className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-volt to-teal origin-top"
              style={{ scaleY: lineScaleY }}
            />
          </div>

          {/* Steps */}
          <div className="relative">
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
              >
                <MobileStep step={step} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
