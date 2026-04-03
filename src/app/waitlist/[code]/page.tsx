"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Share2, Trophy, ArrowUp, Users, Sparkles } from "lucide-react";

interface WaitlistStatus {
  position: number;
  referral_count: number;
  tier: string;
  referral_code: string;
  total: number;
  leaderboard: {
    queue_position: number;
    referral_count: number;
    tier: string;
    display_name: string;
  }[];
}

const TIERS = [
  { key: "waiting", label: "Waiting", minRefs: 0, color: "#6B6B80" },
  { key: "early_access", label: "Early Access", minRefs: 1, color: "#CDFF00" },
  { key: "founders", label: "Founders", minRefs: 3, color: "#00FFB2" },
  { key: "vip", label: "VIP", minRefs: 10, color: "#A855F7" },
];

const TIER_REWARDS: Record<string, string[]> = {
  waiting: ["Tu es sur la liste !"],
  early_access: ["Skip la file d'attente", "1 mois gratuit"],
  founders: ["Founders Badge exclusif", "Prix beta a vie (9.90 CHF/mois)"],
  vip: ["Vetements Athlit Drop 01 gratuits", "Acces a vie au prix beta", "Badge VIP"],
};

function getTierIndex(tier: string) {
  return TIERS.findIndex((t) => t.key === tier);
}

function getNextTier(tier: string) {
  const idx = getTierIndex(tier);
  if (idx < TIERS.length - 1) return TIERS[idx + 1];
  return null;
}

