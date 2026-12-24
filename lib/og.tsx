import { ImageResponse } from "next/og";

export const OG_ALT =
  "Green AI — an AI workspace for research, writing, coding, image creation and learning";
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Placeholder mark from components/layout/BrandLogo.tsx. Swap this SVG (and
// app/icon.svg, app/apple-icon.tsx) when the official logo is supplied.
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="#22e07a"/><path d="M9 22c0-7 5.5-12.5 13-12.5h1.5V11c0 7-5.5 12.5-13 12.5H9V22Z" fill="#03160c"/><path d="M10.5 21.5 19.5 12.5" stroke="#22e07a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString("base64")}`;

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050807",
          padding: 72,
          color: "#f0f5f2",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            left: 340,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "#22e07a",
            opacity: 0.1,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori needs an img with a data URI */}
          <img src={MARK_SRC} width={88} height={88} alt="" />
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700 }}>
            <span>Green</span>
            <span style={{ color: "#22e07a" }}>&nbsp;AI</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            Your AI workspace for research, writing and code.
          </div>
          <div style={{ fontSize: 32, color: "#8c9892", lineHeight: 1.35 }}>
            Research · Write · Code · Create images · Learn in one place
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#8c9892",
            borderTop: "1px solid rgba(229,231,235,0.12)",
            paddingTop: 28,
          }}
        >
          <span>www.greenai.cv</span>
          <span style={{ color: "#22e07a" }}>
            Gemini · OpenAI · Bring your own models
          </span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
