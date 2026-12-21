"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-md p-6 text-center">
      <h1 className="mt-10 font-display text-3xl font-semibold text-pine">
        The pot is taking a moment 🍲
      </h1>
      <p className="mt-3 text-ink/80">
        We couldn&apos;t load this page. Your plate and messages are safe. Check
        your connection and try again.
      </p>
      <button onClick={() => retry()} className="btn mt-6">
        Try again
      </button>
    </main>
  );
}