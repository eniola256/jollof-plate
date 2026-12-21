import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import Plate from "@/components/JollofPlate";
import CopyLinkButton from "@/components/CopyLinkButton";
import { isUnlocked } from "@/lib/unlock";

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

const KIND_EMOJI: Record<string, string> = {
  prayer: "🙏",
  joke: "😂",
  thanks: "❤️",
  other: "💬",
};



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

    // Full share link + WhatsApp message (no button if SITE_URL isn't set)
  const siteUrl = process.env.SITE_URL;
  const shareUrl = siteUrl ? `${siteUrl}/p/${share_slug}` : null;
  const whatsappHref = shareUrl
    ? `https://wa.me/?text=${encodeURIComponent(
        `Add a spoonful to my jollof plate this Christmas 🍛🎄 Send me a prayer, a joke or a thank-you. I'll open them all on Christmas morning: ${shareUrl}`
      )}`
    : null;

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
      <h1 className="text-center font-display text-4xl font-bold tracking-tight">
        <span className="text-pine">{owner_name}&apos;s</span>{" "}
        <span className="text-cranberry">plate</span>
      </h1>

      <div className="mt-6 text-center">
        <Plate total={total} />
        <p className="mt-3 font-display text-xl">
          {total === 0
            ? "Your plate is empty. Share your link to start filling it."
            : `${total} ${total === 1 ? "spoonful" : "spoonfuls"} so far`}
        </p>
      </div>

      {unlocked ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-cranberry">
            Merry Christmas! Your plate 🎄
          </h2>
          {messages.length === 0 ? (
            <p className="mt-3">No spoonfuls this time. Share your link next year!</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <li key={i} className="rounded-2xl border-l-4 border-gold bg-white p-4 shadow-sm">
                  <p>{m.message}</p>
                  <p className="mt-2 text-sm text-ink/60">
                    {KIND_EMOJI[m.kind]} from {m.sender_name}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <>
          <p className="mt-6 text-center text-sm">
            🔒 Messages unlock on Christmas morning. No peeking!
          </p>
          {whatsappHref && shareUrl ? (
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn block text-center"
              >
                Share my plate on WhatsApp
              </a>
              <p className="mt-3 break-all text-center text-xs text-ink/60">
                {shareUrl}
              </p>
            </div>
          ) : (
            <p className="mt-6 text-center">Share this link: /p/{share_slug}</p>
          )}

          <section className="mt-8 rounded-2xl border-2 border-gold bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-bold text-cranberry">
              🔑 Save this page&apos;s link!
            </h2>
            <p className="mt-2 text-ink/80">
              This private link is the <strong>only way back</strong> to your plate
              on Christmas morning. Copy it now and keep it somewhere safe, like a
              WhatsApp message to yourself.
            </p>
            <p className="mt-2 text-sm text-ink/70">
              Don&apos;t send it to friends. Anyone who has it can read your
              messages.
            </p>
            <div className="mt-4">
              <CopyLinkButton />
            </div>
          </section>
        </>
      )}
    </>
  );
}
