import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = "Himal Yatra — High-Altitude Nepal Expeditions";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#0F1E2E",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(46, 125, 128, 0.4) 0%, transparent 60%)",
          color: "#F4EEE1",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Top bar with coordinates and badge */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: "18px",
            letterSpacing: "0.15em",
            color: "#F2A33A",
            textTransform: "uppercase",
          }}
        >
          <span>ELEVATION: 8,849 M</span>
          <span>LICENSED BY NTB & TAAN</span>
        </div>

        {/* Center brand block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <span
            style={{
              fontSize: "88px",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#F4EEE1",
            }}
          >
            {siteConfig.name}
          </span>
          <span
            style={{
              fontSize: "36px",
              fontStyle: "italic",
              color: "#F2A33A",
              letterSpacing: "0.02em",
            }}
          >
            "{siteConfig.tagline}"
          </span>
          <p
            style={{
              fontSize: "22px",
              color: "rgba(244, 238, 225, 0.75)",
              maxWidth: "800px",
              lineHeight: 1.5,
              fontFamily: "sans-serif",
            }}
          >
            Handcrafted expeditions, certified Sherpa leaders, and low-impact high-altitude journeys across the Nepal Himalayas.
          </p>
        </div>

        {/* Bottom telemetry and domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: "18px",
            color: "rgba(244, 238, 225, 0.6)",
          }}
        >
          <span>27°59′17″N 86°55′31″E</span>
          <span style={{ color: "#F2A33A", fontWeight: "bold" }}>himalyatra.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
