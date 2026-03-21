"use client";
import React from "react";
import { motion } from "motion/react";

type Testimonial = {
  text: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, role }, i) => (
                <div className="p-6 rounded-2xl border border-[#1E1E32] bg-[#0A0A14] max-w-xs w-full" key={i}>
                  <div className="text-[#F2F2FA] text-sm leading-relaxed font-body">{text}</div>
                  <div className="flex items-center gap-3 mt-5">
                    <div className="w-10 h-10 rounded-full bg-[#1E1E32] flex items-center justify-center text-sm font-mono text-[#CDFF00] shrink-0">
                      {name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <div className="font-body font-semibold text-sm text-[#F2F2FA] tracking-tight leading-5">{name}</div>
                      <div className="text-[#6B6B8A] text-xs font-mono leading-5 tracking-tight">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
