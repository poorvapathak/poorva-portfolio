import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: her initials in navy on the beige paper colour. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f9f8d4",
          color: "#003e80",
          fontSize: 34,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
          borderRadius: 14,
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
