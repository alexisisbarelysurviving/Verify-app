import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

// Body: { delta: 1 } to like, { delta: -1 } to undo a like.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const b = await req.json().catch(() => ({}));
  const delta = b.delta === -1 ? -1 : 1;
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Bad id" }, { status: 400 });
  const rows = await sql()`
    update comments set likes = greatest(likes + ${delta}::int, 0) where id = ${id}::int returning likes`;
  if (rows.length === 0) return NextResponse.json({ error: "Comment not found." }, { status: 404 });
  return NextResponse.json(rows[0]);
}
