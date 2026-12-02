import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 px-6 py-10 sm:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {profile.year} {profile.name} · Made in Tbilisi
        </p>
        <p>Katana forged in code · Soundtrack synthesized live</p>
        <a href="#top" className="hover:text-paper">
          Back to the top ↑
        </a>
      </div>
    </footer>
  );
}
