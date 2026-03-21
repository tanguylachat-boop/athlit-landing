"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#features", label: "Fonctionnalités" },
  { href: "#methode", label: "Méthode" },
  { href: "#tarif", label: "Tarif" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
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

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors text-sm font-body font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            href="#tarif"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:inline-flex bg-[#CDFF00] text-[#04040A] px-5 py-2 rounded-full text-sm font-body font-semibold"
          >
            Rejoindre la Beta
          </motion.a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 text-[#F2F2FA]"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[rgba(4,4,10,0.95)] backdrop-blur-xl border-t border-[#1E1E32]"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors text-sm font-body font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#tarif"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex justify-center bg-[#CDFF00] text-[#04040A] px-5 py-2.5 rounded-full text-sm font-body font-semibold"
              >
                Rejoindre la Beta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
