"use client";

import { useState } from "react";

// Copies the URL of the page it's on (works on https and on localhost)
export default function CopyLinkButton({
  label = "🔑 Copy this page's link",
}: {
  label?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div>
      <button type="button" onClick={copy} className="btn btn-pine">
        {status === "copied" ? "Copied ✓" : label}
      </button>
      {/* Screen readers hear the result; sighted users see "Copied ✓" on the button */}
      <p
        aria-live="polite"
        className={status === "failed" ? "mt-2 text-sm text-ink/70" : "sr-only"}
      >
        {status === "copied" && "Link copied."}
        {status === "failed" &&
          "Couldn't copy automatically. Copy the link from your browser's address bar."}
      </p>
    </div>
  );
}
