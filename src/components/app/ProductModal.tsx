"use client";
import { useEffect } from "react";
import { fmtDate } from "@/lib/api";
import type { Product } from "@/lib/types";

function Row({ k, v }: { k: string; v: string }) {
  return <div className="kv"><span>{k}</span><b>{v}</b></div>;
}

export default function ProductModal({ product, expired, onClose }: { product: Product; expired: boolean; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", h);
    return () => removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="dm" role="dialog" aria-modal="true" aria-label="Product details" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dc">
        <button className="chip" style={{ float: "right", borderStyle: "solid" }} onClick={onClose}>Close</button>
        <span className={`badge ${expired ? "u" : "v"}`}>{expired ? "Registered, expired" : "Registered"}</span>
        <h3>{product.name}</h3>
        {expired && (
          <div className="res bad" style={{ margin: "12px 0" }}>
            <h3 style={{ fontSize: 18 }}>Expired registration</h3>
            This product&rsquo;s NAFDAC registration has expired. Don&rsquo;t buy it.
          </div>
        )}
        <h4>Product</h4>
        <Row k="Category" v={product.category} />
        <Row k="Source" v={product.source} />
        <Row k="Barcode number" v={product.barcode ?? "Not listed"} />
        <h4>Manufacturer</h4>
        <Row k="Name" v={product.manufacturer} />
        <Row k="Address" v={product.address} />
        <Row k="Phone" v={product.phone} />
        <Row k="Email" v={product.email} />
        <h4>Registration</h4>
        <Row k="NAFDAC number" v={product.nafdac} />
        <Row k="Date approved" v={fmtDate(product.approved)} />
        <Row k="Expiry date" v={fmtDate(product.expires)} />
        <h4>Ingredients and allergens</h4>
        <Row k="Ingredients" v={product.ingredients} />
        <Row k="Allergens" v={product.allergens} />
      </div>
    </div>
  );
}
