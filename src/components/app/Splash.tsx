"use client";
import { useEffect } from "react";

export default function Splash({ on, onDone }: { on: boolean; onDone: () => void }) {
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(onDone, 4400);
    return () => clearTimeout(t);
  }, [on, onDone]);

  const d = "M60 8 L108 26 V68 C108 98 86 120 60 132 C34 120 12 98 12 68 V26 Z";
  return (
    <section id="s1" className={`scr${on ? " on" : ""}`} onClick={onDone} aria-label="Verify">
      <svg width="150" height="170" viewBox="0 0 120 140" aria-hidden="true">
        <defs><clipPath id="cp"><path d={d} /></clipPath></defs>
        <path className="fl" d={d} />
        <path className="sh" d={d} />
        <path className="ck" d="M38 70 L54 86 L84 52" />
        <g clipPath="url(#cp)"><rect className="sw" x="0" y="10" width="120" height="8" /></g>
      </svg>
      <div className="wm">Verify</div>
      <div className="tg">Buy original</div>
    </section>
  );
}
