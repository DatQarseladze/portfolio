import { certificates } from "@/content/profile";
import Reveal from "./Reveal";

// Certificates as hanko seals: the issuer's initials in a red stamp
const initials = (issuer: string) =>
  issuer
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

export default function SealsSection() {
  return (
    <section id="seals" aria-labelledby="seals-title" className="px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Certificates</p>
          <h2 id="seals-title" className="mt-2 font-display text-4xl text-paper sm:text-6xl">
            Seals
          </h2>
        </Reveal>
        <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((certificate, index) => (
            <li key={certificate.name}>
              <Reveal delay={(index % 4) * 70} className="flex items-start gap-4">
                <span
                  className="grid size-14 shrink-0 place-items-center border-2 border-vermilion font-mono text-xs font-bold text-vermilion"
                  style={{ transform: `rotate(${((index * 37) % 9) - 4}deg)` }}
                  aria-hidden="true"
                >
                  {initials(certificate.issuer)}
                </span>
                <div>
                  <p className="text-sm leading-snug text-paper/85">{certificate.name}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-paper/45">
                    {certificate.issuer} · {certificate.year}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
