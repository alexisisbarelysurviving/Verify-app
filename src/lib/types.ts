export type Product = {
  nafdac: string;
  name: string;
  category: string;
  source: string;
  manufacturer: string;
  address: string;
  phone: string;
  email: string;
  approved: string;
  expires: string;
  ingredients: string;
  allergens: string;
  barcode: string | null;
};

export type LookupResult =
  | { status: "registered" | "expired"; product: Product }
  | { status: "notfound" | "badformat" | "error"; code?: string };

export type Seller = { id: number; name: string; area: string; category: string; verified: boolean };
export type TopComment = { id: number; author: string; body: string; likes: number };
export type Report = {
  id: number;
  product: string;
  seller: string | null;
  city: string;
  address: string;
  notes: string | null;
  created_at: string;
  comment_count: number;
  top_comment: TopComment | null;
};
export type Comment = { id: number; author: string; body: string; likes: number; created_at: string };

export const NAFDAC_RE = /^[A-Z0-9]{2}-\d{4}$/;
export const CITIES = ["Lagos", "Abuja", "Kano", "Port Harcourt", "Onitsha", "Ibadan", "Aba"];
