"use client";

import { useEffect, useState } from "react";

const SEEN_KEY = "loader-seen";

// Ink-and-sun intro while fonts load; shown once per visit, and always skippable
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // storage blocked: show the intro
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ready = false;
    void document.fonts.ready.then(() => {
      ready = true;
    });

    let value = 0;
    let frame = 0;
    const tick = () => {
      // Eases towards 90% until fonts are in, then finishes
      const target = ready ? 100 : 90;
      value = Math.min(target, value + (target - value) * 0.06 + 0.4);
      setProgress(Math.round(value));
      if (value >= 99.5) {
        finish();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const finish = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // fine: the intro just shows again next visit
      }
      setLeaving(true);
      window.setTimeout(() => setGone(true), 700);
    };

    if (seen || reduced) {
      frame = requestAnimationFrame(() => setGone(true));
    } else {
      frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, []);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label={`Loading, ${progress}%`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-ink transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative size-28">
        <div className="absolute inset-0 rounded-full bg-vermilion" style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }} />
        <div className="absolute inset-0 rounded-full border border-vermilion/40" />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.4em] text-paper/60">
        Loading — <span className="tabular-nums text-paper">{progress}%</span>
      </p>
      <button
        type="button"
        onClick={() => {
          setLeaving(true);
          window.setTimeout(() => setGone(true), 300);
        }}
        className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40 underline-offset-4 hover:text-paper hover:underline"
      >
        Skip
      </button>
    </div>
  );
}
