import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { NAFDAC_RE, type Product } from "@/lib/types";

export const dynamic = "force-dynamic";

const COLS = `nafdac, name, category, source, manufacturer, address, phone, email,
  approved::text as approved, expires::text as expires, ingredients, allergens, barcode`;

// Accepts a NAFDAC number (A1-8506) or a barcode (8 to 14 digits).
export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") ?? "").trim().toUpperCase();
  if (!code || code.length > 32) return NextResponse.json({ status: "badformat", code });

  const byNafdac = NAFDAC_RE.test(code);
  if (!byNafdac && !/^\d{8,14}$/.test(code)) return NextResponse.json({ status: "badformat", code });

  const rows: Record<string, unknown>[] = await sql().query(
    `select ${COLS} from products where ${byNafdac ? "nafdac" : "barcode"} = $1`,
    [code],
  );
  if (rows.length === 0) return NextResponse.json({ status: "notfound", code });

  const product = rows[0] as unknown as Product;
  const expired = new Date(product.expires) < new Date();
  return NextResponse.json({ status: expired ? "expired" : "registered", product });
}
