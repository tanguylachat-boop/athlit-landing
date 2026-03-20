"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Fonctionnalites", href: "#features" },
  { label: "Methode", href: "#how-it-works" },
  { label: "Tarif", href: "#pricing" },
  { label: "Contact", href: "mailto:hello@athlit.ch" },
];

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M9.52 6.77L15.48 0h-1.41L8.9 5.88 4.76 0H0l6.25 9.1L0 16h1.41l5.46-6.35L11.24 16H16L9.52 6.77zM7.59 8.97l-.63-.9L1.92 1.04h2.17l4.06 5.81.63.9 5.28 7.56h-2.17L7.59 8.97z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="4" r="0.8" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 7v4M5 5v.01M7.5 11V8.5a1.5 1.5 0 013 0V11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const socials = [
  { Icon: XIcon, href: "#", label: "X" },
  { Icon: InstagramIcon, href: "#", label: "Instagram" },
  { Icon: LinkedInIcon, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          {/* Logo + tagline */}
          <div>
            <a
              href="#"
              className="font-display font-bold text-lg tracking-tight text-foreground"
            >
              ATHLIT<span className="text-volt">.</span>
            </a>
            <p className="text-xs text-muted/40 mt-2 font-body">
              Ton corps. Pilote par l&apos;IA.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted/50 hover:text-foreground/70 transition-colors duration-300 font-body"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/[0.06] flex items-center justify-center text-muted/40 hover:text-volt hover:border-volt/20 transition-all duration-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 pt-8 border-t border-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[11px] text-muted/30 font-body">
            &copy; 2026 Athlit &middot; Geneva, Switzerland
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[11px] text-muted/30 hover:text-muted/50 transition-colors font-body"
            >
              Mentions legales
            </a>
            <a
              href="#"
              className="text-[11px] text-muted/30 hover:text-muted/50 transition-colors font-body"
            >
              Confidentialite
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
