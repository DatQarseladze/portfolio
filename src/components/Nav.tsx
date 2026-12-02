import LocalTime from "./LocalTime";
import SoundToggle from "./SoundToggle";

const links = [
  { href: "#blade", label: "The blade" },
  { href: "#path", label: "The path" },
  { href: "#work", label: "Work" },
  { href: "#seals", label: "Seals" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-paper/10 bg-ink/60 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 sm:px-12">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-8 place-items-center bg-vermilion font-kanji text-lg text-ink" lang="ja" aria-hidden="true">
            道
          </span>
          <span className="font-display text-sm tracking-wide text-paper">Davit Karseladze</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/60 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline">
            <LocalTime />
          </span>
          <SoundToggle />
          <a
            href="#contact"
            className="border border-vermilion px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-vermilion transition-colors hover:bg-vermilion hover:text-ink"
          >
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
