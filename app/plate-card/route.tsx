import { ImageResponse } from "next/og";

// Portrait "story" picture of a plate, for posting on WhatsApp status etc.
// Takes only a display name and a count, so it never touches the database
// or the owner's private link.
const WIDTH = 1080;
const HEIGHT = 1920;
const FULL_AT = 20;

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const name = (params.get("name") ?? "").trim().slice(0, 30) || "My";
  const n = Math.max(0, Math.min(500, parseInt(params.get("n") ?? "0", 10) || 0));

  const t = Math.min(1, n / FULL_AT);
  const rice = Math.round(200 + t * 400); // rice diameter: 200px (1 spoonful) to 600px (full)
  const label = n === 1 ? "spoonful" : "spoonfuls";
  const host = process.env.SITE_URL ? new URL(process.env.SITE_URL).host : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "140px 80px",
          background: "#14532d",
          borderBottom: "24px solid #c99a2e",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, color: "#c99a2e", letterSpacing: 10 }}>
          CHRISTMAS 2026
        </div>

        <div
          style={{
            width: 760,
            height: 760,
            borderRadius: 380,
            background: "#ffffff",
            border: "10px solid #eadfcc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 640,
              height: 640,
              borderRadius: 320,
              background: "#fffdf8",
              border: "6px solid #f0e6d3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {n > 0 && (
              <div
                style={{
                  width: rice,
                  height: rice,
                  borderRadius: rice / 2,
                  background: "#d9480f",
                  display: "flex",
                }}
              />
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, color: "#fffaf3", textAlign: "center" }}>
            {name}&apos;s plate
          </div>
          <div style={{ display: "flex", fontSize: 64, color: "#c99a2e", marginTop: 24 }}>
            {n > 0 ? `got ${n} ${label}` : "is ready for next year"}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 38, color: "#fffaf3", opacity: 0.85 }}>
          {host ? `Jollof Plate · ${host}` : "Jollof Plate"}
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT },
  );
}
