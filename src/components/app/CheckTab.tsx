"use client";
import { DEMO_CODES } from "@/lib/demo";
import type { LookupResult } from "@/lib/types";

export default function CheckTab({
  code, setCode, result, busy, onCheck, onDetails,
}: {
  code: string;
  setCode: (c: string) => void;
  result: LookupResult | null;
  busy: boolean;
  onCheck: (code: string) => void;
  onDetails: () => void;
}) {
  const submit = () => {
    const c = code.trim().toUpperCase();
    if (c) onCheck(c);
  };
  return (
    <div>
      <h1 className="ph1">Is it original?</h1>
      <p className="lead2">Type the NAFDAC number printed on the pack, like A1-8506 or 01-4325, and we&rsquo;ll check if it&rsquo;s registered.</p>
      <div className="card">
        <label className="f" htmlFor="code" style={{ marginTop: 0 }}>NAFDAC number</label>
        <input
          id="code" value={code} maxLength={32} placeholder="e.g. A1-8506" autoComplete="off" autoCapitalize="characters"
          onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        <button className="bt" onClick={submit} disabled={busy}>{busy ? "Checking…" : "Check this code"}</button>
        <div className="chips">
          <span className="mute" style={{ width: "100%" }}>Sample numbers to try:</span>
          {DEMO_CODES.map((c) => (
            <button key={c} className="chip" onClick={() => { setCode(c); onCheck(c); }}>{c}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {result?.status === "registered" && (
          <div className="res ok">
            <h3>Registered</h3>{result.product.name}
            <p className="mute">Fakers can copy real numbers, so also check the seal, spelling and print quality.</p>
            <button className="bt" onClick={onDetails}>View full details</button>
          </div>
        )}
        {result?.status === "expired" && (
          <div className="res warn">
            <h3>Registered, but expired</h3>{result.product.name}
            <p className="mute">This product&rsquo;s registration has expired. Don&rsquo;t buy it.</p>
            <button className="bt" onClick={onDetails}>View full details</button>
          </div>
        )}
        {result?.status === "notfound" && (
          <div className="res bad"><h3>Not found. Be careful.</h3>This number isn&rsquo;t in our list of registered products. Don&rsquo;t buy or use it, and report where you saw it.</div>
        )}
        {result?.status === "badformat" && (
          <div className="res warn"><h3>Check the number</h3>A NAFDAC number has two characters, a dash, then four digits, like A1-8506 or 01-4325. A barcode is 8 to 14 digits.</div>
        )}
        {result?.status === "error" && (
          <div className="res bad"><h3>Couldn&rsquo;t check</h3>We couldn&rsquo;t reach the server. Check your connection and try again.</div>
        )}
      </div>
      <p className="mute">Sample data only. A live version should check NAFDAC&rsquo;s official register.</p>
    </div>
  );
}
