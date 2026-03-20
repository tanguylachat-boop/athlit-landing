"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [isDesktop, setIsDesktop] = useState(false);
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.8 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsDesktop(mq.matches);
    if (!mq.matches) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  if (!isDesktop) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9998] mix-blend-screen"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
    >
      <div
        className="rounded-full"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(205,255,0,0.07) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
    </motion.div>
  );
}
