import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";


type Props = { params: Promise<{ token: string }> };

// Static shell: renders instantly, no request data touched
export default function MyPlate({ params }: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <Suspense fallback={<p>Loading your plate…</p>}>
        <PlateContent params={params} />
      </Suspense>
    </main>
  );
}
const FULL_AT = 20;

const KIND_EMOJI: Record<string, string> = {
  prayer: "🙏",
  joke: "😂",
  thanks: "❤️",
  other: "💬",
};

// Fails closed: a missing or invalid UNLOCK_AT means "locked"
function isUnlocked() {
  const at = new Date(process.env.UNLOCK_AT ?? "").getTime(); // NaN if missing
  return Date.now() >= at; // any comparison with NaN is false
}

async function PlateContent({ params }: Props) {
  const { token } = await params;

  const rows = await sql`
    select
      p.id,
      p.share_slug,
      p.owner_name,
      (select count(*)::int from spoonfuls s where s.plate_id = p.id) as total
    from plates p
    where p.owner_token = ${token}
  `;
  if (rows.length === 0) notFound();

  const { id, share_slug, owner_name, total } = rows[0];
  const pct = Math.min(100, Math.round((total / FULL_AT) * 100));

  // Only query message text if unlocked
  const unlocked = isUnlocked();
  const messages = unlocked
    ? await sql`
        select sender_name, kind, message
        from spoonfuls
        where plate_id = ${id}
        order by created_at asc
      `
    : [];

  return (
    <>
      <h1 className="text-2xl font-bold">{owner_name}&apos;s plate 🍛</h1>

      <p className="mt-4 text-lg">
        {total === 0
          ? "Your plate is empty. Share your link to start filling it."
          : `${total} ${total === 1 ? "spoonful" : "spoonfuls"} so far`}
      </p>

      <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-orange-100">
        <div className="h-full bg-orange-600" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-500">{pct}% full</p>

      {unlocked ? (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Merry Christmas! Your plate 🎄</h2>
          {messages.length === 0 ? (
            <p className="mt-3">No spoonfuls this time. Share your link next year!</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <li key={i} className="rounded-lg border p-4">
                  <p>{m.message}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {KIND_EMOJI[m.kind]} from {m.sender_name}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <>
          <p className="mt-6 text-sm">
            🔒 Messages unlock on Christmas morning. No peeking!
          </p>
          <p className="mt-6">Share this link: /p/{share_slug}</p>
          <p className="mt-2 text-sm">
            Save this page&apos;s link. It&apos;s the only way back to your plate.
          </p>
        </>
      )}
    </>
  );
}