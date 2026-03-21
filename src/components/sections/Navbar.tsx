"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(4,4,10,0.85)] backdrop-blur-xl border-b border-[#1E1E32]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 md:px-12 h-16">
        <a href="#" aria-label="Athlit — Accueil" className="font-display font-[800] text-xl text-[#F2F2FA] tracking-tight">
          ATHLIT.
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors text-sm font-body font-medium">
            Fonctionnalites
          </a>
          <a href="#methode" className="text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors text-sm font-body font-medium">
            Methode
          </a>
          <a href="#tarif" className="text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors text-sm font-body font-medium">
            Tarif
          </a>
        </div>

        <motion.a
          href="#tarif"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#CDFF00] text-[#04040A] px-5 py-2 rounded-full text-sm font-body font-semibold"
        >
          Rejoindre la Beta
        </motion.a>
      </div>
    </nav>
  );
}
