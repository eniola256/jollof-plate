"use client";

import { useState } from "react";

// Shares a picture of one message (text + sender name) from the owner's plate.
// Phones open the share sheet; elsewhere the picture opens so it can be saved.
export default function ShareMessageButton({
  from,
  text,
}: {
  from: string;
  text: string;
}) {
  const [busy, setBusy] = useState(false);
  const cardUrl = `/message-card?from=${encodeURIComponent(from)}&text=${encodeURIComponent(text)}`;

  async function share() {
    setBusy(true);
    try {
      const res = await fetch(cardUrl);
      const blob = await res.blob();
      const file = new File([blob], "my-jollof-plate-message.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
      } else {
        window.open(cardUrl, "_blank");
      }
    } catch (err) {
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        window.open(cardUrl, "_blank");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      disabled={busy}
      className="mt-3 text-sm font-semibold text-pine underline disabled:opacity-60"
    >
      {busy ? "Getting the picture ready…" : "Share this message as a picture"}
    </button>
  );
}
