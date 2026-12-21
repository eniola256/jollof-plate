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
      <h1 className="text-2xl font-bold">Spoonful added 🎉</h1>
      <p className="mt-2">
        {rows[0].owner_name} will read it on Christmas morning.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Now get your own plate</h2>
      <p className="mt-1 text-sm">Your friends can fill yours too.</p>

      <form action={createPlate} className="mt-4 flex flex-col gap-3">
        <input name="name" defaultValue={from ?? ""} maxLength={40} required
          className="rounded border p-3" />
        <button className="rounded bg-orange-600 p-3 font-semibold text-white">
          Get my plate
        </button>
      </form>
    </>
  );
}