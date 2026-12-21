import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { createPlate } from "@/app/actions";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string }>;
};

export default function ThanksPage(props: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <Suspense fallback={<p>Loading…</p>}>
        <ThanksContent {...props} />
      </Suspense>
    </main>
  );
}

async function ThanksContent({ params, searchParams }: Props) {
  const { slug } = await params;
  const { from } = await searchParams;

  const rows = await sql`select owner_name from plates where share_slug = ${slug}`;
  if (rows.length === 0) notFound();

  return (
    <>
      <h1 className="mt-4 font-display text-3xl font-semibold text-pine">
        Spoonful added 🎉
      </h1>
      <p className="mt-3 text-ink/80">
        {rows[0].owner_name} will read it on Christmas morning.
      </p>

      <section className="mt-8 rounded-2xl border-l-4 border-gold bg-white p-5 shadow-sm">
        <h2 className="font-display text-xl font-semibold text-cranberry">
          Now get your own plate
        </h2>
        <p className="mt-1 text-sm text-ink/70">
          Your friends can fill yours too.
        </p>

        <form action={createPlate} className="mt-4 flex flex-col gap-3">
          <label htmlFor="name" className="text-sm font-medium text-pine">
            Your name
          </label>
          <input
            id="name"
            name="name"
            defaultValue={from ?? ""}
            maxLength={40}
            required
            className="field"
          />
          <button className="btn">Get my plate</button>
        </form>
      </section>
    </>
  );
}
