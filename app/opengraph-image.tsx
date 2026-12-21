import { ImageResponse } from "next/og";

export const alt = "Jollof Plate: fill a plate with Christmas love";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "#14532d",
          borderBottom: "14px solid #c99a2e",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 600 }}>
          <div style={{ fontSize: 30, color: "#c99a2e", letterSpacing: 6 }}>
            CHRISTMAS 2026
          </div>
          <div style={{ fontSize: 96, color: "#fffaf3", fontWeight: 700, marginTop: 16 }}>
            Jollof Plate
          </div>
          <div style={{ fontSize: 38, color: "#fffaf3", marginTop: 20, opacity: 0.9 }}>
            Fill a plate with Christmas love
          </div>
        </div>

        <div
          style={{
            width: 380,
            height: 380,
            borderRadius: 190,
            background: "#ffffff",
            border: "6px solid #eadfcc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 290,
              height: 290,
              borderRadius: 145,
              background: "#d9480f",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}