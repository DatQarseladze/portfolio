"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { bladeChapters } from "@/content/profile";

// three.js is the heaviest code on the page: load it only as the reader approaches this section
const KatanaScene = dynamic(() => import("./KatanaScene"), { ssr: false });

const DRAW_START = 0.2;
const DRAW_SPAN = 0.75;

// Which chapter a scroll position shows; -1 before the sword starts to move
const chapterAt = (progress: number) =>
  progress < DRAW_START ? -1 : Math.min(bladeChapters.length - 1, Math.floor(((progress - DRAW_START) / DRAW_SPAN) * bladeChapters.length));

export default function BladeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [chapter, setChapter] = useState(-1);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const approach = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          approach.disconnect();
        }
      },
      { rootMargin: "150% 0px" },
    );
    approach.observe(section);

    // Scroll only writes a ref (read by the render loop) and changes state when the chapter changes
    const update = () => {
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollable));
      progressRef.current = progress;
      const next = chapterAt(progress);
      setChapter((current) => (current === next ? current : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      approach.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const active = chapter >= 0 ? bladeChapters[chapter] : null;

  return (
    <section id="blade" ref={sectionRef} aria-labelledby="blade-title" className="relative h-[480vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* The red sun behind the blade */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 size-[min(70vw,70vh)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-vermilion/80 blur-[2px]"
        />
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          {near && <KatanaScene progressRef={progressRef} onReady={onReady} />}
        </div>

        <header className="pointer-events-none absolute left-0 right-0 top-24 px-6 sm:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Chapters 01 — 05</p>
          <h2 id="blade-title" className="mt-2 font-display text-4xl text-paper sm:text-6xl">
            The blade
          </h2>
          <p className={`mt-3 max-w-xs text-sm text-paper/60 transition-opacity ${chapter >= 0 ? "opacity-0" : "opacity-100"}`}>
            Scroll to draw the sword. Each part of the katana holds one thing I do.
          </p>
        </header>

        <ol className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 font-mono text-xs sm:flex" aria-hidden="true">
          {bladeChapters.map((item, index) => (
            <li key={item.part} className={`transition-colors ${index === chapter ? "text-vermilion" : "text-paper/30"}`}>
              {String(index + 1).padStart(3, "0")}
            </li>
          ))}
        </ol>

        <div className="absolute bottom-10 left-6 right-6 sm:left-12 sm:right-auto sm:max-w-md" aria-live="polite">
          {active && (
            <article key={active.part} className="animate-ink-in border-l-2 border-vermilion bg-ink/70 p-5 backdrop-blur-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-kanji text-4xl text-vermilion" lang="ja">
                  {active.kanji}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-paper/60">{active.part}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-paper">{active.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{active.text}</p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
