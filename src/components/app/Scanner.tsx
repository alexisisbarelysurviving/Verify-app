"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { DEMO_CODES } from "@/lib/demo";

const READY = "Point the camera at a barcode or QR code";

export default function Scanner({ onCode }: { onCode: (code: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [hint, setHint] = useState("Starting the camera…");
  const [blocked, setBlocked] = useState(false);
  const [canRetry, setCanRetry] = useState(false);
  const last = useRef({ code: "", t: 0 });
  const handler = useRef(onCode);
  const demo = useRef(0);
  const alive = useRef(true);
  const controls = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    handler.current = onCode;
  }, [onCode]);

  const start = useCallback(async () => {
    controls.current?.stop();
    controls.current = null;
    setBlocked(false);

    if (!window.isSecureContext) {
      setBlocked(true);
      setHint("The camera only works on a secure (https) page. Open the deployed site on your phone.");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setBlocked(true);
      setHint("This browser can\u2019t open the camera. Pull up the sheet and type the number.");
      return;
    }
    setHint("Starting the camera…");
    try {
      const { BrowserMultiFormatReader } = await import("@zxing/browser");
      const reader = new BrowserMultiFormatReader();
      const c = await reader.decodeFromConstraints(
        { video: { facingMode: { ideal: "environment" } } },
        video.current ?? undefined,
        (result) => {
          if (!result) return;
          const text = result.getText();
          const now = Date.now();
          if (text === last.current.code && now - last.current.t < 4000) return;
          last.current = { code: text, t: now };
          setHint("Scanned " + text);
          handler.current(text);
        },
      );
      if (!alive.current) {
        c.stop();
        return;
      }
      controls.current = c;
      setHint(READY);
    } catch (e) {
      if (!alive.current) return;
      const name = (e as Error).name;
      setBlocked(true);
      setCanRetry(true);
      setHint(
        name === "NotAllowedError"
          ? "Camera permission is blocked. Allow the camera for this site in your browser settings, then tap Turn on camera."
          : name === "NotFoundError"
            ? "No camera found on this device. Try a demo scan, or pull up to type the number."
            : "Couldn\u2019t start the camera. Tap Turn on camera to try again, or pull up to type the number.",
      );
    }
  }, []);

  useEffect(() => {
    alive.current = true;
    start();
    return () => {
      alive.current = false;
      controls.current?.stop();
      controls.current = null;
    };
  }, [start]);

  return (
    <>
      <video id="cam" ref={video} playsInline muted autoPlay />
      <div className="top">Verify</div>
      <div className="frame" aria-hidden="true"><i /><i /><i /><i />{!blocked && <div className="ln" />}</div>
      <div className="sa">
        <p className="hint" aria-live="polite">{hint}</p>
        {blocked && canRetry && <button className="glass go" onClick={start}>Turn on camera</button>}
        <button
          className="glass"
          onClick={() => {
            const code = DEMO_CODES[demo.current++ % DEMO_CODES.length];
            setHint("Demo scan: " + code);
            handler.current(code);
          }}
        >
          Try a demo scan
        </button>
      </div>
    </>
  );
}
