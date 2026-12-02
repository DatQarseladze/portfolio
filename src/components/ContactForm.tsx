"use client";

import { useRef, useState, type FormEvent } from "react";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

const fieldClass =
  "w-full border-b border-paper/25 bg-transparent py-3 text-paper placeholder:text-paper/30 outline-none transition-colors focus:border-vermilion";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // A ref, not state: a fast double click must not send twice
  const sending = useRef(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending.current = true;
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(body.error ?? "The message could not be sent. Please try again.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "The message could not be sent." });
    } finally {
      sending.current = false;
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="border-l-2 border-vermilion py-6 pl-6">
        <p className="font-display text-2xl text-paper">Message received.</p>
        <p className="mt-2 text-sm text-paper/60">Thank you — I&apos;ll reply to the email you gave.</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50 hover:text-paper"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6" noValidate={false}>
      <label className="grid gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">Name</span>
        <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} placeholder="Your name" />
      </label>
      <label className="grid gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          className={fieldClass}
          placeholder="you@company.com"
        />
      </label>
      <label className="grid gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          className={`${fieldClass} resize-none`}
          placeholder="A project, a role, or just hello"
        />
      </label>
      {/* Honeypot: hidden from people, filled in by bots */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="bg-vermilion px-6 py-3 font-mono text-xs uppercase tracking-[0.3em] text-ink transition-colors hover:bg-paper disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send"}
        </button>
        <p className="text-xs text-paper/40">Used only to reply to you.</p>
      </div>
      {status.kind === "error" && (
        <p role="alert" className="text-sm text-vermilion">
          {status.message}
        </p>
      )}
    </form>
  );
}
