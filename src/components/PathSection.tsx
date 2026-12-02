import { pathChapters } from "@/content/profile";
import Reveal from "./Reveal";
import { Wave } from "./InkArt";

// Kanji numerals for the chapter markers
const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八"];

export default function PathSection() {
  return (
    <section id="path" aria-labelledby="path-title" className="relative px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">History</p>
          <h2 id="path-title" className="mt-2 font-display text-4xl text-paper sm:text-6xl">
            The path
          </h2>
          <Wave className="mt-6 h-4 w-40 text-vermilion" />
        </Reveal>

        <ol className="relative mt-20 border-l border-paper/15">
          {pathChapters.map((chapter, index) => (
            <li key={chapter.title} className="relative pb-16 pl-10 last:pb-0 sm:pl-16">
              <span
                className="absolute -left-5 top-0 grid size-10 place-items-center bg-ink font-kanji text-2xl text-vermilion"
                lang="ja"
                aria-hidden="true"
              >
                {NUMERALS[index]}
              </span>
              <Reveal delay={60}>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/45">
                  Chapter {String(index + 1).padStart(2, "0")} · {chapter.period}
                </p>
                <h3 className="mt-3 font-display text-2xl text-paper sm:text-3xl">{chapter.title}</h3>
                <p className="mt-1 text-sm text-vermilion/90">{chapter.subtitle}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-paper/70">{chapter.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
