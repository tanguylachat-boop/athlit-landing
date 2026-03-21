"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

const col1 = [
  {
    text: "J'ai corrige mon squat en 3 semaines. Mon kine m'a demande ce que j'avais change. C'est Athlit.",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    name: "Julien M.",
    role: "Geneve",
  },
  {
    text: "Je pensais que c'etait un gadget. Apres le body scan, j'ai compris que c'etait un autre niveau. Bluffant.",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    name: "Sarah L.",
    role: "Lausanne",
  },
  {
    text: "L'IA detecte des desequilibres qu'aucun coach en salle ne m'avait signales. En 30 secondes.",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    name: "Thomas R.",
    role: "Fribourg",
  },
];

const col2 = [
  {
    text: "+18kg au squat en 8 semaines. Chaque seance est calibree sur ma fatigue du jour. Aucune app ne fait ca.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Marc D.",
    role: "Zurich",
  },
  {
    text: "Le coaching adaptatif est addictif. L'app sait quand je peux pousser et quand je dois recuperer. Magique.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Lea B.",
    role: "Neuchatel",
  },
  {
    text: "J'ai teste Freeletics, Nike Training, Hevy. Athlit est la seule app qui me corrige en temps reel.",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    name: "Kevin P.",
    role: "Berne",
  },
];

const col3 = [
  {
    text: "Le suivi sommeil a transforme ma recuperation. Je ne savais pas que je m'entrainais fatigue.",
    image: "https://randomuser.me/api/portraits/women/7.jpg",
    name: "Sophie M.",
    role: "Montreux",
  },
  {
    text: "Un vrai coach personnel dans ma poche. Sauf qu'il ne prend pas de vacances et qu'il coute 10 balles.",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    name: "Artan K.",
    role: "Geneve",
  },
  {
    text: "Resultats visibles en 2 semaines. Mon entourage m'a demande si j'avais change de coach. Oui — c'est une IA.",
    image: "https://randomuser.me/api/portraits/women/9.jpg",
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
            <span className="text-[#CDFF00]">Puis ils ont essaye.</span>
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
