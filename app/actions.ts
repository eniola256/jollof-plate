"use server";

import { redirect } from "next/navigation";
import { customAlphabet } from "nanoid";
import { randomBytes } from "crypto";
import { sql } from "@/lib/db";
import { isUnlocked } from "@/lib/unlock";
// Short, URL-safe slug: lowercase letters and digits only

const makeSlug = customAlphabet("abcdefghijkmnpqrstuvwxyz23456789", 8);

export async function createPlate(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 1 || name.length > 40) redirect("/?error=name");

  const slug = makeSlug();
  const token = randomBytes(24).toString("hex"); // the owner's secret

  await sql`
    insert into plates (share_slug, owner_token, owner_name)
    values (${slug}, ${token}, ${name})
  `;

  redirect(`/my/${token}`);
}

const KINDS = ["prayer", "joke", "thanks", "other"];

export async function addSpoonful(slug: string, formData: FormData) {
  if (isUnlocked()) redirect(`/p/${slug}`); // plate is closed

  const sender = String(formData.get("sender") ?? "").trim();
  const kind = String(formData.get("kind") ?? "");
  const message = String(formData.get("message") ?? "").trim();

  if (
    sender.length < 1 || sender.length > 40 ||
    message.length < 1 || message.length > 200 ||
    !KINDS.includes(kind)
  ) {
    redirect(`/p/${slug}?error=1`);
  }

  // Look up the plate and insert in one query
  const rows = await sql`
    insert into spoonfuls (plate_id, sender_name, kind, message)
    select id, ${sender}, ${kind}, ${message}
    from plates where share_slug = ${slug}
    returning id
  `;
  if (rows.length === 0) redirect("/");

  redirect(`/p/${slug}/thanks?from=${encodeURIComponent(sender)}`);
}