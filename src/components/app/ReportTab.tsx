"use client";
import { useCallback, useEffect, useState } from "react";
import { fmtDate, getJSON, postJSON } from "@/lib/api";
import { CITIES, type Report } from "@/lib/types";

export default function ReportTab({ onMore }: { onMore: () => void }) {
  const [latest, setLatest] = useState<Report[] | null>(null);
  const [product, setProduct] = useState("");
  const [seller, setSeller] = useState("");
  const [city, setCity] = useState(CITIES[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    try {
      setLatest(await getJSON<Report[]>("/api/reports?limit=3"));
    } catch {
      setLatest([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function send() {
    setMsg(""); setErr("");
    if (!product.trim() || !address.trim()) {
      setErr("Add the product and the full address of the place.");
      return;
    }
    setSending(true);
    try {
      await postJSON("/api/reports", { product, seller, city, address, notes });
      setProduct(""); setSeller(""); setAddress(""); setNotes("");
      setMsg("Report added. Thank you.");
      load();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <h1 className="ph1">Report a fake</h1>
      <p className="lead2">Help others avoid it. Say what you bought and where.</p>
      <div className="card">
        <label className="f" htmlFor="rp" style={{ marginTop: 0 }}>Product</label>
        <input id="rp" value={product} maxLength={120} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. Phone charger" />
        <label className="f" htmlFor="rs">Shop or seller</label>
        <input id="rs" value={seller} maxLength={120} onChange={(e) => setSeller(e.target.value)} placeholder="Name or stall number" />
        <label className="f" htmlFor="rc">City</label>
        <select id="rc" value={city} onChange={(e) => setCity(e.target.value)}>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label className="f" htmlFor="ra">Full address of the place</label>
        <textarea id="ra" rows={2} value={address} maxLength={300} onChange={(e) => setAddress(e.target.value)} placeholder="Street, area, city, state" />
        <label className="f" htmlFor="rn">Additional notes</label>
        <textarea id="rn" rows={3} value={notes} maxLength={1000} onChange={(e) => setNotes(e.target.value)} placeholder="Anything else that helps, like why you think it’s fake (optional)" />
        <button className="bt" onClick={send} disabled={sending}>{sending ? "Sending…" : "Send report"}</button>
        {err && <div className="err" role="alert">{err}</div>}
        {msg && <div className="mute" role="status">{msg}</div>}
      </div>

      <h2 className="s">Latest reports</h2>
      {latest === null && <p className="mute">Loading…</p>}
      {latest?.map((r) => (
        <div className="card" key={r.id}>
          <strong>{r.product}</strong>{" "}
          <span className="mute">at {r.seller || "unknown seller"}, {r.city}</span>
          <div className="mute">{r.address}</div>
          {r.notes && <div>{r.notes}</div>}
          <div className="mute" style={{ marginTop: 4 }}>{fmtDate(r.created_at)}</div>
        </div>
      ))}
      <button className="bt" onClick={onMore}>Load more</button>
    </div>
  );
}
