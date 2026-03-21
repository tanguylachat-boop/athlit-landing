"use client";

import { Instagram, Music, Linkedin } from "lucide-react";

const productLinks = [
  { label: "Fonctionnalit\u00e9s", href: "#fonctionnalites" },
  { label: "Nutrition", href: "#fonctionnalites" },
  { label: "Sommeil", href: "#fonctionnalites" },
  { label: "Marketplace", href: "#fonctionnalites" },
  { label: "Tarif", href: "#tarif" },
];

const gymLinks = [
  { label: "Offre B2B", href: "#b2b" },
  { label: "Espace admin", href: "#b2b" },
  { label: "Contactez-nous", href: "mailto:hello@athlit.ch" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Music, label: "TikTok", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E32]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <span className="font-display font-extrabold text-[18px] text-[#CDFF00]">
              ATHLIT.
            </span>
            <p className="font-body text-[13px] text-[#6B6B8A] mt-3">
              Ton corps. Pilot\u00e9 par l&apos;IA.
            </p>
          </div>

          {/* Produit */}
          <div>
            <h4 className="font-body font-semibold text-[13px] text-[#8E8EA0] uppercase tracking-[0.1em] mb-4">
              Produit
            </h4>
            <ul className="flex flex-col gap-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-[14px] text-[#6B6B8A] hover:text-[#D0D0E0] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Salles de sport */}
          <div>
            <h4 className="font-body font-semibold text-[13px] text-[#8E8EA0] uppercase tracking-[0.1em] mb-4">
              Salles de sport
            </h4>
            <ul className="flex flex-col gap-2.5">
              {gymLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-[14px] text-[#6B6B8A] hover:text-[#D0D0E0] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* R\u00e9seaux */}
          <div>
            <h4 className="font-body font-semibold text-[13px] text-[#8E8EA0] uppercase tracking-[0.1em] mb-4">
              R\u00e9seaux
            </h4>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="text-[#6B6B8A] hover:text-[#CDFF00] transition-colors duration-200"
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-[#1E1E32]">
          <p className="font-body text-[12px] text-[#333350]">
            &copy; 2026 Athlit &middot; Geneva, Switzerland
          </p>
        </div>
      </div>
    </footer>
  );
}
