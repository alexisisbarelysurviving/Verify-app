"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Logo from "./Logo";

// Floating pill navigation with a scroll-progress line at the top of the window.
export default function Nav() {
  const prog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - innerHeight;
        prog.current?.style.setProperty("--p", String(h > 0 ? scrollY / h : 0));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  return (
    <>
      <div className="l-prog" ref={prog} />
      <header className="l-nav">
        <div className="l-nav-in">
          <div className="l-brand"><Logo size={30} /> Verify</div>
          <nav className="l-links" aria-label="Main">
            <a className="l-link" href="#features">Features</a>
            <a className="l-link" href="#problem">The problem</a>
            <a className="l-link" href="#how">How it works</a>
            <a className="l-link" href="#community">Community</a>
          </nav>
          <Link className="l-btn sm" href="/app">Open the app <span className="ar">→</span></Link>
        </div>
      </header>
    </>
  );
}