export default function WaitlistConfirmPage() {
  const params = useParams();
  const code = params.code as string;

  const [data, setData] = useState<WaitlistStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const referralLink = typeof window !== "undefined"
    ? `${window.location.origin}?ref=${code}`
    : "";

  const fetchStatus = useCallback(async () => {
    const res = await fetch(`/api/waitlist/status?code=${code}`);
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, [code]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const text = `Je viens de rejoindre la waitlist Athlit — le coach fitness IA qui t'engueule si tu skip le leg day. Rejoins avant moi : ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareTwitter = () => {
    const text = `Just joined the @athlit_app waitlist — an AI fitness coach that actually gets mad if you skip leg day. Join before me:`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralLink)}`,
      "_blank"
    );
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#04040A] flex items-center justify-center">
        <div className="loader" />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-[#04040A] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-display font-extrabold text-2xl text-[#F2F2FA] mb-2">
            Lien invalide
          </h1>
          <p className="font-body text-[#6B6B8A] mb-6">
            Ce code de parrainage n&apos;existe pas.
          </p>
          <a
            href="/"
            className="font-display font-bold text-sm bg-[#CDFF00] text-[#04040A] rounded-full px-8 py-3 inline-block"
          >
            Rejoindre la waitlist
          </a>
        </div>
      </main>
    );
  }

  const nextTier = getNextTier(data.tier);
  const currentTierData = TIERS.find((t) => t.key === data.tier)!;
  const progressToNext = nextTier
    ? Math.min((data.referral_count / nextTier.minRefs) * 100, 100)
    : 100;

  return (
    <main className="min-h-screen bg-[#04040A] py-12 px-6 md:px-12">
      <div className="max-w-[560px] mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-10"
        >
          <a href="/" className="inline-block">
            <span className="font-display font-extrabold text-2xl text-[#F2F2FA] tracking-tight">
              ATHLIT
            </span>
          </a>
        </motion.div>

        {/* Position Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-8 mb-6 text-center relative overflow-hidden"
          style={{
            background: "#0A0A14",
            border: "1px solid #1E1E32",
          }}
        >
          {/* Glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[200px] pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${currentTierData.color}15, transparent 70%)`,
              filter: "blur(60px)",
            }}
          />

          <p className="font-mono text-[11px] tracking-[0.15em] text-[#CDFF00] mb-4 relative z-10">
            TU ES SUR LA LISTE
          </p>

          <div className="relative z-10 mb-2">
            <span className="font-display font-extrabold text-[72px] leading-none" style={{ color: currentTierData.color }}>
              #{data.position}
            </span>
          </div>

          <p className="font-body text-[#6B6B8A] text-sm relative z-10">
            sur <span className="text-[#F2F2FA] font-semibold">{data.total.toLocaleString("fr-CH")}</span> inscrits
          </p>

          {/* Tier badge */}
          <div
            className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full relative z-10"
            style={{
              background: `${currentTierData.color}12`,
              border: `1px solid ${currentTierData.color}30`,
            }}
          >
            <Sparkles size={14} style={{ color: currentTierData.color }} />
            <span className="font-mono text-[11px] font-semibold tracking-wider" style={{ color: currentTierData.color }}>
              {currentTierData.label.toUpperCase()}
            </span>
          </div>
        </motion.div>

        {/* Referral Link Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-6 mb-6"
          style={{
            background: "#0A0A14",
            border: "1px solid #1E1E32",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Share2 size={16} className="text-[#CDFF00]" />
            <h2 className="font-display font-bold text-[15px] text-[#F2F2FA]">
              Invite des amis, skip la file
            </h2>
          </div>

          {/* Link */}
          <div
            className="flex items-center gap-2 rounded-xl p-3 mb-4"
            style={{ background: "#04040A", border: "1px solid #1E1E32" }}
          >
            <span className="font-mono text-[12px] text-[#8E8EA0] truncate flex-1">
              {referralLink}
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-colors"
              style={{
                background: copied ? "#CDFF0020" : "#1E1E32",
              }}
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <Check size={14} className="text-[#CDFF00]" />
                  </motion.div>
                ) : (
                  <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <Copy size={14} className="text-[#8E8EA0]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Share buttons */}
          <div className="flex gap-3">
            <button
              onClick={shareWhatsApp}
              className="flex-1 py-3 rounded-xl font-display font-semibold text-[13px] text-[#04040A] transition-all hover:-translate-y-0.5"
              style={{ background: "#25D366" }}
            >
              WhatsApp
            </button>
            <button
              onClick={shareTwitter}
              className="flex-1 py-3 rounded-xl font-display font-semibold text-[13px] text-[#F2F2FA] transition-all hover:-translate-y-0.5"
              style={{ background: "#1DA1F2" }}
            >
              Twitter / X
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 py-3 rounded-xl font-display font-semibold text-[13px] text-[#CDFF00] transition-all hover:-translate-y-0.5"
              style={{ background: "#CDFF0010", border: "1px solid #CDFF0030" }}
            >
              {copied ? "Copie !" : "Copier"}
            </button>
          </div>
        </motion.div>

        {/* Progress toward next tier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-6 mb-6"
          style={{
            background: "#0A0A14",
            border: "1px solid #1E1E32",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <ArrowUp size={16} className="text-[#00FFB2]" />
            <h2 className="font-display font-bold text-[15px] text-[#F2F2FA]">
              Progression
            </h2>
          </div>

          {/* Current stats */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-[#6B6B8A]" />
              <span className="font-mono text-[13px] text-[#F2F2FA]">
                {data.referral_count} parrainage{data.referral_count !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          {nextTier ? (
            <>
              <div className="h-2 rounded-full overflow-hidden mb-3" style={{ background: "#1E1E32" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToNext}%` }}
                  transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${currentTierData.color}, ${nextTier.color})` }}
                />
              </div>
              <p className="font-body text-[13px] text-[#6B6B8A]">
                Encore <span className="text-[#F2F2FA] font-semibold">{nextTier.minRefs - data.referral_count}</span> parrainage{nextTier.minRefs - data.referral_count !== 1 ? "s" : ""} pour{" "}
                <span style={{ color: nextTier.color }} className="font-semibold">{nextTier.label}</span>
              </p>
            </>
          ) : (
            <p className="font-body text-[13px]" style={{ color: currentTierData.color }}>
              Tu as atteint le niveau maximum !
            </p>
          )}

          {/* Tier rewards */}
          <div className="mt-5 space-y-3">
            {TIERS.slice(1).map((tier) => {
              const isUnlocked = getTierIndex(data.tier) >= getTierIndex(tier.key);
              return (
                <div
                  key={tier.key}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{
                    background: isUnlocked ? `${tier.color}08` : "#04040A",
                    border: `1px solid ${isUnlocked ? `${tier.color}25` : "#1E1E3215"}`,
                    opacity: isUnlocked ? 1 : 0.5,
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: isUnlocked ? `${tier.color}20` : "#1E1E32",
                    }}
                  >
                    {isUnlocked ? (
                      <Check size={12} style={{ color: tier.color }} />
                    ) : (
                      <span className="font-mono text-[10px] text-[#6B6B8A]">{tier.minRefs}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-display font-bold text-[13px]" style={{ color: isUnlocked ? tier.color : "#6B6B8A" }}>
                      {tier.label}
                      <span className="font-mono text-[11px] text-[#6B6B8A] ml-2 font-normal">
                        {tier.minRefs} referral{tier.minRefs !== 1 ? "s" : ""}
                      </span>
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {TIER_REWARDS[tier.key].map((reward) => (
                        <li key={reward} className="font-body text-[12px] text-[#8E8EA0]">
                          {reward}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Leaderboard */}
        {data.leaderboard.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl p-6"
            style={{
              background: "#0A0A14",
              border: "1px solid #1E1E32",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={16} className="text-[#F59E0B]" />
              <h2 className="font-display font-bold text-[15px] text-[#F2F2FA]">
                Top Referrers
              </h2>
            </div>

            <div className="space-y-2">
              {data.leaderboard.map((entry, i) => {
                const tierData = TIERS.find((t) => t.key === entry.tier) || TIERS[0];
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-xl"
                    style={{
                      background: i < 3 ? `${tierData.color}06` : "transparent",
                      border: i < 3 ? `1px solid ${tierData.color}15` : "1px solid transparent",
                    }}
                  >
                    <span
                      className="font-mono font-bold text-[14px] w-6 text-center"
                      style={{
                        color: i === 0 ? "#F59E0B" : i === 1 ? "#C0C0C0" : i === 2 ? "#CD7F32" : "#6B6B8A",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="font-mono text-[13px] text-[#8E8EA0] flex-1">
                      {entry.display_name}
                    </span>
                    <span
                      className="font-mono text-[12px] px-2 py-0.5 rounded-full"
                      style={{
                        color: tierData.color,
                        background: `${tierData.color}12`,
                      }}
                    >
                      {entry.referral_count} ref{entry.referral_count !== 1 ? "s" : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <p className="font-body text-[13px] text-[#6B6B8A]">
            Plus tu invites, plus tu montes.
          </p>
        </motion.div>
      </div>

      <div className="noise-overlay" />
    </main>
  );
}
