import { sql } from "@/lib/db";

export async function GET() {
  const rows = await sql`select count(*)::int as plates from plates`;
  return Response.json(rows[0]);
}