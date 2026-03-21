"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Timeline } from "@/components/ui/timeline";

const steps = [
  {
    title: "01",
    content: (
      <div>
        <h3 className="font-display font-[800] text-xl md:text-2xl text-[#F2F2FA] mb-3">
          Calibration instantanee
        </h3>
        <p className="text-[#8E8EA0] text-sm md:text-base leading-relaxed font-body">
          Ouvre l&apos;app. L&apos;IA scanne ton corps via la camera. Morphologie,
          mobilite, desequilibres — tout est detecte en 30 secondes. Pas de
          formulaire. Pas de questionnaire. De la donnee reelle.
        </p>
      </div>
    ),
  },
  {
    title: "02",
    content: (
      <div>
        <h3 className="font-display font-[800] text-xl md:text-2xl text-[#F2F2FA] mb-3">
          Ton programme tombe
        </h3>
        <p className="text-[#8E8EA0] text-sm md:text-base leading-relaxed font-body">
          En 10 secondes, l&apos;IA genere un programme complet : exercices,
          series, repos, progression. Adapte a TON corps, TON niveau, TES
          objectifs. Pas un template copie-colle.
        </p>
      </div>
    ),
  },
  {
    title: "03",
    content: (
      <div>
        <h3 className="font-display font-[800] text-xl md:text-2xl text-[#F2F2FA] mb-3">
          Coach en temps reel
        </h3>
        <p className="text-[#8E8EA0] text-sm md:text-base leading-relaxed font-body">
          Pendant ta seance, l&apos;IA observe chaque mouvement. Mauvaise
          posture ? Correction instantanee. Trop facile ? Elle augmente la
          charge. Trop dur ? Elle adapte. Un coach qui ne te lache pas.
        </p>
      </div>
    ),
  },
  {
    title: "04",
    content: (
      <div>
        <h3 className="font-display font-[800] text-xl md:text-2xl text-[#F2F2FA] mb-3">
          Tu progresses. Chaque jour.
        </h3>
        <p className="text-[#8E8EA0] text-sm md:text-base leading-relaxed font-body">
          Apres chaque seance, l&apos;algorithme apprend. Il connait tes
          patterns, anticipe ta fatigue, optimise ta progression. Plus tu
          l&apos;utilises, plus il devient precis.
        </p>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="methode" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-32">
          <span className="text-xs font-mono font-medium text-[#CDFF00] tracking-widest uppercase mb-4 block">
            LA METHODE
          </span>
          <h2 className="font-display font-[800] text-3xl md:text-5xl mb-8">
            <span className="text-[#F2F2FA]">4 etapes. </span>
            <span className="text-[#CDFF00]">Zero friction.</span>
          </h2>
        </div>
        <Timeline data={steps} />
      </motion.div>
    </section>
  );
}
