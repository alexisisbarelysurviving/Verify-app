"use client";
import { useEffect, useRef, useState } from "react";

// Fades and slides its content in the first time it scrolls into view.
export default function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right";
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      setDone(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        // Also reveal things the visitor has already scrolled past.
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={`l-rv l-from-${from}${shown ? " l-shown" : ""} ${className}`}
      style={done ? undefined : { transitionDelay: `${delay}ms` }}
      onTransitionEnd={(e) => e.target === e.currentTarget && shown && setDone(true)}
    >
      {children}
    </div>
  );
}
