"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

const col1 = [
  {
    text: "J'ai corrigé mon squat en 3 semaines. Mon kiné m'a demandé ce que j'avais changé. C'est Athlit.",
    name: "Julien M.",
    role: "Genève",
  },
  {
    text: "Je pensais que c'était un gadget. Après le body scan, j'ai compris que c'était un autre niveau. Bluffant.",
    name: "Sarah L.",
    role: "Lausanne",
  },
  {
    text: "L'IA détecte des déséquilibres qu'aucun coach en salle ne m'avait signalés. En 30 secondes.",
    name: "Thomas R.",
    role: "Fribourg",
  },
];

const col2 = [
  {
    text: "+18kg au squat en 8 semaines. Chaque séance est calibrée sur ma fatigue du jour. Aucune app ne fait ça.",
    name: "Marc D.",
    role: "Zurich",
  },
  {
    text: "Le coaching adaptatif est addictif. L'app sait quand je peux pousser et quand je dois récupérer. Magique.",
    name: "Lea B.",
    role: "Neuchâtel",
  },
  {
    text: "J'ai testé Freeletics, Nike Training, Hevy. Athlit est la seule app qui me corrige en temps réel.",
    name: "Kevin P.",
    role: "Berne",
  },
];

const col3 = [
  {
    text: "Le suivi sommeil a transformé ma récupération. Je ne savais pas que je m'entraînais fatigué.",
    name: "Sophie M.",
    role: "Montreux",
  },
  {
    text: "Un vrai coach personnel dans ma poche. Sauf qu'il ne prend pas de vacances et qu'il coûte 10 balles.",
    name: "Artan K.",
    role: "Genève",
  },
  {
    text: "Résultats visibles en 2 semaines. Mon entourage m'a demandé si j'avais changé de coach. Oui — c'est une IA.",
    name: "Nina C.",
    role: "Lausanne",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-[800] text-3xl md:text-5xl text-[#F2F2FA]">
            Ils n&apos;y croyaient pas.{" "}
            <span className="text-[#CDFF00]">Puis ils ont essayé.</span>
          </h2>
        </motion.div>

        <div
          className="flex justify-center gap-6 max-h-[750px] overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <TestimonialsColumn
            testimonials={col1}
            duration={15}
            className="hidden md:block"
          />
          <TestimonialsColumn testimonials={col2} duration={19} />
          <TestimonialsColumn
            testimonials={col3}
            duration={17}
            className="hidden md:block"
          />
        </div>
      </div>
    </section>
  );
}
