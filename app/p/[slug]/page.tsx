import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sql } from "@/lib/db";
import { addSpoonful } from "@/app/actions";
import { isUnlocked } from "@/lib/unlock";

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

    if (isUnlocked()) {
    return (
      <>
        <h1 className="mt-4 font-display text-3xl font-bold text-pine">
          {owner_name}&apos;s plate is closed 🎄
        </h1>
        <p className="mt-3 text-ink/80">
          Christmas has come and the messages are open. Want a plate of your own?
        </p>
        <Link href="/" className="btn mt-6 block text-center">
          Get my plate
        </Link>
      </>
    );
  }

  return (
    <>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-cranberry">
        Christmas 2026
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight">
        <span className="text-pine">Add a spoonful to</span>{" "}
        <span className="text-cranberry">{owner_name}&apos;s plate</span> 🍛
      </h1>
      <p className="mt-3 text-ink/80">
        Send a prayer, a joke or a thank-you. {owner_name} will read it on
        Christmas morning.
      </p>

      <form action={addSpoonful.bind(null, slug)} className="mt-8 flex flex-col gap-3">
        <label htmlFor="sender" className="text-sm font-medium text-pine">
          Your name
        </label>
        <input
          id="sender"
          name="sender"
          placeholder="So they know who it's from"
          maxLength={40}
          required
          className="field"
        />

        <label htmlFor="kind" className="mt-2 text-sm font-medium text-pine">
          What kind of spoonful?
        </label>
        <select id="kind" name="kind" className="field" defaultValue="prayer">
          <option value="prayer">🙏 Prayer</option>
          <option value="joke">😂 Joke</option>
          <option value="thanks">❤️ Thank-you</option>
          <option value="other">💬 Something else</option>
        </select>

        <label htmlFor="message" className="mt-2 text-sm font-medium text-pine">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Max 200 characters"
          maxLength={200}
          rows={4}
          required
          className="field"
        />

        {error && (
          <p className="text-sm text-cranberry">Please fill in every field.</p>
        )}
        <button className="btn mt-2">Add my spoonful</button>
      </form>
    </>
  );
}
