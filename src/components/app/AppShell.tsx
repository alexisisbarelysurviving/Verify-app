"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getJSON } from "@/lib/api";
import type { LookupResult } from "@/lib/types";
import CheckTab from "./CheckTab";
import ProductModal from "./ProductModal";
import ReportsPanel from "./ReportsPanel";
import ReportTab from "./ReportTab";
import Scanner from "./Scanner";
import SellersTab from "./SellersTab";
import Sheet from "./Sheet";
import Splash from "./Splash";
import Welcome from "./Welcome";

type Tab = "check" | "sellers" | "report";
const TABS: [Tab, string][] = [["check", "Check"], ["sellers", "Sellers"], ["report", "Report"]];

export default function AppShell() {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("check");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<LookupResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(false);
  const [panel, setPanel] = useState(false);
  const phone = useRef<HTMLDivElement>(null);

  // On a computer the app sits inside an iPhone 16 Plus frame, scaled to fit the window.
  useEffect(() => {
    const fit = () => {
      const s = innerWidth >= 600 ? Math.min(1, (innerHeight - 32) / 948) : 1;
      phone.current?.style.setProperty("--fit", String(s));
    };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  const check = useCallback(async (c: string) => {
    setBusy(true);
    try {
      const r = await getJSON<LookupResult>(`/api/lookup?code=${encodeURIComponent(c)}`);
      setResult(r);
      if (r.status === "registered" || r.status === "expired") setModal(true);
    } catch {
      setResult({ status: "error" });
    } finally {
      setBusy(false);
    }
  }, []);

  const scanned = useCallback((c: string) => {
    setCode(c);
    setTab("check");
    setOpen(true);
    check(c);
  }, [check]);

  const hasProduct = result && (result.status === "registered" || result.status === "expired");

  return (
    <div className="root">
      <div className="phone" ref={phone}>
      <main className="screen">
        <Splash on={stage === 1} onDone={() => setStage((s) => (s === 1 ? 2 : s))} />
        <Welcome on={stage === 2} onStart={() => setStage(3)} />
        <section id="s3" className={`scr${stage === 3 ? " on" : ""}`} aria-label="Scan">
          {stage === 3 && <Scanner onCode={scanned} />}
          <Sheet open={open} setOpen={setOpen}>
            <div className="tabs">
              {TABS.map(([t, label]) => (
                <button key={t} aria-current={tab === t} onClick={() => setTab(t)}>{label}</button>
              ))}
            </div>
            {tab === "check" && (
              <CheckTab code={code} setCode={setCode} result={result} busy={busy} onCheck={check} onDetails={() => setModal(true)} />
            )}
            {tab === "sellers" && <SellersTab />}
            {tab === "report" && <ReportTab onMore={() => setPanel(true)} />}
          </Sheet>
          <ReportsPanel open={panel} onClose={() => setPanel(false)} />
          {modal && hasProduct && (
            <ProductModal product={result.product} expired={result.status === "expired"} onClose={() => setModal(false)} />
          )}
        </section>
      </main>
      <div className="island" aria-hidden="true" />
      <div className="sb" aria-hidden="true">9:41</div>
      <div className="hbar" aria-hidden="true" />
      </div>
      <p className="deskhint">On a phone this fills the whole screen and uses the camera.</p>
    </div>
  );
}
