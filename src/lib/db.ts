import { neon } from "@neondatabase/serverless";

// Created per request so the build doesn't need a database.
export function sql() {
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}
