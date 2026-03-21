import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#04040A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "20%",
            transform: "translate(-50%, -50%)",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(205, 255, 0, 0.08)",
            filter: "blur(80px)",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(205, 255, 0, 0.08)",
            border: "1px solid rgba(205, 255, 0, 0.2)",
            borderRadius: "999px",
            padding: "6px 16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#00FFB2",
            }}
          />
          <span
            style={{
              color: "#CDFF00",
              fontSize: "14px",
              fontFamily: "monospace",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            FOUNDERS BETA · 73 PLACES
          </span>
        </div>

        {/* Logo */}
        <div
          style={{
            fontSize: "48px",
            fontWeight: 800,
            color: "#F2F2FA",
            letterSpacing: "-0.02em",
            marginBottom: "24px",
          }}
        >
          ATHLIT.
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "56px",
            fontWeight: 800,
            color: "#CDFF00",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: "24px",
          }}
        >
          Ton coach fitness
          <br />
          propulsé par l&apos;IA
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: "22px",
            color: "#8E8EA0",
            maxWidth: "700px",
            lineHeight: 1.5,
            marginBottom: "48px",
          }}
        >
          Body scan IA · Correction posture · Nutrition personnalisée
          <br />
          9.90 CHF/mois · Swiss Made
        </div>

        {/* Bottom strip */}
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            right: "80px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ color: "#6B6B8A", fontSize: "16px", fontFamily: "monospace" }}>
            athlit-landing.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
