"use client";
import { useRef, useState } from "react";

export default function Sheet({
  open,
  setOpen,
  children,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const s = useRef({ y: 0, o: 0, moved: 0 });
  const closedY = () => (ref.current?.offsetHeight ?? 600) - 96;

  return (
    <div
      ref={ref}
      className={`sheet${open ? " open" : ""}${drag !== null ? " drag" : ""}`}
      style={drag !== null ? { transform: `translateY(${drag}px)` } : undefined}
    >
      <button
        className="grab"
        aria-expanded={open}
        aria-label="Is it original? Pull up to type a number"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          const o = open ? 0 : closedY();
          s.current = { y: e.clientY, o, moved: 0 };
          setDrag(o);
        }}
        onPointerMove={(e) => {
          if (drag === null) return;
          const dy = e.clientY - s.current.y;
          s.current.moved = Math.max(s.current.moved, Math.abs(dy));
          setDrag(Math.min(closedY(), Math.max(0, s.current.o + dy)));
        }}
        onPointerUp={(e) => {
          const dy = e.clientY - s.current.y;
          if (s.current.moved < 6) setOpen(!open);
          else setOpen(open ? dy < 80 : dy < -80);
          setDrag(null);
        }}
        onPointerCancel={() => setDrag(null)}
      >
        <span className="hdl" />
        <b>Is it original?</b>
        <small>Pull up to type a number</small>
      </button>
      <div className="sc" inert={!open}>{children}</div>
    </div>
  );
}
