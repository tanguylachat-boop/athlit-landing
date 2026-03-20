"use client";

import { motion } from "framer-motion";

const productLinks = [
  { label: "Fonctionnalites", href: "#features" },
  { label: "Nutrition", href: "#features" },
  { label: "Sommeil", href: "#features" },
  { label: "Marketplace", href: "#features" },
  { label: "Tarif", href: "#pricing" },
];

const gymLinks = [
  { label: "Offre B2B", href: "#gym" },
  { label: "Espace admin", href: "#gym" },
  { label: "Contactez-nous", href: "mailto:hello@athlit.ch" },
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
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          {/* Logo + tagline */}
          <div className="flex-shrink-0">
            <a
              href="#"
              className="font-display font-bold text-xl tracking-tight text-foreground"
            >
              ATHLIT<span className="text-volt">.</span>
            </a>
            <p className="text-xs text-muted/30 mt-3 font-body max-w-[200px] leading-relaxed">
              Ton corps. Pilote par l&apos;IA.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-8">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/[0.06] flex items-center justify-center text-muted/30 hover:text-volt hover:border-volt/20 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-20">
            {/* Produit */}
            <div>
              <p className="text-[10px] font-mono text-muted/40 uppercase tracking-[0.2em] mb-5">
                Produit
              </p>
              <nav className="flex flex-col gap-3.5">
                {productLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted/40 hover:text-foreground/60 transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Salles de sport */}
            <div>
              <p className="text-[10px] font-mono text-muted/40 uppercase tracking-[0.2em] mb-5">
                Salles de sport
              </p>
              <nav className="flex flex-col gap-3.5">
                {gymLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted/40 hover:text-foreground/60 transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 pt-8 border-t border-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[11px] text-muted/20 font-body">
            &copy; 2026 Athlit &middot; Geneva, Switzerland
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[11px] text-muted/20 hover:text-muted/40 transition-colors font-body"
            >
              Mentions legales
            </a>
            <a
              href="#"
              className="text-[11px] text-muted/20 hover:text-muted/40 transition-colors font-body"
            >
              Confidentialite
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
