import { ImageResponse } from "next/og";
import { loadCardFonts } from "@/lib/cardFonts";

// Picture of one message someone sent, so the owner can share it.
// Takes the text and name in the URL, so it never touches the database.
const WIDTH = 1080;
const HEIGHT = 1920;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const text = (params.get("text") ?? "").trim().slice(0, 200) || "Merry Christmas!";
  const from = (params.get("from") ?? "").trim().slice(0, 40);
  const host = process.env.SITE_URL ? new URL(process.env.SITE_URL).host : "";
  const fonts = await loadCardFonts();

  // Shorter messages get bigger text
  const size = text.length <= 60 ? 84 : text.length <= 120 ? 70 : 58;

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
            padding: "120px 70px 90px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Fredoka", fontSize: 110, lineHeight: 1.05 }}>
            <span style={{ color: "#14532d" }}>Merry&nbsp;</span>
            <span style={{ color: "#b3202a" }}>Christmas</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              background: "#ffffff",
              borderLeft: "16px solid #c99a2e",
              borderRadius: 36,
              padding: "70px 60px",
            }}
          >
            <div style={{ display: "flex", fontSize: size, lineHeight: 1.25, wordBreak: "break-word" }}>
              {text}
            </div>
            {from && (
              <div style={{ display: "flex", marginTop: 48, fontSize: 52, color: "#b3202a" }}>
                {`from ${from}`}
              </div>
            )}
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
