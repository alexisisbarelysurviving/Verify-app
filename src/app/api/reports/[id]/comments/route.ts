import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Bad id" }, { status: 400 });
  const rows = await sql()`
    select id, author, body, likes, created_at from comments
    where report_id = ${id}::int order by created_at asc`;
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Bad id" }, { status: 400 });
  const b = await req.json().catch(() => ({}));
  const body = typeof b.body === "string" ? b.body.trim().slice(0, 1000) : "";
  const author = (typeof b.author === "string" ? b.author.trim().slice(0, 40) : "") || "Anonymous";
  if (!body) return NextResponse.json({ error: "Write a reply first." }, { status: 400 });
  const rows = await sql()`
    insert into comments (report_id, author, body)
    select ${id}::int, ${author}::text, ${body}::text
    where exists (select 1 from reports where id = ${id}::int)
    returning id, author, body, likes, created_at`;
  if (rows.length === 0) return NextResponse.json({ error: "Report not found." }, { status: 404 });
  return NextResponse.json(rows[0], { status: 201 });
}
