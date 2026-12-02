import { profile } from "@/content/profile";
import ContactForm from "./ContactForm";
import { Torii } from "./InkArt";
import Reveal from "./Reveal";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-6 py-32 sm:px-12">
      <Torii className="pointer-events-none absolute -right-10 bottom-0 w-[60vw] max-w-xl text-paper/[0.04]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Contact</p>
          <h2 id="contact-title" className="mt-2 font-display text-6xl text-paper sm:text-8xl">
            Let&apos;s talk.
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-paper/65">
            A project, a role, or a question about something on this page — send a message and I&apos;ll reply by email.
          </p>
          <ul className="mt-10 grid gap-3 font-mono text-xs uppercase tracking-[0.25em]">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-paper/70 hover:text-vermilion">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-paper/70 hover:text-vermilion">
                GitHub ↗
              </a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
