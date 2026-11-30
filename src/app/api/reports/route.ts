import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const oldest = sp.get("sort") === "old";
  const limit = Math.min(Math.max(Number(sp.get("limit")) || 50, 1), 100);
  const rows = await sql()`
    select r.id, r.product, r.seller, r.city, r.address, r.notes, r.created_at,
      (select count(*)::int from comments c where c.report_id = r.id) as comment_count,
      (select json_build_object('id', c.id, 'author', c.author, 'body', c.body, 'likes', c.likes)
         from comments c where c.report_id = r.id
         order by c.likes desc, c.created_at asc limit 1) as top_comment
    from reports r
    order by (case when ${oldest}::boolean then 1 else -1 end) * extract(epoch from r.created_at)
    limit ${limit}::int`;
  return NextResponse.json(rows);
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => ({}));
  const product = clean(b.product, 120);
  const address = clean(b.address, 300);
  const city = clean(b.city, 60);
  if (!product || !address || !city) {
    return NextResponse.json({ error: "Add the product, city and the full address of the place." }, { status: 400 });
  }
  const seller = clean(b.seller, 120) || null;
  const notes = clean(b.notes, 1000) || null;
  const [row] = await sql()`
    insert into reports (product, seller, city, address, notes)
    values (${product}::text, ${seller}::text, ${city}::text, ${address}::text, ${notes}::text) returning id`;
  return NextResponse.json(row, { status: 201 });
}
