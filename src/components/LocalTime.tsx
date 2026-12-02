"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/content/profile";

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone });

// A minute-resolution clock as an external store: no effect, no hydration mismatch
const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 15_000);
  return () => window.clearInterval(id);
};
const getTime = () => format.format(new Date());
const getServerTime = () => "--:--";

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
      Tbilisi <time suppressHydrationWarning>{time}</time>
    </span>
  );
}
