"use client";

import { useState } from "react";

// Shares a picture of the plate (name + spoonful count only, never the private link).
// On phones this opens the share sheet (WhatsApp status, Instagram...). Elsewhere it
// falls back to opening the picture so it can be saved.
export default function SharePlateButton({
  name,
  total,
  siteUrl,
}: {
  name: string;
  total: number;
  siteUrl?: string;
}) {
  const [busy, setBusy] = useState(false);
  const cardUrl = `/plate-card?name=${encodeURIComponent(name)}&n=${total}`;
  const text = `My plate got ${total} ${total === 1 ? "spoonful" : "spoonfuls"} this Christmas 🍛🎄${
    siteUrl ? `\n${siteUrl}` : ""
  }`;

  async function share() {
    setBusy(true);
    try {
      const res = await fetch(cardUrl);
      const blob = await res.blob();
      const file = new File([blob], "my-jollof-plate.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
      } else {
        window.open(cardUrl, "_blank");
      }
    } catch (err) {
      // Closing the share sheet is not an error
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        window.open(cardUrl, "_blank");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={share} disabled={busy} className="btn">
        {busy ? "Getting your plate ready…" : "Post my plate 🍛"}
      </button>
      <a
        href={cardUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm text-pine underline"
      >
        Or open the picture to save it
      </a>
    </div>
  );
}
