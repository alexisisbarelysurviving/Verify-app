"use client";
import { useEffect, useState } from "react";
import { mapsUrl } from "@/lib/api";
import type { Seller } from "@/lib/types";

export default function SellersTab() {
  const [q, setQ] = useState("");
  const [verified, setVerified] = useState(false);
  const [list, setList] = useState<Seller[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const ctl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/sellers?q=${encodeURIComponent(q)}${verified ? "&verified=1" : ""}`, { signal: ctl.signal });
        if (!r.ok) throw new Error();
        setList(await r.json());
        setFailed(false);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setFailed(true);
      }
    }, 200);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [q, verified]);

  return (
    <div>
      <h1 className="ph1">Check the seller</h1>
      <p className="lead2">Buy from verified sellers when you can.</p>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search shop or area" aria-label="Search sellers" />
      <label style={{ display: "flex", gap: 8, alignItems: "center", margin: "10px 0" }}>
        <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} /> Verified sellers only
      </label>
      {failed && <p className="err">Couldn&rsquo;t load sellers. Try again.</p>}
      {list === null && !failed && <p className="mute">Loading…</p>}
      {list?.length === 0 && <p className="mute">No sellers match. Try a different search.</p>}
      {list?.map((s) => {
        const isOpen = open === s.id;
        return (
          <div className="card" key={s.id}>
            <button
              style={{ all: "unset", display: "block", width: "100%", cursor: "pointer" }}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : s.id)}
            >
              <span className="row">
                <strong>{s.name}</strong>
                <span className={`badge ${s.verified ? "v" : "u"}`}>{s.verified ? "Verified" : "Not verified"}</span>
              </span>
              <span className="mute" style={{ display: "block" }}>{s.area} · {s.category}</span>
              {!isOpen && <span className="mute" style={{ display: "block", marginTop: 6 }}>Tap for directions</span>}
            </button>
            {isOpen && (
              <a className="bt" href={mapsUrl(s.name, s.area)} target="_blank" rel="noopener noreferrer">
                Get directions in Google Maps
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
