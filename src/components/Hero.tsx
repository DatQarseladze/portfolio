import { profile } from "@/content/profile";
import { Enso, Mountains } from "./InkArt";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pt-24 sm:px-12">
      <div className="pointer-events-none absolute right-[-10vw] top-1/2 -translate-y-1/2 sm:right-[4vw]" aria-hidden="true">
        <Enso className="size-[80vw] text-vermilion/85 sm:size-[46vw]" />
        <span className="absolute inset-0 grid place-items-center font-kanji text-[34vw] leading-none text-paper/90 sm:text-[20vw]" lang="ja">
          道
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <p className="animate-ink-in font-mono text-xs uppercase tracking-[0.35em] text-paper/50">
          {profile.role} · {profile.location}
        </p>
        <h1 id="hero-title" className="animate-ink-in mt-6 max-w-3xl font-display text-6xl leading-[0.95] text-paper [animation-delay:120ms] sm:text-8xl">
          {profile.name.split(" ").map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </h1>
        <p className="animate-ink-in mt-8 max-w-md font-display text-xl text-paper/85 [animation-delay:240ms] sm:text-2xl">
          {profile.tagline}
        </p>
        <p className="animate-ink-in mt-4 max-w-md text-sm leading-relaxed text-paper/55 [animation-delay:360ms]">{profile.intro}</p>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-vermilion/90">道 — michi · the way</p>
      </div>

      <a
        href="#blade"
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50 hover:text-paper"
      >
        Scroll
        <span className="h-10 w-px animate-scroll-cue bg-paper/50" aria-hidden="true" />
      </a>
      <Mountains className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-ash" />
    </section>
  );
}
