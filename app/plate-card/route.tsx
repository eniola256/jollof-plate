import { ImageResponse } from "next/og";
import { plateInfo, plateStage } from "@/lib/plate";

// Portrait "story" picture of a plate, for posting on WhatsApp status etc.
// Takes only a display name and a count, so it never touches the database
// or the owner's private link.
const WIDTH = 1080;
const HEIGHT = 1920;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const name = (params.get("name") ?? "").trim().slice(0, 30) || "My";
  const n = Math.max(0, Math.min(500, parseInt(params.get("n") ?? "0", 10) || 0));
  const info = plateInfo(n);
  const isFull = info.full;
  const label = n === 1 ? "spoonful" : "spoonfuls";
  const host = process.env.SITE_URL ? new URL(process.env.SITE_URL).host : "";

  // Load the matching plate picture as a data URI
  const res = await fetch(new URL(`/plate-png/${plateStage(n)}.png`, request.url));
  const plate = `data:image/png;base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;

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
          padding: "140px 60px",
          background: "#14532d",
          borderBottom: "24px solid #c99a2e",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, color: "#c99a2e", letterSpacing: 10 }}>
          {isFull ? "FULL PLATE" : info.number > 1 ? `PLATE ${info.number}` : "CHRISTMAS 2026"}
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={plate} width={900} height={600} alt="" />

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
