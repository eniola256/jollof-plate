import { Suspense } from "react";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import Plate from "@/components/PlateImage";
import { plateInfo } from "@/lib/plate";
import CopyLinkButton from "@/components/CopyLinkButton";
import RevealItem from "@/components/RevealItem";
import SharePlateButton from "@/components/SharePlateButton";
import ShareMessageButton from "@/components/ShareMessageButton";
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
        `As you no invite me com chop rice, fill my plate with your words. When christmas come i go read am\n\n${shareUrl}`
      )}`
    : null;

  // Only query message text if unlocked
  const unlocked = isUnlocked();
  const word = total === 1 ? "spoonful" : "spoonfuls";
  const info = plateInfo(total);
  const isFull = info.full;
  const countText = isFull
    ? `Plate ${info.number} is full! ${total} ${word} in all 🎉`
    : unlocked
      ? total === 0
        ? "Your plate is empty"
        : `Your plate got ${total} ${word}! 🎉`
      : total === 0
        ? "Your plate is empty. Share your link to start filling it."
        : `${total} ${word} so far`;
  const messages = unlocked
    ? await sql`
        select sender_name, message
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
        {(isFull || info.number > 1) && (
          <p className="mb-2 inline-block rounded-full bg-gold/20 px-4 py-1 text-sm font-bold uppercase tracking-widest text-cranberry">
            {isFull ? "Full plate!" : `Plate ${info.number}`}
          </p>
        )}
        <Plate total={total} />
        <p className="mt-3 font-display text-xl">
          {countText}
        </p>
        {info.completed > 0 && (
          <p className="mt-1 text-sm text-ink/70">
            {info.completed === 1
              ? "1 plate already full, this is your next one"
              : `${info.completed} plates already full, this is your next one`}
          </p>
        )}
      </div>

      {unlocked ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-cranberry">
            Merry Christmas! Your plate 🎄
          </h2>
          {total > 0 && (
            <div className="mt-4">
              <SharePlateButton total={total} siteUrl={siteUrl} />
            </div>
          )}
          {messages.length === 0 ? (
            <p className="mt-3">No spoonfuls this time. Share your link next year!</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <RevealItem
                  key={i}
                  className="rounded-2xl border-l-4 border-gold bg-white p-4 shadow-sm"
                >
                  <p>{m.message}</p>
                  <p className="mt-2 text-sm text-ink/60">
                    from {m.sender_name}
                  </p>
                  <ShareMessageButton from={m.sender_name} text={m.message} />
                </RevealItem>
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
            <CopyLinkButton />
            <p className="mt-3 text-ink/80">
              This link is the <strong>only way</strong> to open your plate. Save
              it and keep it private.
            </p>
          </section>
        </>
      )}
    </>
  );
}
