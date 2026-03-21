"use client";

import { Instagram } from "lucide-react";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const productLinks = [
  { label: "Body Scan IA", href: "#features" },
  { label: "Coach Adaptatif", href: "#features" },
  { label: "Nutrition IA", href: "#features" },
  { label: "Gamification", href: "#features" },
  { label: "Marketplace", href: "#features" },
  { label: "Tarifs", href: "#tarif" },
];

const gymLinks = [
  { label: "Solution Salles", href: "#b2b" },
  { label: "Dashboard Admin", href: "#b2b" },
  { label: "Contactez-nous", href: "mailto:hello@athlit.app" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E32] py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo */}
        <div>
          <span className="font-display font-[800] text-xl text-[#F2F2FA] block mb-3">
            ATHLIT.
          </span>
          <p className="text-[#6B6B8A] text-sm font-body leading-relaxed">
            Ton coach fitness propulsé par l&apos;intelligence artificielle.
            Swiss Made.
          </p>
        </div>

        {/* Produit */}
        <div>
          <span className="text-[#8E8EA0] text-xs font-mono font-medium uppercase tracking-widest mb-4 block">
            Produit
          </span>
          <ul className="flex flex-col gap-2.5">
            {productLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#6B6B8A] hover:text-[#F2F2FA] text-sm font-body transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Salles */}
        <div>
          <span className="text-[#8E8EA0] text-xs font-mono font-medium uppercase tracking-widest mb-4 block">
            Salles de sport
          </span>
          <ul className="flex flex-col gap-2.5">
            {gymLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#6B6B8A] hover:text-[#F2F2FA] text-sm font-body transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Reseaux */}
        <div>
          <span className="text-[#8E8EA0] text-xs font-mono font-medium uppercase tracking-widest mb-4 block">
            Réseaux
          </span>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Athlit sur Instagram"
              className="text-[#6B6B8A] hover:text-[#F2F2FA] transition-colors"
            >
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="Athlit sur TikTok"
              className="text-[#6B6B8A] hover:text-[#F2F2FA] transition-colors"
            >
              <TikTokIcon className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="Athlit sur LinkedIn"
              className="text-[#6B6B8A] hover:text-[#F2F2FA] transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 pt-6 border-t border-[#1E1E32]">
        <p className="text-[#6B6B8A] text-xs font-mono">
          &copy; 2026 Athlit - Geneva, Switzerland
        </p>
      </div>
    </footer>
  );
}
