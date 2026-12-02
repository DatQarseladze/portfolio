"use client";

import { useEffect, useState } from "react";
import { ambient } from "@/lib/ambient";

// Off by default: browsers only allow audio after a click, and visitors expect to choose
export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => () => ambient.stop(), []);

  const toggle = () => {
    if (on) ambient.stop();
    else void ambient.start();
    setOn(!on);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70 transition-colors hover:text-paper"
    >
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`w-[2px] bg-current ${on ? "animate-sound-bar" : "h-[3px]"}`}
            style={on ? { animationDelay: `${bar * 0.15}s` } : undefined}
          />
        ))}
      </span>
      <span className="hidden sm:inline">Sound {on ? "on" : "off"}</span>
    </button>
  );
}
