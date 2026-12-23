import { ImageResponse } from "next/og";
import { plateInfo, plateStage } from "@/lib/plate";
import { loadCardFonts } from "@/lib/cardFonts";

// Portrait "story" picture of a plate, for posting on WhatsApp status etc.
// Takes only a count, so it never touches the database or the owner's private link.
const WIDTH = 1080;
const HEIGHT = 1920;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const n = Math.max(0, Math.min(500, parseInt(params.get("n") ?? "0", 10) || 0));
  const info = plateInfo(n);
  const host = process.env.SITE_URL ? new URL(process.env.SITE_URL).host : "";

  const headline = info.full ? "My plate full" : n === 0 ? "My plate is ready" : `I got ${n} spoon of rice`;

  // Load the matching plate picture as a data URI
  const res = await fetch(new URL(`/plate-png/${plateStage(n)}.png`, request.url));
  const plate = `data:image/png;base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  const fonts = await loadCardFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#fffaf3",
          fontFamily: "Nunito",
          color: "#2b1d14",
        }}
      >
        {/* Site header strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 130,
            background: "#14532d",
            borderBottom: "8px solid #c99a2e",
            color: "#fffaf3",
            fontFamily: "Fredoka",
            fontSize: 54,
          }}
        >
          Jollof Plate
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            flex: 1,
            padding: "110px 60px 90px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Fredoka", fontSize: 128, lineHeight: 1.05 }}>
            <span style={{ color: "#14532d" }}>Merry&nbsp;</span>
            <span style={{ color: "#b3202a" }}>Christmas</span>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={plate} width={900} height={600} alt="" />

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            {info.number > 1 && (
              <div
                style={{
                  display: "flex",
                  padding: "8px 32px",
                  borderRadius: 999,
                  background: "rgba(201,154,46,0.2)",
                  color: "#b3202a",
                  fontSize: 38,
                  letterSpacing: 6,
                  marginBottom: 28,
                }}
              >
                {`PLATE ${info.number}`}
              </div>
            )}
            <div
              style={{
                display: "flex",
                fontFamily: "Fredoka",
                fontSize: 96,
                textAlign: "center",
                color: "#2b1d14",
              }}
            >
              {headline}
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 40, color: "#14532d" }}>
            {host || "Jollof Plate"}
          </div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts },
  );
}
