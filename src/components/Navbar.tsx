"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Fonctionnalit\u00e9s", href: "#fonctionnalites" },
  { label: "M\u00e9thode", href: "#methode" },
  { label: "Tarif", href: "#tarif" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full z-50"
        animate={{
          backgroundColor: scrolled ? "rgba(4,4,10,0.85)" : "rgba(4,4,10,0)",
          borderBottomColor: scrolled ? "#1E1E32" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
        }}
        transition={{ duration: 0.4 }}
        style={{
          borderBottom: "1px solid transparent",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
        }}
      >
        <div className="mx-auto flex items-center justify-between max-w-[1200px] px-6 md:px-12 py-4">
          <a href="#" className="font-display font-extrabold text-[18px] text-[#F2F2FA] select-none">
            ATHLIT.
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body font-medium text-[14px] text-[#8E8EA0] hover:text-[#F2F2FA] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center">
            <a
              href="#rejoindre"
              className="hidden md:inline-flex font-display font-bold text-[13px] bg-[#CDFF00] text-[#04040A] rounded-full px-6 py-2.5 hover:brightness-110 transition-all duration-200"
            >
              Rejoindre la Beta
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 text-[#F2F2FA]"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[rgba(4,4,10,0.95)] backdrop-blur-xl flex flex-col items-center justify-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="text-[#F2F2FA] text-2xl font-display tracking-wide hover:text-[#CDFF00] transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#rejoindre"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * navLinks.length, duration: 0.3 }}
                className="mt-4 bg-[#CDFF00] text-[#04040A] font-display font-bold rounded-full px-8 py-3 text-lg hover:brightness-110 transition-all duration-200"
              >
                Rejoindre la Beta
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
