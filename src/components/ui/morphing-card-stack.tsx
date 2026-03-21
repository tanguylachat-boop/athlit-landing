"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface CardData {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface MorphingCardStackProps {
  cards: CardData[];
}

const DRAG_THRESHOLD = 60;
const STACK_OFFSET = 10;
const STACK_SCALE = 0.06;
const MAX_BEHIND = 2; // how many cards to show behind active

function StackCard({
  card,
  index,      // 0 = top/active
  total,
  onSwipeLeft,
  onSwipeRight,
  isActive,
}: {
  card: CardData;
  index: number;
  total: number;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  isActive: boolean;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-18, 0, 18]);
  const opacity = useTransform(x, [-250, -120, 0, 120, 250], [0, 1, 1, 1, 0]);

  // Behind-card positioning
  const behindIndex = Math.min(index, MAX_BEHIND);
  const yOffset = behindIndex * STACK_OFFSET;
  const scaleOffset = 1 - behindIndex * STACK_SCALE;
  const zIndex = total - index;

  // Subtle glow intensity based on position in stack
  const glowAlpha = index === 0 ? 0.35 : index === 1 ? 0.18 : 0.08;

  const handleDragEnd = () => {
    const val = x.get();
    if (val < -DRAG_THRESHOLD) {
      animate(x, -350, { duration: 0.3, ease: "easeIn", onComplete: onSwipeLeft });
    } else if (val > DRAG_THRESHOLD) {
      animate(x, 350, { duration: 0.3, ease: "easeIn", onComplete: onSwipeRight });
    } else {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 28 });
    }
  };

  return (
    <motion.div
      style={{
        x: isActive ? x : 0,
        rotate: isActive ? rotate : 0,
        opacity: isActive ? opacity : 1,
        y: yOffset,
        scale: scaleOffset,
        zIndex,
        position: "absolute",
        width: "100%",
      }}
      animate={{ y: yOffset, scale: scaleOffset }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      drag={isActive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={isActive ? handleDragEnd : undefined}
      className="cursor-grab active:cursor-grabbing select-none"
    >
      <div
        className="relative rounded-2xl p-6 overflow-hidden"
        style={{
          background: "rgba(10,10,20,0.85)",
          backdropFilter: "blur(16px)",
          border: `1px solid rgba(205,255,0,${glowAlpha})`,
          boxShadow: index === 0
            ? `0 0 40px rgba(205,255,0,0.08), 0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)`
            : "none",
        }}
      >
        {/* Corner accent */}
        {index === 0 && (
          <>
            <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none" style={{ borderTop: "1.5px solid rgba(205,255,0,0.6)", borderLeft: "1.5px solid rgba(205,255,0,0.6)", borderRadius: "16px 0 0 0" }} />
            <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none" style={{ borderBottom: "1.5px solid rgba(205,255,0,0.2)", borderRight: "1.5px solid rgba(205,255,0,0.2)", borderRadius: "0 0 16px 0" }} />
          </>
        )}

        <div className="relative z-10">
          {/* Icon */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
            style={{
              background: "rgba(205,255,0,0.08)",
              border: "1px solid rgba(205,255,0,0.15)",
            }}
          >
            <card.icon className="w-5 h-5 text-[#CDFF00]" />
          </div>

          {/* Title */}
          <h3 className="font-display font-[800] text-lg text-[#F2F2FA] mb-3 tracking-tight">
            {card.title}
          </h3>

          {/* Divider */}
          <div
            className="h-px mb-4"
            style={{
              background: "linear-gradient(90deg, rgba(205,255,0,0.3), transparent)",
            }}
          />

          {/* Description */}
          <p className="text-[#8E8EA0] text-sm leading-relaxed font-body">
            {card.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function MorphingCardStack({ cards }: MorphingCardStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = cards.length;

  // Reorder: active card first, rest behind
  const orderedIndices = Array.from({ length: total }, (_, i) =>
    (activeIndex + i) % total
  );

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Stack container */}
      <div
        className="relative w-full"
        style={{ height: 280 }}
      >
        {orderedIndices.map((cardIdx, stackPos) => (
          <StackCard
            key={cardIdx}
            card={cards[cardIdx]}
            index={stackPos}
            total={total}
            isActive={stackPos === 0}
            onSwipeLeft={goNext}
            onSwipeRight={goPrev}
          />
        ))}
      </div>

      {/* Swipe hint — shown only on first render */}
      <p className="font-mono text-[11px] text-[#6B6B8A] tracking-[0.15em] uppercase select-none mt-1">
        Glisser pour naviguer
      </p>

      {/* Pagination dots */}
      <div className="flex items-center gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to card ${i + 1}`}
            className="transition-all duration-300"
            style={{
              width: i === activeIndex ? 24 : 6,
              height: 6,
              borderRadius: 3,
              background: i === activeIndex
                ? "#CDFF00"
                : "rgba(205,255,0,0.2)",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}
