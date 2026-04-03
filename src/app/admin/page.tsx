"use client";

import { useState } from "react";

interface WaitlistEntry {
  id: string;
  email: string;
  referral_code: string;
  referred_by: string | null;
  queue_position: number;
  referral_count: number;
  tier: string;
  language: string;
  source: string | null;
  created_at: string;
}

interface WaitlistStats {
  total_signups: number;
  today_signups: number;
  referral_signups: number;
  viral_coefficient: number;
  tier_breakdown: Record<string, number>;
}

const TIER_COLORS: Record<string, string> = {
  waiting: "#6B6B8A",
  early_access: "#CDFF00",
  founders: "#00FFB2",
  vip: "#A855F7",
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [stats, setStats] = useState<WaitlistStats | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        setError("Mot de passe incorrect.");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setEntries(data.entries);
      setStats(data.stats);
      setAuthenticated(true);
    } catch {
      setError("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }

  if (!authenticated) {
    return (
      <main
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#04040A" }}
      >
        <div
          style={{
            background: "#0A0A14",
            border: "1px solid #1E1E32",
            borderRadius: 16,
            padding: "40px 48px",
            width: "100%",
            maxWidth: 400,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              color: "#CDFF00",
              fontSize: 11,
              letterSpacing: "0.15em",
              marginBottom: 24,
            }}
          >
            ATHLIT / ADMIN
          </p>
          <h1
            style={{
              color: "#F2F2FA",
              fontSize: 24,
              fontWeight: 800,
              marginBottom: 8,
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            Accès restreint
          </h1>
          <p
            style={{
              color: "#6B6B8A",
              fontSize: 14,
              marginBottom: 28,
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            Entre le mot de passe admin pour continuer.
          </p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoFocus
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 10,
                background: "#04040A",
                border: "1px solid #1E1E32",
                color: "#F2F2FA",
                fontSize: 14,
                fontFamily: "var(--font-dm-sans)",
                outline: "none",
                marginBottom: 12,
                boxSizing: "border-box",
              }}
            />
            {error && (
              <p
                style={{
                  color: "#FF4D4D",
                  fontSize: 13,
                  marginBottom: 12,
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading || !password}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: 10,
                background: "#CDFF00",
                color: "#04040A",
                fontWeight: 700,
                fontSize: 14,
                fontFamily: "var(--font-space-grotesk)",
                border: "none",
                cursor: loading || !password ? "not-allowed" : "pointer",
                opacity: loading || !password ? 0.6 : 1,
                transition: "opacity 0.2s",
              }}
            >
              {loading ? "Vérification…" : "Connexion"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#04040A",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-ibm-plex-mono)",
              color: "#CDFF00",
              fontSize: 11,
              letterSpacing: "0.15em",
            }}
          >
            ATHLIT / ADMIN
          </p>
        </div>

        <h1
          style={{
            color: "#F2F2FA",
            fontSize: 28,
            fontWeight: 800,
            fontFamily: "var(--font-space-grotesk)",
            marginBottom: 24,
          }}
        >
          Waitlist Dashboard
        </h1>

        {/* Stats cards */}
        {stats && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <StatCard label="Total inscrits" value={stats.total_signups} color="#CDFF00" />
            <StatCard label="Aujourd'hui" value={stats.today_signups} color="#00FFB2" />
            <StatCard label="Via referral" value={stats.referral_signups} color="#3B82F6" />
            <StatCard label="Coeff. viral" value={stats.viral_coefficient} color="#A855F7" />
            {stats.tier_breakdown &&
              Object.entries(stats.tier_breakdown).map(([tier, count]) => (
                <StatCard
                  key={tier}
                  label={tier.replace("_", " ")}
                  value={count}
                  color={TIER_COLORS[tier] || "#6B6B8A"}
                />
              ))}
          </div>
        )}

        {/* Table */}
        <div
          style={{
            borderRadius: 12,
            border: "1px solid #1E1E32",
            overflow: "hidden",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              <thead>
                <tr style={{ background: "#0A0A14" }}>
                  {["#", "Email", "Referral Code", "Referrals", "Tier", "Source", "Date"].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: "left",
                          padding: "14px 16px",
                          color: "#6B6B8A",
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          borderBottom: "1px solid #1E1E32",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {entries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      style={{
                        textAlign: "center",
                        padding: "40px 20px",
                        color: "#6B6B8A",
                        fontSize: 14,
                      }}
                    >
                      Aucune entrée pour le moment.
                    </td>
                  </tr>
                ) : (
                  entries.map((entry, i) => (
                    <tr
                      key={entry.id}
                      style={{
                        background: i % 2 === 0 ? "#04040A" : "#070710",
                        borderBottom:
                          i < entries.length - 1
                            ? "1px solid #1E1E32"
                            : "none",
                      }}
                    >
                      <td
                        style={{
                          padding: "12px 16px",
                          color: "#8E8EA0",
                          fontSize: 13,
                          fontFamily: "var(--font-ibm-plex-mono)",
                        }}
                      >
                        {entry.queue_position}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color: "#F2F2FA",
                          fontSize: 13,
                        }}
                      >
                        {entry.email}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color: "#8E8EA0",
                          fontSize: 12,
                          fontFamily: "var(--font-ibm-plex-mono)",
                        }}
                      >
                        {entry.referral_code}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color:
                            entry.referral_count > 0 ? "#CDFF00" : "#6B6B8A",
                          fontSize: 13,
                          fontWeight: entry.referral_count > 0 ? 700 : 400,
                          fontFamily: "var(--font-ibm-plex-mono)",
                        }}
                      >
                        {entry.referral_count}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "2px 10px",
                            borderRadius: 20,
                            fontSize: 11,
                            fontWeight: 600,
                            fontFamily: "var(--font-ibm-plex-mono)",
                            color: TIER_COLORS[entry.tier] || "#6B6B8A",
                            background: `${TIER_COLORS[entry.tier] || "#6B6B8A"}15`,
                            border: `1px solid ${TIER_COLORS[entry.tier] || "#6B6B8A"}30`,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                          }}
                        >
                          {entry.tier.replace("_", " ")}
                        </span>
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color: "#6B6B8A",
                          fontSize: 12,
                        }}
                      >
                        {entry.source || "—"}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color: "#8E8EA0",
                          fontSize: 12,
                          fontFamily: "var(--font-ibm-plex-mono)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {new Date(entry.created_at).toLocaleString("fr-CH", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      style={{
        background: "#0A0A14",
        border: "1px solid #1E1E32",
        borderRadius: 12,
        padding: "20px 24px",
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: "#6B6B8A",
          fontFamily: "var(--font-ibm-plex-mono)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 28,
          fontWeight: 800,
          fontFamily: "var(--font-space-grotesk)",
          color,
        }}
      >
        {value}
      </p>
    </div>
  );
}
