"use client";

import { motion } from "framer-motion";

const advantages = [
  "Coach IA disponible 24/7",
  "Body Scan et analyse morphologique",
  "Correction posture en temps reel",
  "Programme d'entrainement adaptatif",
  "Plan nutritionnel personnalise",
  "Suivi sommeil et recuperation",
  "Acces a la marketplace",
];

export default function Pricing() {
  return (
    <section id="tarif">
      <div className="section-container">
        {/* Label */}
        <p
          className="font-mono text-center uppercase"
          style={{
            fontSize: "12px",
            color: "#CDFF00",
            letterSpacing: "0.15em",
          }}
        >
          TARIF FONDATEURS
        </p>

        {/* Title */}
        <h2
          className="font-display text-center"
          style={{
            fontWeight: 800,
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.2,
            marginTop: "16px",
          }}
        >
          <span style={{ color: "#F2F2FA" }}>Un prix.</span>{" "}
          <span style={{ color: "#CDFF00" }}>Tout inclus.</span>
        </h2>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mt-16 relative overflow-hidden"
          style={{
            maxWidth: "480px",
            background: "#0A0A14",
            border: "1px solid #1E1E32",
            borderRadius: "28px",
            padding: "48px 40px",
          }}
        >
          {/* Subtle glow top right */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: "-60px",
              right: "-60px",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "rgba(205,255,0,0.04)",
              filter: "blur(60px)",
            }}
          />

          {/* Badge */}
          <div className="flex justify-center">
            <span
              className="font-mono uppercase"
              style={{
                background: "rgba(205,255,0,0.05)",
                border: "1px solid rgba(205,255,0,0.15)",
                borderRadius: "999px",
                padding: "6px 16px",
                fontSize: "11px",
                color: "#CDFF00",
                letterSpacing: "0.05em",
              }}
            >
              FOUNDERS BETA
            </span>
          </div>

          {/* Price */}
          <div className="text-center mt-8">
            <div className="flex items-baseline justify-center gap-2">
              <span
                className="font-display"
                style={{
                  fontWeight: 800,
                  fontSize: "56px",
                  color: "#F2F2FA",
                  lineHeight: 1,
                }}
              >
                9.90
              </span>
              <span
                className="font-body"
                style={{
                  fontWeight: 400,
                  fontSize: "18px",
                  color: "#6B6B8A",
                }}
              >
                CHF/mois
              </span>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "#6B6B8A",
                textDecoration: "line-through",
                marginTop: "8px",
              }}
            >
              19.90 CHF
            </p>
            <p
              className="font-body"
              style={{
                fontWeight: 400,
                fontSize: "14px",
                color: "#8E8EA0",
                marginTop: "8px",
              }}
            >
              Prix bloque a vie pour les fondateurs.
            </p>
          </div>

          {/* Advantages list */}
          <div className="flex flex-col mt-8" style={{ gap: "12px" }}>
            {advantages.map((item) => (
              <div
                key={item}
                className="flex flex-row items-center"
                style={{ gap: "12px" }}
              >
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "rgba(205,255,0,0.08)",
                    border: "1px solid rgba(205,255,0,0.15)",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#CDFF00"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="4,12 10,18 20,6" />
                  </svg>
                </div>
                <span
                  className="font-body"
                  style={{
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#D0D0E0",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 50px rgba(205,255,0,0.35)",
            }}
            transition={{ duration: 0.2 }}
            className="font-display mt-8 w-full text-center cursor-pointer"
            style={{
              background: "#CDFF00",
              borderRadius: "16px",
              padding: "18px",
              fontWeight: 700,
              fontSize: "16px",
              color: "#04040A",
              border: "none",
              boxShadow: "0 0 30px rgba(205,255,0,0.2)",
            }}
          >
            Rejoindre la Beta
          </motion.button>

          {/* Counter */}
          <p
            className="font-mono text-center mt-4"
            style={{
              fontSize: "12px",
              color: "#6B6B8A",
            }}
          >
            73 places restantes sur 200
          </p>
        </motion.div>
      </div>
    </section>
  );
}
