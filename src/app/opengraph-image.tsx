import { ImageResponse } from "next/og";

export const alt = "Abdelrahman Sameh — Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(140deg, #0B5332 0%, #063B22 52%, #042415 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Abdelrahman®
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(78, 230, 28, 0.16)",
              border: "1px solid rgba(78, 230, 28, 0.4)",
              color: "#62EB2D",
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            FULL-STACK WEB DEVELOPER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            ABDELRAHMAN
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 500,
              color: "#C6DAD0",
              letterSpacing: "-0.02em",
            }}
          >
            Sameh · Next.js, Supabase, Cloudflare R2, Paddle & Cloud
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 24,
            fontSize: 20,
            color: "#9FC0AE",
          }}
        >
          <div>abdelrahmansameh.dev</div>
          <div style={{ color: "#4EE61C" }}>© 2026 Portfolio</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
