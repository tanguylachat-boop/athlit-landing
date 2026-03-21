"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const LOGOS = [
  "TechCrunch",
  "ProductHunt",
  "Swiss Startup Awards",
  "Forbes",
  "WebSummit",
];

const testimonials = [
  {
    quote:
      "L'IA qui comprend vraiment mon corps. Jamais eu un programme aussi adapte.",
    author: "Marc D.",
    location: "Geneve",
    stat: "+12kg muscle",
    initials: "MD",
  },
  {
    quote:
      "Mon coach IA est disponible a 5h du matin comme a 23h. Game changer.",
    author: "Julie R.",
    location: "Lausanne",
    stat: "-8% masse grasse",
    initials: "JR",
  },
  {
    quote:
      "La calibration initiale m'a bluffee. Il savait exactement ou je partais.",
    author: "Thomas K.",
    location: "Zurich",
    stat: "98% adherence",
    initials: "TK",
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = ((centerY - y) / centerY) * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass rounded-2xl p-8 transition-transform duration-200 ease-out"
      style={{ willChange: "transform" }}
    >
      <p className="text-foreground text-base leading-relaxed mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-volt to-teal flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm">
            {testimonial.initials}
          </span>
        </div>

        <div className="flex-1">
          <p className="text-foreground font-bold text-sm">
            {testimonial.author}
          </p>
          <p className="text-muted text-xs">{testimonial.location}</p>
        </div>

        <span className="bg-volt/10 text-volt font-mono text-xs px-3 py-1 rounded-full whitespace-nowrap">
          {testimonial.stat}
        </span>
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function SocialProof() {
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(testimonialsRef, { once: true, amount: 0.2 });

  return (
    <section id="social-proof">
      <div className="section-container">
        {/* LOGO MARQUEE */}
        <div className="relative overflow-hidden py-8">
          {/* Left fade mask */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          {/* Right fade mask */}
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

          <div className="animate-marquee flex w-max gap-16 items-center">
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <span
                key={`${logo}-${i}`}
                className="font-mono text-muted/40 text-lg uppercase tracking-widest whitespace-nowrap select-none"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        {/* TESTIMONIALS */}
        <motion.div
          ref={testimonialsRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.author} variants={cardVariants}>
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
