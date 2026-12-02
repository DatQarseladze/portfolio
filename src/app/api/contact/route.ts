import { Resend } from "resend";

// Contact form → email via Resend (free tier: 3,000 emails/month).
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL; CONTACT_FROM_EMAIL is optional (see .env.example).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best effort: per server instance, which is enough to stop one client from flooding the inbox
const recent = new Map<string, number[]>();

const isRateLimited = (key: string) => {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW;
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid request.");
  }

  // Bots fill the hidden field; pretend it worked so they don't retry
  if (text(body.company)) return Response.json({ ok: true });

  const name = text(body.name);
  const email = text(body.email);
  const message = text(body.message);
  if (!name || name.length > 100) return fail(400, "Please enter your name.");
  if (!EMAIL_PATTERN.test(email) || email.length > 200) return fail(400, "Please enter a valid email address.");
  if (message.length < 10 || message.length > 5000) return fail(400, "The message should be 10 to 5,000 characters.");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return fail(429, "Too many messages — please try again in a few minutes.");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return fail(503, "The contact form isn't available right now. Please reach out on LinkedIn.");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    // onboarding@resend.dev works without a domain, but only delivers to your own Resend account email
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio: message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });
  if (error) {
    console.error("Resend failed", error);
    return fail(502, "The message could not be sent. Please try again later.");
  }
  return Response.json({ ok: true });
}
