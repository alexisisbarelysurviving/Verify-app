import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const like = `%${(sp.get("q") ?? "").trim().slice(0, 60)}%`;
  const verifiedOnly = sp.get("verified") === "1";
  const rows = await sql()`
    select id, name, area, category, verified from sellers
    where (${!verifiedOnly}::boolean or verified)
      and (name ilike ${like}::text or area ilike ${like}::text or category ilike ${like}::text)
    order by verified desc, name`;
  return NextResponse.json(rows);
}
