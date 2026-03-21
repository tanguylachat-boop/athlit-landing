"use client";

import { useState } from "react";

interface WaitlistEntry {
  id: string;
  email: string;
  created_at: string;
  source?: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);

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

      const { entries: data } = await res.json();
      setEntries(data);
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
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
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
            marginBottom: 6,
          }}
        >
          Waitlist
        </h1>
        <p
          style={{
            color: "#CDFF00",
            fontFamily: "var(--font-space-grotesk)",
            fontWeight: 700,
            fontSize: 16,
            marginBottom: 28,
          }}
        >
          {entries.length} inscrit{entries.length !== 1 ? "s" : ""}
        </p>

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
                  <th
                    style={{
                      textAlign: "left",
                      padding: "14px 20px",
                      color: "#6B6B8A",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      borderBottom: "1px solid #1E1E32",
                    }}
                  >
                    Email
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "14px 20px",
                      color: "#6B6B8A",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      borderBottom: "1px solid #1E1E32",
                    }}
                  >
                    Date d&apos;inscription
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "14px 20px",
                      color: "#6B6B8A",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      borderBottom: "1px solid #1E1E32",
                    }}
                  >
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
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
                          padding: "14px 20px",
                          color: "#F2F2FA",
                          fontSize: 14,
                        }}
                      >
                        {entry.email}
                      </td>
                      <td
                        style={{
                          padding: "14px 20px",
                          color: "#8E8EA0",
                          fontSize: 14,
                          fontFamily: "var(--font-ibm-plex-mono)",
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
                      <td
                        style={{
                          padding: "14px 20px",
                          color: "#6B6B8A",
                          fontSize: 13,
                        }}
                      >
                        {entry.source || (
                          <span style={{ color: "#3A3A54" }}>—</span>
                        )}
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
