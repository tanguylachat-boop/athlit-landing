"use client";

import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "duplicate" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading" || status === "success") return;
    setStatus("loading");
    try {
      const res = await fetch(
        "https://axdglhlhgovacefwbdfu.supabase.co/rest/v1/waitlist",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({ email, source: "landing_page" }),
        }
      );
      if (res.status === 201) {
        setStatus("success");
      } else if (res.status === 409) {
        setStatus("duplicate");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="rejoindre"
      ref={ref}
      className="py-32 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[rgba(205,255,0,0.06)] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-[rgba(0,255,178,0.04)] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display font-[800] text-3xl md:text-5xl mb-4">
            <span className="text-[#F2F2FA]">Ton corps ne va pas </span>
            <span className="text-[#CDFF00]">s&apos;entraîner tout seul.</span>
          </h2>
          <p className="text-[#8E8EA0] text-base md:text-lg mb-10 font-body">
            Laisse ton email. Sois parmi les 100 premiers. Places limitées.
          </p>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <label htmlFor="beta-email" className="sr-only">
              Ton adresse email
            </label>
            <input
              id="beta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ton@email.com"
              autoComplete="email"
              disabled={status === "loading" || status === "success"}
              className="w-full sm:flex-1 px-5 py-3.5 rounded-xl bg-[#0A0A14] border border-[#1E1E32] text-[#F2F2FA] text-sm font-body placeholder:text-[#6B6B8A] outline-none focus:border-[#CDFF00] transition-colors disabled:opacity-50"
            />
            <LiquidButton
              type="submit"
              disabled={status === "loading" || status === "success"}
              size="xl"
              className="w-full sm:w-auto text-[#CDFF00] font-semibold font-body whitespace-nowrap"
            >
              {status === "loading" ? "..." : "Rejoindre la Beta"}
            </LiquidButton>
          </motion.form>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.p
                key="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 mt-4 text-sm font-body"
                style={{ color: "#CDFF00" }}
              >
                <Check size={14} />
                Tu es sur la liste. On te contacte très vite.
              </motion.p>
            )}
            {status === "duplicate" && (
              <motion.p
                key="duplicate"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm font-body text-[#8E8EA0]"
              >
                Tu es déjà inscrit.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm font-body text-red-400"
              >
                Une erreur est survenue. Réessaye.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
