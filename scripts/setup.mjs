// Creates the tables and loads demo data. Run once: npm run db:setup
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";

const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
if (!url) {
  console.error("Set DATABASE_URL in .env.local first.");
  process.exit(1);
}
const sql = neon(url);

async function runFile(path) {
  const text = readFileSync(path, "utf8")
    .split("\n")
    .filter((l) => !l.trim().startsWith("--"))
    .join("\n");
  for (const stmt of text.split(/;\s*\n/).map((s) => s.trim()).filter(Boolean)) {
    await sql.query(stmt);
  }
}

await runFile("db/schema.sql");
await runFile("db/seed.sql");

const [{ n }] = await sql`select count(*)::int as n from reports`;
if (n === 0) {
  const reports = [
    ["Phone charger", "Stall C14", "Lagos", "Computer Village, Ikeja, Lagos", "Stopped charging after two days and got hot.", "2026-11-20", [["Chidi", "Same thing happened to me there last month.", 3]]],
    ["Cough syrup", "Roadside vendor", "Onitsha", "Near Main Market, Onitsha, Anambra", "Packaging spelling errors, no NAFDAC number.", "2026-11-12", []],
    ["Hair cream", "Market stall", "Aba", "Ariaria Market, Aba, Abia", "Smelled different from the usual one.", "2026-10-30", [["Amaka", "Thanks for the warning.", 1]]],
    ["Phone charger", "Kiosk near park", "Lagos", "Tafawa Balewa Square area, Lagos Island", "Plug bent on first use.", "2026-10-02", []],
  ];
  for (const [product, seller, city, address, notes, date, comments] of reports) {
    const [r] = await sql`insert into reports (product, seller, city, address, notes, created_at) values (${product}, ${seller}, ${city}, ${address}, ${notes}, ${date}) returning id`;
    for (const [author, body, likes] of comments) {
      await sql`insert into comments (report_id, author, body, likes) values (${r.id}, ${author}, ${body}, ${likes})`;
    }
  }
}
console.log("Database ready.");
