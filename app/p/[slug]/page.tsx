import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { addSpoonful } from "@/app/actions";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default function FriendPage(props: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <Suspense fallback={<p>Loading…</p>}>
        <FriendContent {...props} />
      </Suspense>
    </main>
  );
}

async function FriendContent({ params, searchParams }: Props) {
  const { slug } = await params;
  const { error } = await searchParams;

  const rows = await sql`select owner_name from plates where share_slug = ${slug}`;
  if (rows.length === 0) notFound();
  const { owner_name } = rows[0];

  return (
    <>
      <h1 className="text-2xl font-bold">Add a spoonful to {owner_name}&apos;s plate 🍛</h1>
      <p className="mt-2 text-sm">
        Send a prayer, a joke or a thank-you. {owner_name} can read it on Christmas morning.
      </p>

      <form action={addSpoonful.bind(null, slug)} className="mt-6 flex flex-col gap-3">
        <input name="sender" placeholder="Your name" maxLength={40} required
          className="rounded border p-3" />
        <select name="kind" className="rounded border p-3" defaultValue="prayer">
          <option value="prayer">🙏 Prayer</option>
          <option value="joke">😂 Joke</option>
          <option value="thanks">❤️ Thank-you</option>
          <option value="other">💬 Something else</option>
        </select>
        <textarea name="message" placeholder="Your message (max 200 characters)"
          maxLength={200} rows={4} required className="rounded border p-3" />
        {error && <p className="text-sm text-red-600">Please fill in every field.</p>}
        <button className="rounded bg-orange-600 p-3 font-semibold text-white">
          Add my spoonful
        </button>
      </form>
    </>
  );
}