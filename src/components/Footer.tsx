"use client";

const productLinks = [
  { label: "Fonctionnalites", href: "#fonctionnalites" },
  { label: "Nutrition", href: "#nutrition" },
  { label: "Sommeil", href: "#sommeil" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Tarif", href: "#tarif" },
];

const gymLinks = [
  { label: "Offre B2B", href: "#salles-de-sport" },
  { label: "Espace admin", href: "#admin" },
  { label: "Contact", href: "#contact" },
];

function IconInstagram() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconX() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4l6.5 7.5M20 4l-6.5 7.5m0 0L20 20m-6.5-8.5L4 20" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const socialIcons = [
  { icon: <IconInstagram />, label: "Instagram", href: "#" },
  { icon: <IconX />, label: "X", href: "#" },
  { icon: <IconLinkedIn />, label: "LinkedIn", href: "#" },
  { icon: <IconTikTok />, label: "TikTok", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-surface-lighter">
      <div className="max-w-[1200px] mx-auto px-5 md:px-12 pt-20 pb-12">
        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1 — Brand */}
          <div>
            <a
              href="#"
              className="font-display text-volt text-2xl font-bold tracking-wider"
            >
              ATHLIT
            </a>
            <p className="text-muted text-sm mt-3 font-body">
              Ton coach personnel IA
            </p>
            <div className="flex items-center gap-4 mt-6">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-muted hover:text-foreground transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Produit */}
          <div>
            <h4 className="font-display text-foreground text-sm uppercase tracking-widest mb-4">
              Produit
            </h4>
            <ul>
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-foreground transition-colors duration-200 block mb-2.5 font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Salles de sport */}
          <div>
            <h4 className="font-display text-foreground text-sm uppercase tracking-widest mb-4">
              Salles de sport
            </h4>
            <ul>
              {gymLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted text-sm hover:text-foreground transition-colors duration-200 block mb-2.5 font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-surface-lighter flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted text-xs font-body">
            &copy; 2026 Athlit &middot; Geneva, Switzerland
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#confidentialite"
              className="text-muted text-xs hover:text-foreground transition-colors duration-200 font-body"
            >
              Confidentialite
            </a>
            <a
              href="#conditions"
              className="text-muted text-xs hover:text-foreground transition-colors duration-200 font-body"
            >
              Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
