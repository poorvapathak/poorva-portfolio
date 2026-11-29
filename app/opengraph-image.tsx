import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the link is shared on LinkedIn, WhatsApp, Slack and so on. */
export default function OpengraphImage() {
  const bars = [120, 180, 250, 340];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f9f8d4",
          color: "#111111",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, letterSpacing: 4, color: "#554b3e", textTransform: "uppercase", fontFamily: "monospace" }}>
              {profile.role}
            </div>
            <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24, lineHeight: 1 }}>{`${profile.name}.`}</div>
            <div style={{ fontSize: 36, marginTop: 32, maxWidth: 640, color: "#333", lineHeight: 1.3 }}>{profile.headline}</div>
          </div>
          <div style={{ fontSize: 24, color: "#554b3e" }}>SQL · Python · Excel · Power BI · Product analytics</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 22, paddingBottom: 40 }}>
          {bars.map((h, i) => (
            <div
              key={h}
              style={{
                width: 64,
                height: h,
                borderRadius: 10,
                background: i === bars.length - 1 ? "#cb6620" : "#003e80",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
