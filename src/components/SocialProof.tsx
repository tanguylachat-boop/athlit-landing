"use client";

import { motion } from "framer-motion";

const logos = [
  "TechCrunch",
  "ProductHunt",
  "Swiss Startup Awards",
  "Forbes",
  "Web Summit",
  "Wired",
];

const testimonials = [
  {
    name: "Lucas M.",
    city: "Gen\u00e8ve",
    stat: "+34% forme",
    initial: "L",
    quote:
      "L\u2019IA s\u2019adapte parfaitement \u00e0 ma r\u00e9cup\u00e9ration. Apr\u00e8s 8 semaines, mes performances ont explos\u00e9. C\u2019est la premi\u00e8re app qui comprend vraiment mon corps.",
  },
  {
    name: "Sarah K.",
    city: "Lausanne",
    stat: "12 sem. streak",
    initial: "S",
    quote:
      "Le syst\u00e8me de niveaux et les d\u00e9fis hebdomadaires me poussent \u00e0 rester r\u00e9guli\u00e8re. 12 semaines sans rater une s\u00e9ance, du jamais vu pour moi.",
  },
  {
    name: "Marc D.",
    city: "Z\u00fcrich",
    stat: "+18kg squat",
    initial: "M",
    quote:
      "La correction de posture en temps r\u00e9el a tout chang\u00e9. J\u2019ai progress\u00e9 plus en 3 mois qu\u2019en 2 ans seul. Mon squat a pris 18kg proprement.",
  },
];

export default function SocialProof() {
  return (
    <section>
      {/* Marquee */}
      <div className="relative overflow-hidden py-8 border-y border-[#1E1E32]">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#04040A] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#04040A] to-transparent z-10" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((logo, i) => (
            <span
              key={i}
              className="font-display font-semibold text-[14px] text-[#333350] uppercase tracking-[0.15em] mx-6"
            >
              {logo}
              <span className="ml-6">&middot;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="section-container">
        <p className="font-mono text-[12px] text-[#6B6B8A] tracking-[0.15em] text-center mt-20">
          CE QUE DISENT NOS BETA TESTEURS
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group bg-[#0A0A14] border border-[#1E1E32] rounded-[24px] p-8 relative transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(205,255,0,0.1)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
            >
              {/* Stat badge */}
              <div className="absolute top-6 right-6">
                <span className="inline-block bg-[rgba(205,255,0,0.08)] border border-[rgba(205,255,0,0.15)] rounded-full px-3 py-1 font-display font-bold text-[12px] text-[#CDFF00]">
                  {t.stat}
                </span>
              </div>

              {/* Quote mark */}
              <span className="font-display font-extrabold text-[48px] leading-none text-[rgba(205,255,0,0.1)] block mb-4 select-none">
                &#10077;
              </span>

              {/* Quote text */}
              <p className="font-body text-[15px] text-[#A8A8C0] leading-[1.7]">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-full bg-[#1A1A28] flex items-center justify-center">
                  <span className="font-display font-bold text-[16px] text-[#CDFF00]">
                    {t.initial}
                  </span>
                </div>
                <div>
                  <p className="font-body font-semibold text-[14px] text-[#D0D0E0]">
                    {t.name}
                  </p>
                  <p className="font-body text-[12px] text-[#6B6B8A]">
                    Beta testeur &middot; {t.city}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
